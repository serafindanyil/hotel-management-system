import type { BookableRoom, BookableService } from '../../catalog/index.js';
import type { Money } from '../../../shared/money.js';
import type { CalendarDate } from '../../../shared/calendar-date.js';
import type { BookingState } from './booking-state.js';
import type { Actor, BookingAction, BookingStatus, HistoryEntry } from './booking-status.js';
import type { CancellationPolicy } from './cancellation-policy.js';
import type { NamedService, PriceQuote } from './price-calculator.js';
import type { ServiceUnit } from './service-pricing.js';
import type { StayPeriod } from './stay-period.js';

import { CapacityExceededError, QuotedPriceChangedError } from './errors.js';
import { stateFor } from './booking-states.js';
import { GuestCheckedOut } from './guest-checked-out.js';
import { PENDING_STATE } from './pending-state.js';
import { PriceCalculator } from './price-calculator.js';

// The prices a guest saw when quoted, in kopiykas.
export type QuotedPrice = {
  nightlyRateMinor: number;
  servicePrices: ReadonlyMap<string, number>;
  totalMinor: number;
};

// An extra of a booking, with the price it was booked at.
export type BookingLine = {
  serviceId: string;
  unit: ServiceUnit;
  unitPrice: Money;
  amount: Money;
};

// A booking as stored, with its lines.
export type BookingSnapshot = {
  id: string;
  guestId: string;
  roomId: string;
  stay: StayPeriod;
  guests: number;
  nightlyRate: Money;
  lines: readonly BookingLine[];
  total: Money;
  createdAt: Date;
  status: BookingStatus;
  checkedOutAt: Date | null;
};

export type NewBooking = {
  id: string;
  guestId: string;
  room: BookableRoom;
  stay: StayPeriod;
  guests: number;
  services: readonly BookableService[];
  quoted: QuotedPrice;
  actor: Actor;
  now: Date;
};

const calculator = new PriceCalculator();

const toBookingLines = (quote: PriceQuote): BookingLine[] =>
  quote.serviceLines.map((line) => ({
    serviceId: line.serviceId,
    unit: line.unit,
    unitPrice: line.unitPrice,
    amount: line.amount,
  }));

const matchesQuote = (quote: PriceQuote, quoted: QuotedPrice): boolean =>
  quote.roomLine.unitPrice.amountMinor === quoted.nightlyRateMinor &&
  quote.total.amountMinor === quoted.totalMinor &&
  quote.serviceLines.every(
    (line) => quoted.servicePrices.get(line.serviceId) === line.unitPrice.amountMinor,
  );

// A guest's stay in one room; the rate and the prices of its extras are copied at booking time.
export class Booking {
  private history: HistoryEntry[] = [];
  private events: GuestCheckedOut[] = [];
  private currentCheckedOutAt: Date | null = null;
  private readonly startStatus: BookingStatus;
  private readonly startCheckOut: CalendarDate;

  private constructor(
    readonly id: string,
    readonly guestId: string,
    readonly roomId: string,
    private currentStay: StayPeriod,
    readonly guests: number,
    readonly nightlyRate: Money,
    private currentLines: readonly BookingLine[],
    private currentTotal: Money,
    readonly createdAt: Date,
    private state: BookingState,
  ) {
    this.startStatus = state.status();
    this.startCheckOut = currentStay.checkOut;
  }

  // The price of a stay in a room with the chosen extras; refuses more guests than the room holds.
  static priceStay(
    room: BookableRoom,
    stay: StayPeriod,
    services: readonly BookableService[],
    guests: number,
  ): PriceQuote<NamedService> {
    if (guests > room.capacity) throw new CapacityExceededError(room.number, room.capacity);
    return calculator.price(
      room.nightlyPrice,
      stay,
      services.map((service): NamedService => ({
        serviceId: service.id,
        name: service.name,
        unit: service.unit,
        unitPrice: service.price,
      })),
    );
  }

  static createForGuest(input: NewBooking): Booking {
    const { room, stay, services, quoted, actor, now } = input;
    const quote = Booking.priceStay(room, stay, services, input.guests);
    if (!matchesQuote(quote, quoted)) throw new QuotedPriceChangedError();
    const booking = new Booking(
      input.id,
      input.guestId,
      room.id,
      stay,
      input.guests,
      quote.roomLine.unitPrice,
      toBookingLines(quote),
      quote.total,
      now,
      PENDING_STATE,
    );
    booking.history.push({ action: 'CREATED', actor, at: now });
    return booking;
  }

  // Rebuilds a stored booking; nothing is recorded in its history.
  static restore(snapshot: BookingSnapshot): Booking {
    const booking = new Booking(
      snapshot.id,
      snapshot.guestId,
      snapshot.roomId,
      snapshot.stay,
      snapshot.guests,
      snapshot.nightlyRate,
      snapshot.lines,
      snapshot.total,
      snapshot.createdAt,
      stateFor(snapshot.status),
    );
    booking.currentCheckedOutAt = snapshot.checkedOutAt;
    return booking;
  }

  get status(): BookingStatus {
    return this.state.status();
  }

  get stay(): StayPeriod {
    return this.currentStay;
  }

  get lines(): readonly BookingLine[] {
    return this.currentLines;
  }

  get total(): Money {
    return this.currentTotal;
  }

  // The instant the guest was checked out; null until then.
  get checkedOutAt(): Date | null {
    return this.currentCheckedOutAt;
  }

  // The status the booking had when it was created or loaded; a save expects the stored row to hold it.
  get expectedStatus(): BookingStatus {
    return this.startStatus;
  }

  // The check-out the booking had when it was created or loaded; a save expects the stored row to hold it.
  get expectedCheckOut(): CalendarDate {
    return this.startCheckOut;
  }

  // The owner and a manager may see the booking.
  isVisibleTo(actor: Actor): boolean {
    return actor.role === 'MANAGER' || this.guestId === actor.userId;
  }

  confirm(actor: Actor, today: CalendarDate, now: Date): void {
    this.moveTo(this.state.confirm(this, today), 'CONFIRMED', actor, now);
  }

  cancel(actor: Actor, now: Date, policy: CancellationPolicy): void {
    this.moveTo(this.state.cancel(this, actor, now, policy), 'CANCELLED', actor, now);
  }

  checkIn(actor: Actor, today: CalendarDate, now: Date): void {
    this.moveTo(this.state.checkIn(this, today), 'CHECKED_IN', actor, now);
  }

  // Records the departure and a GuestCheckedOut event, handed out by pullEvents.
  checkOut(actor: Actor, now: Date): void {
    this.moveTo(this.state.checkOut(this), 'CHECKED_OUT', actor, now);
    this.currentCheckedOutAt = now;
    this.events.push(
      new GuestCheckedOut(
        this.guestId,
        this.id,
        this.currentStay.checkIn.toString(),
        this.currentStay.checkOut.toString(),
        this.currentTotal.amountMinor,
      ),
    );
  }

  // The price of the whole stay with a later check-out, from the booking's own prices; changes nothing.
  priceExtension(newCheckOut: CalendarDate, today: CalendarDate): PriceQuote {
    return this.planExtension(newCheckOut, today).quote;
  }

  // Moves the check-out later and prices the whole stay again at the booked prices.
  extend(newCheckOut: CalendarDate, actor: Actor, today: CalendarDate, now: Date): void {
    const { state, stay, quote } = this.planExtension(newCheckOut, today);
    this.currentStay = stay;
    this.currentLines = toBookingLines(quote);
    this.currentTotal = quote.total;
    this.moveTo(state, 'EXTENDED', actor, now);
  }

  // The state check comes first, so a booking that cannot be extended is refused before its dates are.
  private planExtension(
    newCheckOut: CalendarDate,
    today: CalendarDate,
  ): { state: BookingState; stay: StayPeriod; quote: PriceQuote } {
    const state = this.state.extend(this, today);
    const stay = this.currentStay.extendTo(newCheckOut);
    const quote = calculator.price(
      this.nightlyRate,
      stay,
      this.currentLines.map((line) => ({
        serviceId: line.serviceId,
        unit: line.unit,
        unitPrice: line.unitPrice,
      })),
    );
    return { state, stay, quote };
  }

  private moveTo(next: BookingState, action: BookingAction, actor: Actor, at: Date): void {
    this.state = next;
    this.history.push({ action, actor, at });
  }

  // The history entries not saved yet; they are handed out once.
  pullHistory(): HistoryEntry[] {
    const entries = this.history;
    this.history = [];
    return entries;
  }

  // The events not published yet; they are handed out once.
  pullEvents(): GuestCheckedOut[] {
    const events = this.events;
    this.events = [];
    return events;
  }
}

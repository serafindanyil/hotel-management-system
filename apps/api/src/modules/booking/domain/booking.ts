import type { BookableRoom, BookableService } from '../../catalog/index.js';
import type { Money } from '../../../shared/money.js';
import type { CalendarDate } from '../../../shared/calendar-date.js';
import type { BookingState } from './booking-state.js';
import type { Actor, BookingAction, BookingStatus, HistoryEntry } from './booking-status.js';
import type { CancellationPolicy } from './cancellation-policy.js';
import type { PriceQuote } from './price-calculator.js';
import type { ServiceUnit } from './service-pricing.js';
import type { StayPeriod } from './stay-period.js';

import { CapacityExceededError, QuotedPriceChangedError } from './errors.js';
import { stateFor } from './booking-states.js';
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

const matchesQuote = (quote: PriceQuote, quoted: QuotedPrice): boolean =>
  quote.roomLine.unitPrice.amountMinor === quoted.nightlyRateMinor &&
  quote.total.amountMinor === quoted.totalMinor &&
  quote.serviceLines.every(
    (line) => quoted.servicePrices.get(line.serviceId) === line.unitPrice.amountMinor,
  );

// A guest's stay in one room; the rate and the prices of its extras are copied at booking time.
export class Booking {
  private history: HistoryEntry[] = [];
  private readonly startStatus: BookingStatus;

  private constructor(
    readonly id: string,
    readonly guestId: string,
    readonly roomId: string,
    readonly stay: StayPeriod,
    readonly guests: number,
    readonly nightlyRate: Money,
    readonly lines: readonly BookingLine[],
    readonly total: Money,
    readonly createdAt: Date,
    private state: BookingState,
  ) {
    this.startStatus = state.status();
  }

  // The price of a stay in a room with the chosen extras; refuses more guests than the room holds.
  static priceStay(
    room: BookableRoom,
    stay: StayPeriod,
    services: readonly BookableService[],
    guests: number,
  ): PriceQuote {
    if (guests > room.capacity) throw new CapacityExceededError(room.number, room.capacity);
    return calculator.price(
      room.nightlyPrice,
      stay,
      services.map((service) => ({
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
      quote.serviceLines.map((line) => ({
        serviceId: line.serviceId,
        unit: line.unit,
        unitPrice: line.unitPrice,
        amount: line.amount,
      })),
      quote.total,
      now,
      PENDING_STATE,
    );
    booking.history.push({ action: 'CREATED', actor, at: now });
    return booking;
  }

  // Rebuilds a stored booking; nothing is recorded in its history.
  static restore(snapshot: BookingSnapshot): Booking {
    return new Booking(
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
  }

  get status(): BookingStatus {
    return this.state.status();
  }

  // The status the booking had when it was created or loaded; a save expects the stored row to hold it.
  get expectedStatus(): BookingStatus {
    return this.startStatus;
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
}

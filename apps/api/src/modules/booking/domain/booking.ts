import type { BookableRoom, BookableService } from '../../catalog/index.js';
import type { Money } from '../../../shared/money.js';
import type { BookingState } from './booking-state.js';
import type { Actor, BookingStatus, HistoryEntry } from './booking-status.js';
import type { PriceQuote } from './price-calculator.js';
import type { ServiceUnit } from './service-pricing.js';
import type { StayPeriod } from './stay-period.js';

import { CapacityExceededError, QuotedPriceChangedError } from './errors.js';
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
  ) {}

  static createForGuest(input: NewBooking): Booking {
    const { room, stay, services, quoted, actor, now } = input;
    if (input.guests > room.capacity) throw new CapacityExceededError(room.number, room.capacity);
    const quote = calculator.price(
      room.nightlyPrice,
      stay,
      services.map((service) => ({
        serviceId: service.id,
        name: service.name,
        unit: service.unit,
        unitPrice: service.price,
      })),
    );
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

  get status(): BookingStatus {
    return this.state.status();
  }

  // The history entries not saved yet; they are handed out once.
  pullHistory(): HistoryEntry[] {
    const entries = this.history;
    this.history = [];
    return entries;
  }
}

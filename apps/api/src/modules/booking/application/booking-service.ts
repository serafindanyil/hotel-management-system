import type { CalendarDate } from '../../../shared/calendar-date.js';
import type { Amenity, RoomCategory, RoomSummaryView } from '../../catalog/index.js';
import type { Actor } from '../domain/booking-status.js';
import type { QuotedPrice } from '../domain/booking.js';
import type { PriceQuote } from '../domain/price-calculator.js';
import type { BookingView } from './booking-view.js';
import type { QuoteLineView, QuoteView } from './quote-view.js';

import { randomUUID } from 'node:crypto';

import { Injectable, Logger } from '@nestjs/common';

import { CatalogFacade } from '../../catalog/index.js';

import { Booking } from '../domain/booking.js';
import { MAX_PENDING_BOOKINGS } from '../domain/booking-limits.js';
import { BookingRepository } from '../domain/booking-repository.js';
import { CancellationPolicy } from '../domain/cancellation-policy.js';
import {
  CancellationClosedError,
  CapacityExceededError,
  InvalidBookingStateError,
  PendingLimitReachedError,
  RoomUnavailableError,
} from '../domain/errors.js';
import { PriceCalculator } from '../domain/price-calculator.js';
import { StayPeriod } from '../domain/stay-period.js';
import { AvailabilityQuery } from './availability-query.js';
import { BookingNotFoundError } from './booking-not-found-error.js';
import { BookingViewAssembler } from './booking-view-assembler.js';

import { Clock } from '../../../shared/clock.js';

export type AvailableRoomSearch = {
  checkIn: CalendarDate;
  checkOut: CalendarDate;
  category?: RoomCategory;
  minPriceMinor?: number;
  maxPriceMinor?: number;
  guests?: number;
  amenities?: readonly Amenity[];
};

export type QuoteInput = {
  roomId: string;
  checkIn: CalendarDate;
  checkOut: CalendarDate;
  guests: number;
  serviceIds: readonly string[];
};

export type CreateBookingInput = QuoteInput & { quoted: QuotedPrice };

const toQuoteLines = (quote: PriceQuote, roomNumber: string): QuoteLineView[] => [
  {
    kind: 'ROOM',
    serviceId: null,
    name: `Room ${roomNumber}`,
    unit: 'PER_NIGHT',
    quantity: quote.roomLine.quantity,
    unitPrice: quote.roomLine.unitPrice,
    amount: quote.roomLine.amount,
  },
  ...quote.serviceLines.map((line) => ({
    kind: 'SERVICE' as const,
    serviceId: line.serviceId,
    name: line.name,
    unit: line.unit,
    quantity: line.quantity,
    unitPrice: line.unitPrice,
    amount: line.amount,
  })),
];

@Injectable()
export class BookingService {
  private readonly calculator = new PriceCalculator();
  private readonly logger = new Logger(BookingService.name);

  constructor(
    private readonly catalog: CatalogFacade,
    private readonly availability: AvailabilityQuery,
    private readonly bookings: BookingRepository,
    private readonly views: BookingViewAssembler,
    private readonly clock: Clock,
  ) {}

  async searchAvailable(search: AvailableRoomSearch): Promise<RoomSummaryView[]> {
    const stay = StayPeriod.create(search.checkIn, search.checkOut, this.clock.today());
    return this.catalog.searchRooms({
      category: search.category,
      minPriceMinor: search.minPriceMinor,
      maxPriceMinor: search.maxPriceMinor,
      guests: search.guests,
      amenities: search.amenities,
      excludedIds: await this.availability.bookedRoomIds(stay),
    });
  }

  async quote(input: QuoteInput): Promise<QuoteView> {
    const stay = StayPeriod.create(input.checkIn, input.checkOut, this.clock.today());
    const room = await this.catalog.getBookableRoom(input.roomId);
    const services = await this.catalog.getServicesOnSale(input.serviceIds);
    if (input.guests > room.capacity) throw new CapacityExceededError(room.number, room.capacity);
    const quote = this.calculator.price(
      room.nightlyPrice,
      stay,
      services.map((service) => ({
        serviceId: service.id,
        name: service.name,
        unit: service.unit,
        unitPrice: service.price,
      })),
    );
    return {
      roomId: room.id,
      checkIn: stay.checkIn.toString(),
      checkOut: stay.checkOut.toString(),
      nights: quote.nights,
      guests: input.guests,
      lines: toQuoteLines(quote, room.number),
      total: quote.total,
    };
  }

  // The checks that need no lock run first, so the guest's row is locked as briefly as possible.
  async createForGuest(actor: Actor, input: CreateBookingInput): Promise<BookingView> {
    const stay = StayPeriod.create(input.checkIn, input.checkOut, this.clock.today());
    const room = await this.catalog.getBookableRoom(input.roomId);
    const services = await this.catalog.getServicesOnSale(input.serviceIds);
    if ((await this.availability.bookedRoomIds(stay)).includes(room.id)) {
      throw new RoomUnavailableError();
    }
    const booking = Booking.createForGuest({
      id: randomUUID(),
      guestId: actor.userId,
      room,
      stay,
      guests: input.guests,
      services,
      quoted: input.quoted,
      actor,
      now: this.clock.now(),
    });
    await this.bookings.transaction(async (uow) => {
      if ((await uow.lockGuestAndCountPending(actor.userId)) >= MAX_PENDING_BOOKINGS) {
        throw new PendingLimitReachedError();
      }
      await uow.insert(booking);
    });
    this.logger.log({ msg: 'booking created', userId: actor.userId, objectId: booking.id });
    const [view] = await this.views.assemble([booking]);
    return view;
  }

  // A manager confirms a pending booking; the stored row decides when another request changed it first.
  async confirm(id: string, actor: Actor): Promise<BookingView> {
    const booking = await this.load(id);
    booking.confirm(actor, this.clock.today(), this.clock.now());
    await this.save(booking);
    this.logger.log({ msg: 'booking confirmed', userId: actor.userId, objectId: id });
    return this.view(booking);
  }

  // A guest who is not the owner gets the reply of a missing booking.
  async cancel(id: string, actor: Actor): Promise<BookingView> {
    const booking = await this.load(id);
    if (actor.role === 'GUEST' && booking.guestId !== actor.userId) throw new BookingNotFoundError();
    const policy = await this.readPolicy();
    booking.cancel(actor, this.clock.now(), policy);
    try {
      await this.save(booking);
    } catch (error) {
      if (error instanceof InvalidBookingStateError) await this.recheckCancel(id, actor, policy, error);
      throw error;
    }
    this.logger.log({ msg: 'booking cancelled', userId: actor.userId, objectId: id });
    return this.view(booking);
  }

  // The stored booking changed after it was read: a guest's cancel that now falls inside the window
  // gets the window's refusal, any other cancel keeps the refusal of the changed status.
  private async recheckCancel(
    id: string,
    actor: Actor,
    policy: CancellationPolicy,
    refusal: InvalidBookingStateError,
  ): Promise<void> {
    const stored = await this.bookings.findById(id);
    if (stored === null) throw new BookingNotFoundError();
    try {
      stored.cancel(actor, this.clock.now(), policy);
    } catch (error) {
      if (error instanceof CancellationClosedError) throw error;
    }
    throw refusal;
  }

  private async load(id: string): Promise<Booking> {
    const booking = await this.bookings.findById(id);
    if (booking === null) throw new BookingNotFoundError();
    return booking;
  }

  private async readPolicy(): Promise<CancellationPolicy> {
    const settings = await this.catalog.getSettings();
    return new CancellationPolicy(
      settings.cancellationWindowHours,
      settings.checkInHour,
      this.clock.timeZone,
    );
  }

  private async save(booking: Booking): Promise<void> {
    const expected = booking.expectedStatus;
    await this.bookings.transaction((uow) => uow.update(booking, expected));
  }

  private async view(booking: Booking): Promise<BookingView> {
    const [view] = await this.views.assemble([booking]);
    return view;
  }
}

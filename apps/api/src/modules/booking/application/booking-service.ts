import type { CalendarDate } from '../../../shared/calendar-date.js';
import type { Amenity, RoomCategory, RoomSummaryView } from '../../catalog/index.js';
import type { Actor } from '../domain/booking-status.js';
import type { QuotedPrice } from '../domain/booking.js';
import type { NamedService, PriceQuote, PricedService } from '../domain/price-calculator.js';
import type { BookingView } from './booking-view.js';
import type { QuoteLineView, QuoteView } from './quote-view.js';

import { randomUUID } from 'node:crypto';

import { Injectable, Logger } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';

import { CatalogFacade } from '../../catalog/index.js';

import { Booking } from '../domain/booking.js';
import { MAX_PENDING_BOOKINGS } from '../domain/booking-limits.js';
import { BookingRepository } from '../domain/booking-repository.js';
import { CancellationPolicy } from '../domain/cancellation-policy.js';
import {
  CancellationClosedError,
  InvalidBookingStateError,
  PendingLimitReachedError,
  RoomUnavailableError,
} from '../domain/errors.js';
import { GuestCheckedOut } from '../domain/guest-checked-out.js';
import { StayPeriod } from '../domain/stay-period.js';
import { AvailabilityQuery } from './availability-query.js';
import { BookingViewAssembler } from './booking-view-assembler.js';
import { loadBooking, loadOwnedBooking, loadVisibleBooking } from './load-booking.js';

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

const toQuoteLines = <S extends PricedService>(
  quote: PriceQuote<S>,
  roomNumber: string,
  nameOf: (line: S) => string,
): QuoteLineView[] => [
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
    name: nameOf(line),
    unit: line.unit,
    quantity: line.quantity,
    unitPrice: line.unitPrice,
    amount: line.amount,
  })),
];

@Injectable()
export class BookingService {
  private readonly logger = new Logger(BookingService.name);

  constructor(
    private readonly catalog: CatalogFacade,
    private readonly availability: AvailabilityQuery,
    private readonly bookings: BookingRepository,
    private readonly views: BookingViewAssembler,
    private readonly clock: Clock,
    private readonly events: EventEmitter2,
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
    const quote = Booking.priceStay(room, stay, services, input.guests);
    return {
      roomId: room.id,
      checkIn: stay.checkIn.toString(),
      checkOut: stay.checkOut.toString(),
      nights: quote.nights,
      guests: input.guests,
      lines: toQuoteLines(quote, room.number, (line: NamedService) => line.name),
      total: quote.total,
    };
  }

  // The price of the whole stay with a later check-out, at the booking's own prices.
  async extensionQuote(id: string, newCheckOut: CalendarDate, actor: Actor): Promise<QuoteView> {
    const booking = await loadOwnedBooking(this.bookings, id, actor);
    const [room] = await this.catalog.describeRooms([booking.roomId]);
    const nameOf = await this.nameServices(booking);
    const quote = booking.priceExtension(newCheckOut, this.clock.today());
    await this.assertAddedNightsFree(booking, newCheckOut);
    return {
      roomId: booking.roomId,
      checkIn: booking.stay.checkIn.toString(),
      checkOut: newCheckOut.toString(),
      nights: quote.nights,
      guests: booking.guests,
      lines: toQuoteLines(quote, room.number, (line) => nameOf(line.serviceId)),
      total: quote.total,
    };
  }

  // The owner moves a confirmed or checked-in booking's check-out later; the stored row decides when
  // another request changed the booking first, and the database refuses a night taken in the meantime.
  async extend(id: string, newCheckOut: CalendarDate, actor: Actor): Promise<BookingView> {
    const booking = await loadOwnedBooking(this.bookings, id, actor);
    booking.extend(newCheckOut, actor, this.clock.today(), this.clock.now());
    await this.assertAddedNightsFree(booking, newCheckOut);
    const view = await this.views.assembleOne(booking);
    await this.save(booking);
    this.logger.log({ msg: 'booking extended', userId: actor.userId, objectId: id });
    return view;
  }

  private async nameServices(booking: Booking): Promise<(serviceId: string) => string> {
    const labels = await this.catalog.describeServices(booking.lines.map((line) => line.serviceId));
    const names = new Map(labels.map((label) => [label.id, label.name]));
    return (serviceId) => {
      const name = names.get(serviceId);
      if (name === undefined) throw new Error(`Service ${serviceId} is missing from the catalog.`);
      return name;
    };
  }

  // The nights from the booking's stored check-out up to the new one must be free of other bookings.
  private async assertAddedNightsFree(booking: Booking, newCheckOut: CalendarDate): Promise<void> {
    const added = StayPeriod.restore(booking.expectedCheckOut, newCheckOut);
    if ((await this.availability.bookedRoomIds(added)).includes(booking.roomId)) {
      throw new RoomUnavailableError();
    }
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
    const view = await this.views.assembleOne(booking);
    await this.bookings.transaction(async (uow) => {
      if ((await uow.lockGuestAndCountPending(actor.userId)) >= MAX_PENDING_BOOKINGS) {
        throw new PendingLimitReachedError();
      }
      await uow.insert(booking);
    });
    this.logger.log({ msg: 'booking created', userId: actor.userId, objectId: booking.id });
    return view;
  }

  // A manager confirms a pending booking; the stored row decides when another request changed it first.
  async confirm(id: string, actor: Actor): Promise<BookingView> {
    const booking = await loadBooking(this.bookings, id);
    booking.confirm(actor, this.clock.today(), this.clock.now());
    const view = await this.views.assembleOne(booking);
    await this.save(booking);
    this.logger.log({ msg: 'booking confirmed', userId: actor.userId, objectId: id });
    return view;
  }

  // A manager records a confirmed booking's arrival.
  async checkIn(id: string, actor: Actor): Promise<BookingView> {
    const booking = await loadBooking(this.bookings, id);
    booking.checkIn(actor, this.clock.today(), this.clock.now());
    const view = await this.views.assembleOne(booking);
    await this.save(booking);
    this.logger.log({ msg: 'booking checked in', userId: actor.userId, objectId: id });
    return view;
  }

  // A manager records a checked-in booking's departure; the event goes out once the row is stored.
  async checkOut(id: string, actor: Actor): Promise<BookingView> {
    const booking = await loadBooking(this.bookings, id);
    booking.checkOut(actor, this.clock.now());
    const view = await this.views.assembleOne(booking);
    await this.save(booking);
    for (const event of booking.pullEvents()) this.events.emit(GuestCheckedOut.name, event);
    this.logger.log({ msg: 'booking checked out', userId: actor.userId, objectId: id });
    return view;
  }

  // A guest who is not the owner gets the reply of a missing booking.
  async cancel(id: string, actor: Actor): Promise<BookingView> {
    const booking = await loadVisibleBooking(this.bookings, id, actor);
    const policy = await this.readPolicy();
    booking.cancel(actor, this.clock.now(), policy);
    const view = await this.views.assembleOne(booking);
    try {
      await this.save(booking);
    } catch (error) {
      if (error instanceof InvalidBookingStateError) await this.recheckCancel(id, actor, policy, error);
      throw error;
    }
    this.logger.log({ msg: 'booking cancelled', userId: actor.userId, objectId: id });
    return view;
  }

  // The stored booking changed after it was read: a guest's cancel that now falls inside the window
  // gets the window's refusal, any other cancel keeps the refusal of the changed status.
  private async recheckCancel(
    id: string,
    actor: Actor,
    policy: CancellationPolicy,
    refusal: InvalidBookingStateError,
  ): Promise<void> {
    const stored = await loadBooking(this.bookings, id);
    try {
      stored.cancel(actor, this.clock.now(), policy);
    } catch (error) {
      if (error instanceof CancellationClosedError) throw error;
    }
    throw refusal;
  }

  private async readPolicy(): Promise<CancellationPolicy> {
    const settings = await this.catalog.getSettings();
    return CancellationPolicy.fromSettings(settings, this.clock.timeZone);
  }

  private async save(booking: Booking): Promise<void> {
    const expected = booking.expectedStatus;
    await this.bookings.transaction((uow) => uow.update(booking, expected));
  }
}

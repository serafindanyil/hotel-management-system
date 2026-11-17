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
import {
  CapacityExceededError,
  PendingLimitReachedError,
  RoomUnavailableError,
} from '../domain/errors.js';
import { PriceCalculator } from '../domain/price-calculator.js';
import { StayPeriod } from '../domain/stay-period.js';
import { AvailabilityQuery } from './availability-query.js';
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
}

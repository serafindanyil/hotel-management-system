import type {
  BookingDetailsView,
  BookingHistoryEntryView,
  BookingView,
  FrontDeskBookingView,
  FrontDeskView,
} from '../application/booking-view.js';
import type {
  BookingDetailsResponse,
  BookingHistoryEntryResponse,
  BookingResponse,
  FrontDeskBookingResponse,
  FrontDeskResponse,
} from './booking.response.js';

import { Injectable } from '@nestjs/common';

import { RoomResponseMapper } from '../../catalog/index.js';

import { MoneyResponse } from '../../../infrastructure/http/money.response.js';

@Injectable()
export class BookingResponseMapper {
  constructor(private readonly rooms: RoomResponseMapper) {}

  toResponse(view: BookingView): BookingResponse {
    return {
      id: view.id,
      status: view.status,
      room: {
        id: view.room.id,
        number: view.room.number,
        category: view.room.category,
        firstPhoto: view.room.firstPhoto === null ? null : this.rooms.toPhoto(view.room.firstPhoto),
      },
      checkIn: view.checkIn,
      checkOut: view.checkOut,
      nights: view.nights,
      guests: view.guests,
      nightlyRate: MoneyResponse.from(view.nightlyRate),
      services: view.services.map((service) => ({
        ...service,
        unitPrice: MoneyResponse.from(service.unitPrice),
        amount: MoneyResponse.from(service.amount),
      })),
      total: MoneyResponse.from(view.total),
      createdAt: view.createdAt.toISOString(),
      freeCancellationUntil: view.freeCancellationUntil?.toISOString() ?? null,
    };
  }

  toDetails(view: BookingDetailsView): BookingDetailsResponse {
    return {
      ...this.toResponse(view),
      history: view.history.map((entry) => this.toHistoryEntry(entry)),
      ...(view.guestEmail === undefined ? {} : { guestEmail: view.guestEmail }),
    };
  }

  toFrontDesk(view: FrontDeskView): FrontDeskResponse {
    return {
      date: view.date.toString(),
      pending: view.pending.map((booking) => this.toFrontDeskBooking(booking)),
      arrivals: view.arrivals.map((booking) => this.toFrontDeskBooking(booking)),
      inHouse: view.inHouse.map((booking) => this.toFrontDeskBooking(booking)),
      departures: view.departures.map((booking) => this.toFrontDeskBooking(booking)),
    };
  }

  private toHistoryEntry(entry: BookingHistoryEntryView): BookingHistoryEntryResponse {
    return {
      action: entry.action,
      actorRole: entry.actorRole,
      at: entry.at.toISOString(),
      ...(entry.actorId === undefined ? {} : { actorId: entry.actorId }),
    };
  }

  private toFrontDeskBooking(booking: FrontDeskBookingView): FrontDeskBookingResponse {
    return { ...this.toResponse(booking), guestEmail: booking.guestEmail };
  }
}

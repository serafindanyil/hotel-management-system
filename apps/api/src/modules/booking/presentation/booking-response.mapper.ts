import type { BookingView, FrontDeskView } from '../application/booking-view.js';
import type { BookingResponse, FrontDeskResponse } from './booking.response.js';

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

  toFrontDesk(view: FrontDeskView): FrontDeskResponse {
    return {
      date: view.date.toString(),
      pending: view.pending.map((booking) => ({ ...this.toResponse(booking), guestEmail: booking.guestEmail })),
    };
  }
}

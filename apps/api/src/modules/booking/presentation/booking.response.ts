import type { PricingUnit, RoomCategory, ServiceKind } from '../../catalog/index.js';
import type { BookingAction, BookingStatus } from '../application/booking-view.js';

import { RoomPhotoResponse } from '../../catalog/index.js';

import { MoneyResponse } from '../../../infrastructure/http/money.response.js';

export class BookingRoomResponse {
  id: string;

  number: string;

  category: RoomCategory;

  firstPhoto: RoomPhotoResponse | null;
}

export class BookingServiceResponse {
  serviceId: string;

  name: string;

  kind: ServiceKind;

  unit: PricingUnit;

  // The price at booking time.
  unitPrice: MoneyResponse;

  amount: MoneyResponse;
}

export class BookingResponse {
  id: string;

  status: BookingStatus;

  room: BookingRoomResponse;

  checkIn: string;

  checkOut: string;

  nights: number;

  guests: number;

  // The room's nightly price at booking time.
  nightlyRate: MoneyResponse;

  services: BookingServiceResponse[];

  total: MoneyResponse;

  // ISO 8601 instant, UTC.
  createdAt: string;

  // ISO 8601 instant; null while no cancellation deadline applies.
  freeCancellationUntil: string | null;
}

export class BookingHistoryEntryResponse {
  action: BookingAction;

  actorRole: 'GUEST' | 'MANAGER';

  // ISO 8601 instant, UTC.
  at: string;

  // The user who acted. Present only when a manager reads.
  actorId?: string;
}

export class BookingDetailsResponse extends BookingResponse {
  // Oldest first.
  history: BookingHistoryEntryResponse[];

  // The guest's stored email; null when none is stored. Present only when a manager reads.
  guestEmail?: string | null;
}

export class FrontDeskBookingResponse extends BookingResponse {
  // The guest's stored email; null when none is stored.
  guestEmail: string | null;
}

export class FrontDeskResponse {
  // The date the list was cut at, YYYY-MM-DD.
  date: string;

  // Pending bookings that end after the date, earliest check-in first, then earliest created first.
  pending: FrontDeskBookingResponse[];

  // Confirmed bookings whose stay covers the date's night, late arrivals included, earliest check-in first, then by room number.
  arrivals: FrontDeskBookingResponse[];

  // Checked-in bookings that end after the date, earliest check-out first, then by room number.
  inHouse: FrontDeskBookingResponse[];

  // Checked-in bookings that end on or before the date, overdue ones included, earliest check-out first, then by room number.
  departures: FrontDeskBookingResponse[];
}

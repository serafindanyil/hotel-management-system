import type { PricingUnit, RoomCategory, ServiceKind } from '../../catalog/index.js';
import type { BookingStatus } from '../application/booking-view.js';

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

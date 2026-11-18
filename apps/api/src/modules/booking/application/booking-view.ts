import type { CalendarDate } from '../../../shared/calendar-date.js';
import type { Money } from '../../../shared/money.js';
import type { RoomCategory, RoomPhotoView, ServiceKind } from '../../catalog/index.js';
import type { BookingStatus } from '../domain/booking-status.js';
import type { ServiceUnit } from '../domain/service-pricing.js';

// The statuses a booking reply shows, as the presentation layer reads them.
export type { BookingStatus };

export type BookingServiceLineView = {
  serviceId: string;
  name: string;
  kind: ServiceKind;
  unit: ServiceUnit;
  unitPrice: Money;
  amount: Money;
};

export type BookingView = {
  id: string;
  status: BookingStatus;
  room: { id: string; number: string; category: RoomCategory; firstPhoto: RoomPhotoView | null };
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  nightlyRate: Money;
  services: BookingServiceLineView[];
  total: Money;
  createdAt: Date;
  // Until when a guest may cancel for free; null while no rule gives one.
  freeCancellationUntil: Date | null;
};

export type FrontDeskBookingView = BookingView & { guestEmail: string | null };

export type FrontDeskView = { date: CalendarDate; pending: FrontDeskBookingView[] };

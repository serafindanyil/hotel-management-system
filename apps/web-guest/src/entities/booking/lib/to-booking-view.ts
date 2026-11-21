import type { BookingDetailsResponse, BookingResponse, BookingServiceResponse } from '@/shared/types';
import type { BookingCharge, BookingDetailsView, BookingView, ChargeUnit } from '../types/booking-view';

import { BOOKING_CATEGORY_LABELS } from '../config/booking-category-labels';
import { BOOKING_COPY } from '../config/booking-copy';

import { toBookingHistoryView } from './to-booking-history-view';

const REFERENCE_LENGTH = 8;

const CHARGE_UNITS = {
  PER_NIGHT: 'night',
  PER_STAY: 'stay',
} as const satisfies Record<BookingServiceResponse['unit'], ChargeUnit>;

const toBookingCharge = (service: BookingServiceResponse): BookingCharge => ({
  id: service.serviceId,
  kind: service.kind,
  label: service.name,
  unit: CHARGE_UNITS[service.unit],
  unitPriceMinor: service.unitPrice.amountMinor,
  amountMinor: service.amount.amountMinor,
});

const toRoomTitle = ({ category, number }: BookingResponse['room']): string =>
  `${BOOKING_CATEGORY_LABELS[category]} ${BOOKING_COPY.roomWord} ${number}`;

export const toBookingView = (booking: BookingResponse): BookingView => ({
  id: booking.id,
  reference: booking.id.slice(0, REFERENCE_LENGTH).toUpperCase(),
  roomId: booking.room.id,
  roomTitle: toRoomTitle(booking.room),
  category: booking.room.category,
  photoSrc: booking.room.firstPhoto?.url,
  checkIn: booking.checkIn,
  checkOut: booking.checkOut,
  guests: booking.guests,
  nights: booking.nights,
  status: booking.status,
  nightlyPriceMinor: booking.nightlyRate.amountMinor,
  totalMinor: booking.total.amountMinor,
  charges: booking.services.map(toBookingCharge),
  freeCancellationUntil: booking.freeCancellationUntil,
});

export const toBookingDetailsView = (booking: BookingDetailsResponse): BookingDetailsView => ({
  ...toBookingView(booking),
  history: booking.history.map(toBookingHistoryView),
});

import type {
  BookingDetailsDto,
  BookingFact,
  BookingHistoryRow,
  BookingServiceRow,
  BookingDetailsView,
} from '../types/booking-types';

import { BOOKING_STATUS_LABELS, ROOM_CATEGORY_LABELS } from '@/shared/config';
import { formatDateTime, formatMoney } from '@/shared/lib';

import {
  BOOKING_DETAILS_COPY,
  HISTORY_ACTION_LABELS,
  HISTORY_ROLE_LABELS,
  SERVICE_UNIT_LABELS,
} from '../config/booking-copy';

const mapFacts = (booking: BookingDetailsDto): BookingFact[] => {
  const labels = BOOKING_DETAILS_COPY.facts;
  return [
    { label: labels.guest, value: booking.guestEmail ?? BOOKING_DETAILS_COPY.noValue },
    {
      label: labels.stay,
      value: BOOKING_DETAILS_COPY.stay({
        checkIn: booking.checkIn,
        checkOut: booking.checkOut,
        nights: BOOKING_DETAILS_COPY.nights(booking.nights),
      }),
    },
    { label: labels.guests, value: String(booking.guests) },
    { label: labels.nightlyRate, value: formatMoney(booking.nightlyRate.amountMinor) },
    { label: labels.total, value: formatMoney(booking.total.amountMinor) },
    { label: labels.created, value: formatDateTime(booking.createdAt) },
  ];
};

const mapServices = (booking: BookingDetailsDto): BookingServiceRow[] =>
  booking.services.map((service) => ({
    key: service.serviceId,
    name: service.name,
    unitPrice: `${formatMoney(service.unitPrice.amountMinor)} ${SERVICE_UNIT_LABELS[service.unit]}`,
    amount: formatMoney(service.amount.amountMinor),
  }));

const mapHistory = (booking: BookingDetailsDto): BookingHistoryRow[] =>
  booking.history.map((entry, index) => ({
    key: `${index}-${entry.at}-${entry.action}`,
    action: HISTORY_ACTION_LABELS[entry.action],
    role: HISTORY_ROLE_LABELS[entry.actorRole],
    actorId: entry.actorId ?? BOOKING_DETAILS_COPY.noValue,
    at: formatDateTime(entry.at),
  }));

export const mapBookingDetails = (booking: BookingDetailsDto): BookingDetailsView => ({
  id: booking.id,
  title: `${booking.room.number} · ${ROOM_CATEGORY_LABELS[booking.room.category]}`,
  status: BOOKING_STATUS_LABELS[booking.status],
  facts: mapFacts(booking),
  services: mapServices(booking),
  history: mapHistory(booking),
});

import type { BookingDetailsView, BookingHistoryRow, BookingServiceRow } from './booking-types';

export type BookingDetailsProps = { bookingId: string };

export type BookingDetailsCardProps = { booking: BookingDetailsView };

export type BookingServicesTableProps = { services: BookingServiceRow[] };

export type BookingHistoryTableProps = { history: BookingHistoryRow[] };

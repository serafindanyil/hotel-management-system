import type { BookingStatus } from '@/entities/booking';

import { EXTENDABLE_STATUSES } from '../config/extend-booking-config';

export const canExtendBooking = (status: BookingStatus, checkOut: string, today: string): boolean =>
  EXTENDABLE_STATUSES[status] && today < checkOut;

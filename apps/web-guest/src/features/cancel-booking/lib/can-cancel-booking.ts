import type { BookingStatus } from '@/entities/booking';

import { CANCELLABLE_STATUSES } from '../config/cancel-booking-config';

export const canCancelBooking = (status: BookingStatus): boolean => CANCELLABLE_STATUSES[status];

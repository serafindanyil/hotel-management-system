import type { BookingView } from '@/entities/booking';
import type { BookingActions } from '../types/booking-details-page-props';

import { canCancelBooking } from '@/features/cancel-booking';
import { canExtendBooking } from '@/features/extend-booking';
import { getHotelToday } from '@/shared/lib';

export const resolveBookingActions = ({
  status,
  checkOut,
}: Pick<BookingView, 'status' | 'checkOut'>): BookingActions => {
  const canExtend = canExtendBooking(status, checkOut, getHotelToday());
  const canCancel = canCancelBooking(status);
  return { canExtend, canCancel, hasAny: canExtend || canCancel };
};

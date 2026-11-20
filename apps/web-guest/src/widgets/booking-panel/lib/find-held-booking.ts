import type { BookingResponse, CreateBookingRequest } from '@/shared/types';

type HeldStay = Pick<CreateBookingRequest, 'roomId' | 'checkIn' | 'checkOut'>;

const HOLDING_STATUSES: readonly BookingResponse['status'][] = ['PENDING', 'CONFIRMED'];

export const findHeldBooking = (
  bookings: readonly BookingResponse[],
  { roomId, checkIn, checkOut }: HeldStay,
): BookingResponse | undefined =>
  bookings.find(
    (booking) =>
      HOLDING_STATUSES.includes(booking.status) &&
      booking.room.id === roomId &&
      booking.checkIn === checkIn &&
      booking.checkOut === checkOut,
  );

import { BOOKING_ID_PATTERN } from '../config/booking-rules';

export const isBookingId = (value: string): boolean => BOOKING_ID_PATTERN.test(value);

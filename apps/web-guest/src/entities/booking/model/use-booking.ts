import { getBooking } from '../api/get-bookings';

export const useBooking = (bookingId: string) => ({ state: { booking: getBooking(bookingId) } });

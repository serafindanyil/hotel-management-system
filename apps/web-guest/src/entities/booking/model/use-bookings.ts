import { getBookings } from '../api/get-bookings';

export const useBookings = () => ({ state: { bookings: getBookings() } });

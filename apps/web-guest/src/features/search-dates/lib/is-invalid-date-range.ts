import type { SearchDates } from '../types/search-dates';

export const isInvalidDateRange = ({ checkIn, checkOut }: SearchDates): boolean =>
  checkIn !== '' && checkOut !== '' && checkOut <= checkIn;

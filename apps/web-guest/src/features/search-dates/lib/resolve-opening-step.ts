import type { DateStep } from '../types/date-range-picker';
import type { SearchDates } from '../types/search-dates';

export const resolveOpeningStep = ({ checkIn, checkOut }: SearchDates): DateStep =>
  checkIn !== '' && checkOut === '' ? 'checkOut' : 'checkIn';

import type { DayState, MonthCell } from '../types/date-range-picker';
import type { SearchDates } from '../types/search-dates';

export const isPastDay = (iso: string, today: string): boolean => iso < today;

export const resolveDayState = (cell: MonthCell, dates: SearchDates, today: string): DayState => {
  if (cell.iso === dates.checkIn || cell.iso === dates.checkOut) return 'selected';
  if (isPastDay(cell.iso, today)) return 'disabled';
  const isBetween =
    dates.checkIn !== '' && dates.checkOut !== '' && cell.iso > dates.checkIn && cell.iso < dates.checkOut;
  if (isBetween) return 'range';
  return cell.isOutside ? 'outside' : 'current';
};

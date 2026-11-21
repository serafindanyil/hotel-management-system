import type { CalendarDayRules } from '@/shared/ui';
import type { SearchDates } from '../types/search-dates';

const isBetween = (iso: string, { checkIn, checkOut }: SearchDates): boolean =>
  checkIn !== '' && checkOut !== '' && iso > checkIn && iso < checkOut;

export const buildRangeDayRules = (dates: SearchDates, today: string): CalendarDayRules => ({
  isDisabled: (iso) => iso < today,
  isSelected: (iso) => iso === dates.checkIn || iso === dates.checkOut,
  isInRange: (iso) => isBetween(iso, dates),
});

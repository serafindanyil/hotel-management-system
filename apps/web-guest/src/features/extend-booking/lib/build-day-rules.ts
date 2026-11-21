import type { CalendarDayRules } from '@/shared/ui';
import type { ExtendRange } from '../types/extend-booking';

export const buildDayRules = ({ min, max }: ExtendRange, pickedDate: string): CalendarDayRules => ({
  isDisabled: (iso) => iso < min || iso > max,
  isSelected: (iso) => iso === pickedDate,
});

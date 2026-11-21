import type { CalendarDayRules, DayState, MonthCell } from '../types/calendar';

export const resolveDayState = (
  cell: MonthCell,
  { isDisabled, isSelected, isInRange }: CalendarDayRules,
): DayState => {
  if (isSelected(cell.iso)) return 'selected';
  if (isDisabled(cell.iso)) return 'disabled';
  if (isInRange?.(cell.iso)) return 'range';
  return cell.isOutside ? 'outside' : 'current';
};

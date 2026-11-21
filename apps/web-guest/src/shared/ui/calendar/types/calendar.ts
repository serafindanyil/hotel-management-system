export type ViewedMonth = { year: number; month: number };

export type MonthCell = { iso: string; day: number; isOutside: boolean };

export type DayState = 'selected' | 'range' | 'disabled' | 'outside' | 'current';

export type CalendarDayRules = {
  isDisabled: (iso: string) => boolean;
  isSelected: (iso: string) => boolean;
  isInRange?: (iso: string) => boolean;
};

export type CalendarGridProps = CalendarDayRules & {
  viewedMonth: ViewedMonth;
  onDayClick: (iso: string) => void;
};

export type CalendarMonthArrowsProps = {
  isPreviousDisabled: boolean;
  isNextDisabled: boolean;
  onShift: (delta: number) => void;
};

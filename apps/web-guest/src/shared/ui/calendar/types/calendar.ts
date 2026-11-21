export type ViewedMonth = { year: number; month: number };

export type DayStateKey = 'selected' | 'range' | 'blocked' | 'outside' | 'current';

export type MonthLimits = { first: ViewedMonth; last: ViewedMonth };

export type CalendarDayRules = {
  isDisabled: (iso: string) => boolean;
  isSelected: (iso: string) => boolean;
  isInRange?: (iso: string) => boolean;
};

export type CalendarGridProps = CalendarDayRules & {
  viewedMonth: ViewedMonth;
  monthLimits: MonthLimits;
  onDayClick: (iso: string) => void;
  onMonthShift: (delta: number) => void;
};

export type CalendarMonthArrowsProps = {
  isPreviousDisabled: boolean;
  isNextDisabled: boolean;
  onShift: (delta: number) => void;
};

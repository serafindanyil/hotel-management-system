import type { RefObject } from 'react';
import type { SearchDates } from './search-dates';

export type DateStep = 'checkIn' | 'checkOut';

export type PanelPlacement = 'below' | 'above';

export type PanelFit = { placement: PanelPlacement; isCut: boolean };

export type PanelSpace = { above: number; below: number; panelHeight: number };

export type ViewedMonth = { year: number; month: number };

export type MonthCell = { iso: string; day: number; isOutside: boolean };

export type DayState = 'selected' | 'range' | 'disabled' | 'outside' | 'current';

export type DayPickResult = { dates: SearchDates; nextStep: DateStep; isComplete: boolean };

export type DateRangePickerRefs = {
  rootRef: RefObject<HTMLDivElement | null>;
  checkInRef: RefObject<HTMLButtonElement | null>;
  checkOutRef: RefObject<HTMLButtonElement | null>;
  panelRef: RefObject<HTMLDivElement | null>;
};

export type DateRangePickerOptions = {
  dates: SearchDates;
  onChange: (dates: SearchDates) => void;
  refs: DateRangePickerRefs;
};

export type DateRangePickerState = {
  isOpen: boolean;
  step: DateStep;
  today: string;
  viewedMonth: ViewedMonth;
  isMonthViewOpen: boolean;
  placement: PanelPlacement;
};

export type DateRangePickerActions = {
  handleFieldClick: (target: DateStep) => void;
  handleDayClick: (iso: string) => void;
  handleMonthShift: (delta: number) => void;
  handleMonthViewToggle: () => void;
  handleMonthPick: (month: ViewedMonth) => void;
  handleClear: () => void;
  handleToday: () => void;
};

export type DateRangePickerController = {
  state: DateRangePickerState;
  actions: DateRangePickerActions;
};

export type DateRangePanelProps = {
  dates: SearchDates;
  controller: DateRangePickerController;
  panelRef: RefObject<HTMLDivElement | null>;
  placement: PanelPlacement;
  className?: string;
};

export type CalendarGridProps = {
  dates: SearchDates;
  today: string;
  viewedMonth: ViewedMonth;
  onDayClick: (iso: string) => void;
};

export type MonthYearListProps = {
  viewedMonth: ViewedMonth;
  todayMonth: ViewedMonth;
  onPick: (month: ViewedMonth) => void;
};

export type YearMonthGridProps = MonthYearListProps & { year: number };

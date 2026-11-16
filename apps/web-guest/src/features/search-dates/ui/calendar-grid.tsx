import type { CalendarGridProps, DayState } from '../types/date-range-picker';

import { cn } from '@/shared/lib';

import { buildMonthGrid } from '../lib/build-month-grid';
import { formatDayLabel } from '../lib/format-day-label';
import { formatMonthTitle } from '../lib/format-month-title';
import { isPastDay, resolveDayState } from '../lib/resolve-day-state';

const DAY_BASE_CLASS =
  'flex h-7 w-10 items-center justify-center rounded-none text-body-sm tabular-nums transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-300 focus-visible:-outline-offset-2';

const DAY_STATE_CLASSES = {
  selected: 'bg-primary-300 font-medium text-surface-100',
  range: 'bg-secondary-100 text-neutral-400 hover:bg-secondary-200',
  disabled: 'bg-surface-100 text-neutral-200',
  outside: 'bg-surface-100 text-neutral-300 hover:bg-secondary-100',
  current: 'bg-surface-100 text-neutral-400 hover:bg-secondary-100',
} as const satisfies Record<DayState, string>;

export const CalendarGrid = ({ dates, today, viewedMonth, onDayClick }: CalendarGridProps) => (
  <div
    role="grid"
    aria-label={formatMonthTitle(viewedMonth)}
    className="grid grid-cols-7 justify-items-center"
  >
    {buildMonthGrid(viewedMonth).map((cell) => {
      const dayState = resolveDayState(cell, dates, today);
      return (
        <button
          key={cell.iso}
          type="button"
          disabled={isPastDay(cell.iso, today)}
          aria-selected={dayState === 'selected' ? true : undefined}
          aria-label={formatDayLabel(cell.iso)}
          onClick={() => onDayClick(cell.iso)}
          className={cn(DAY_BASE_CLASS, DAY_STATE_CLASSES[dayState])}
        >
          {cell.day}
        </button>
      );
    })}
  </div>
);

import type { YearMonthGridProps } from '../types/date-range-picker';

import { cn } from '@/shared/lib';

import { SEARCH_DATES_COPY as COPY } from '../config/search-dates-copy';
import { isPastMonth } from '../lib/viewed-month';

const MONTH_GRID_CLASS =
  'grid grid-cols-4 gap-xs border-b border-neutral-100 bg-surface-100 py-xs';
const MONTH_CLASS =
  'flex h-8 items-center justify-center rounded-none bg-surface-100 text-body-md text-neutral-400 transition-colors duration-state-change ease-state-change enabled:hover:bg-secondary-100 disabled:text-neutral-200';
const VIEWED_MONTH_CLASS = 'bg-primary-300 font-medium text-surface-100 enabled:hover:bg-primary-300';

export const YearMonthGrid = ({ year, viewedMonth, todayMonth, onPick }: YearMonthGridProps) => (
  <div className={MONTH_GRID_CLASS}>
    {COPY.monthShortNames.map((label, month) => {
      const isViewed = year === viewedMonth.year && month === viewedMonth.month;
      return (
        <button
          key={label}
          type="button"
          disabled={isPastMonth({ year, month }, todayMonth)}
          aria-current={isViewed ? 'true' : undefined}
          onClick={() => onPick({ year, month })}
          className={cn(MONTH_CLASS, isViewed && VIEWED_MONTH_CLASS)}
        >
          {label}
        </button>
      );
    })}
  </div>
);

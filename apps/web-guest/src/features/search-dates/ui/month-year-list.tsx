import type { MonthYearListProps } from '../types/date-range-picker';

import { Fragment, useLayoutEffect, useRef, useState } from 'react';

import { SEARCH_DATES_COPY as COPY } from '../config/search-dates-copy';
import { buildYearRange } from '../lib/build-year-range';
import { YearMonthGrid } from './year-month-grid';

const LIST_CLASS = 'relative min-h-0 flex-1 overflow-y-auto border-t border-neutral-100';
const YEAR_ROW_CLASS =
  'w-full border-b border-neutral-100 bg-surface-200 px-md py-xs text-left text-body-md tabular-nums text-neutral-400 transition-colors duration-state-change ease-state-change hover:bg-secondary-100';

export const MonthYearList = ({ viewedMonth, todayMonth, onPick }: MonthYearListProps) => {
  const [openYear, setOpenYear] = useState(viewedMonth.year);
  const listRef = useRef<HTMLDivElement>(null);
  const openYearRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    if (listRef.current && openYearRef.current) {
      listRef.current.scrollTop = openYearRef.current.offsetTop;
    }
  }, [openYear]);

  return (
    <div
      ref={listRef}
      role="region"
      aria-label={COPY.monthYearRegion}
      className={LIST_CLASS}
    >
      {buildYearRange(todayMonth.year).map((year) => (
        <Fragment key={year}>
          <button
            ref={year === openYear ? openYearRef : undefined}
            type="button"
            aria-expanded={year === openYear}
            onClick={() => setOpenYear(year)}
            className={YEAR_ROW_CLASS}
          >
            {year}
          </button>
          {year === openYear && (
            <YearMonthGrid
              year={year}
              viewedMonth={viewedMonth}
              todayMonth={todayMonth}
              onPick={onPick}
            />
          )}
        </Fragment>
      ))}
    </div>
  );
};

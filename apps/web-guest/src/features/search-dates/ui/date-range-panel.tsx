import type { DateRangePanelProps, PanelPlacement } from '../types/date-range-picker';

import { cn } from '@/shared/lib';
import { Icon } from '@/shared/ui';

import { SEARCH_DATES_COPY as COPY } from '../config/search-dates-copy';
import { formatMonthTitle } from '../lib/format-month-title';
import { isLastViewableMonth, isPastMonth, toViewedMonth } from '../lib/viewed-month';
import { CalendarGrid } from './calendar-grid';
import { MonthYearList } from './month-year-list';

const PANEL_CLASS =
  'absolute z-date-picker flex h-date-picker-panel w-full flex-col gap-sm rounded-sm border border-neutral-100 bg-surface-100 px-sm py-sm shadow-date-picker';
const PLACEMENT_CLASSES = {
  below: 'top-full mt-xs',
  above: 'bottom-full mb-xs',
} as const satisfies Record<PanelPlacement, string>;
const FOCUS_CLASS =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-300 focus-visible:outline-offset-2';
const STATE_CLASS = `transition-colors duration-state-change ease-state-change ${FOCUS_CLASS}`;
const MONTH_BUTTON_CLASS = `inline-flex min-h-8 items-center gap-xs rounded-sm px-1 text-label-md text-neutral-400 hover:bg-secondary-100 ${STATE_CLASS}`;
const ARROW_CLASS = `inline-flex size-8 items-center justify-center rounded-sm text-neutral-400 enabled:hover:bg-secondary-100 disabled:text-neutral-200 ${STATE_CLASS}`;
const FOOTER_BUTTON_CLASS = `inline-flex min-h-8 items-center rounded-sm px-2 text-label-md text-primary-400 hover:bg-secondary-100 ${STATE_CLASS}`;
const MONTH_VIEW_OPEN_CLASS = 'text-neutral-300';
const WEEKDAY_CLASS = 'flex h-6 items-center justify-center text-label-sm text-neutral-300';
const WEEKDAYS_CLASS = 'grid w-full grid-cols-calendar-week justify-between text-center';

export const DateRangePanel = ({
  dates,
  controller,
  panelRef,
  placement,
  className,
}: DateRangePanelProps) => {
  const { state, actions } = controller;
  const todayMonth = toViewedMonth(state.today);
  const isCurrentMonthViewed = !isPastMonth(todayMonth, state.viewedMonth);
  const isLastMonthViewed = isLastViewableMonth(state.viewedMonth, todayMonth);

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-label={COPY.chooseDates}
      className={cn(PANEL_CLASS, PLACEMENT_CLASSES[placement], className)}
    >
      <div className="flex items-center justify-between">
        <button
          type="button"
          aria-label={COPY.selectMonthYear}
          aria-expanded={state.isMonthViewOpen}
          onClick={actions.handleMonthViewToggle}
          className={cn(MONTH_BUTTON_CLASS, state.isMonthViewOpen && MONTH_VIEW_OPEN_CLASS)}
        >
          {formatMonthTitle(state.viewedMonth)}
          <Icon name="chevronDown" className="size-icon-md" />
        </button>
        {!state.isMonthViewOpen && (
          <div className="flex items-center gap-xs">
            <button
              type="button"
              aria-label={COPY.previousMonth}
              disabled={isCurrentMonthViewed}
              onClick={() => actions.handleMonthShift(-1)}
              className={ARROW_CLASS}
            >
              <Icon name="arrowUp" className="size-icon-md" />
            </button>
            <button
              type="button"
              aria-label={COPY.nextMonth}
              disabled={isLastMonthViewed}
              onClick={() => actions.handleMonthShift(1)}
              className={ARROW_CLASS}
            >
              <Icon name="arrowDown" className="size-icon-md" />
            </button>
          </div>
        )}
      </div>
      {state.isMonthViewOpen ? (
        <MonthYearList
          viewedMonth={state.viewedMonth}
          todayMonth={todayMonth}
          onPick={actions.handleMonthPick}
        />
      ) : (
        <>
          <div aria-hidden className={WEEKDAYS_CLASS}>
            {COPY.weekdays.map(({ key, letter }) => (
              <span key={key} className={WEEKDAY_CLASS}>
                {letter}
              </span>
            ))}
          </div>
          <CalendarGrid
            dates={dates}
            today={state.today}
            viewedMonth={state.viewedMonth}
            onDayClick={actions.handleDayClick}
          />
          <div className="flex items-center justify-between border-t border-neutral-100 pt-xs">
            <button type="button" onClick={actions.handleClear} className={FOOTER_BUTTON_CLASS}>
              {COPY.clear}
            </button>
            <button type="button" onClick={actions.handleToday} className={FOOTER_BUTTON_CLASS}>
              {COPY.today}
            </button>
          </div>
        </>
      )}
    </div>
  );
};

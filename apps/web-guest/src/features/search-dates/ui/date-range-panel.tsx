import type { DateRangePanelProps, PanelPlacement } from '../types/date-range-picker';

import { cn } from '@/shared/lib';
import {
  CalendarGrid,
  CalendarMonthArrows,
  formatMonthTitle,
  Icon,
  isMonthBefore,
  toViewedMonth,
} from '@/shared/ui';

import { SEARCH_DATES_COPY as COPY } from '../config/search-dates-copy';
import { buildRangeDayRules } from '../lib/build-range-day-rules';
import { isLastViewableMonth, resolveLastMonth } from '../lib/viewed-month';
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
const FOOTER_BUTTON_CLASS = `inline-flex min-h-8 items-center rounded-sm px-2 text-label-md text-primary-400 hover:bg-secondary-100 ${STATE_CLASS}`;
const MONTH_VIEW_OPEN_CLASS = 'text-neutral-300';

export const DateRangePanel = ({
  dates,
  controller,
  panelRef,
  placement,
  className,
}: DateRangePanelProps) => {
  const { state, actions } = controller;
  const todayMonth = toViewedMonth(state.today);
  const isCurrentMonthViewed = !isMonthBefore(todayMonth, state.viewedMonth);
  const monthLimits = { first: todayMonth, last: resolveLastMonth(todayMonth) };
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
          <CalendarMonthArrows
            isPreviousDisabled={isCurrentMonthViewed}
            isNextDisabled={isLastMonthViewed}
            onShift={actions.handleMonthShift}
          />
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
          <CalendarGrid
            {...buildRangeDayRules(dates, state.today)}
            viewedMonth={state.viewedMonth}
            monthLimits={monthLimits}
            onDayClick={actions.handleDayClick}
            onMonthShift={actions.handleMonthShift}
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

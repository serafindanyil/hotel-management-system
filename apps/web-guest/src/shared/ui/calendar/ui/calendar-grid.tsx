'use client';

import type { CalendarGridProps } from '../types/calendar';

import { DayPicker } from 'react-day-picker';

import { WEEK_STARTS_ON_MONDAY } from '../config/calendar-config';
import {
  countMonthsToDate,
  localDateToIso,
  localDateToViewedMonth,
  viewedMonthToDate,
} from '../lib/calendar-date';
import { formatDayLabel } from '../lib/format-day-label';
import { formatMonthTitle } from '../lib/format-month-title';
import { formatWeekdayName } from '../lib/format-weekday-name';
import { resolveGridLimits } from '../lib/resolve-grid-limits';
import { CalendarDayButton } from './calendar-day-button';
import { CalendarWeek } from './calendar-week';

const CLASS_NAMES = {
  month_caption: 'sr-only',
  month_grid: 'block w-full [&_thead]:block',
  weekdays: 'grid w-full grid-cols-calendar-week justify-between',
  weekday: 'flex h-6 items-center justify-center text-label-sm text-neutral-300',
  weeks: 'mt-sm block',
  week: 'grid w-full grid-cols-calendar-week justify-between',
  day: 'p-0',
};

const COMPONENTS = { DayButton: CalendarDayButton, Week: CalendarWeek };

const FORMATTERS = { formatWeekdayName };

const LABELS = {
  labelDayButton: (date: Date): string => formatDayLabel(localDateToIso(date)),
  labelGrid: (date: Date): string => formatMonthTitle(localDateToViewedMonth(date)),
};

export const CalendarGrid = ({
  viewedMonth,
  monthLimits,
  isDisabled,
  isSelected,
  isInRange,
  onDayClick,
  onMonthShift,
}: CalendarGridProps) => {
  const { firstNavigableMonth, lastNavigableMonth, firstOfferedDay, dayAfterLastOffered } =
    resolveGridLimits(monthLimits);
  const isBlocked = (date: Date): boolean => isDisabled(localDateToIso(date));

  return (
    <DayPicker
      month={viewedMonthToDate(viewedMonth)}
      startMonth={firstNavigableMonth}
      endMonth={lastNavigableMonth}
      hideNavigation
      weekStartsOn={WEEK_STARTS_ON_MONDAY}
      showOutsideDays
      fixedWeeks
      disabled={(date) => date < firstOfferedDay || date >= dayAfterLastOffered || isBlocked(date)}
      modifiers={{
        selected: (date) => isSelected(localDateToIso(date)),
        range: (date) => isInRange?.(localDateToIso(date)) ?? false,
        blocked: isBlocked,
      }}
      classNames={CLASS_NAMES}
      components={COMPONENTS}
      formatters={FORMATTERS}
      labels={LABELS}
      onDayClick={(date) => onDayClick(localDateToIso(date))}
      onMonthChange={(date) => onMonthShift(countMonthsToDate(viewedMonth, date))}
    />
  );
};

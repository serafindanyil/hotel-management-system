import type { CalendarMonthArrowsProps } from '../types/calendar';

import { Icon } from '@/shared/ui/icon';

import { CALENDAR_COPY as COPY } from '../config/calendar-copy';

const ARROW_CLASS =
  'inline-flex size-8 items-center justify-center rounded-sm text-neutral-400 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-300 focus-visible:outline-offset-2 enabled:hover:bg-secondary-100 disabled:text-neutral-200';

export const CalendarMonthArrows = ({
  isPreviousDisabled,
  isNextDisabled,
  onShift,
}: CalendarMonthArrowsProps) => (
  <div className="flex items-center gap-xs">
    <button
      type="button"
      aria-label={COPY.previousMonth}
      disabled={isPreviousDisabled}
      onClick={() => onShift(-1)}
      className={ARROW_CLASS}
    >
      <Icon name="arrowUp" className="size-icon-md" />
    </button>
    <button
      type="button"
      aria-label={COPY.nextMonth}
      disabled={isNextDisabled}
      onClick={() => onShift(1)}
      className={ARROW_CLASS}
    >
      <Icon name="arrowDown" className="size-icon-md" />
    </button>
  </div>
);

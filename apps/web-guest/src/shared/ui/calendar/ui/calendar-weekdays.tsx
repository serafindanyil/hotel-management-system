import { CALENDAR_COPY as COPY } from '../config/calendar-copy';

const WEEKDAY_CLASS = 'flex h-6 items-center justify-center text-label-sm text-neutral-300';
const WEEKDAYS_CLASS = 'grid w-full grid-cols-calendar-week justify-between text-center';

export const CalendarWeekdays = () => (
  <div aria-hidden className={WEEKDAYS_CLASS}>
    {COPY.weekdays.map(({ key, letter }) => (
      <span key={key} className={WEEKDAY_CLASS}>
        {letter}
      </span>
    ))}
  </div>
);

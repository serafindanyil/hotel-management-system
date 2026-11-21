import type { DayButtonProps, Modifiers } from 'react-day-picker';
import type { DayStateKey } from '../types/calendar';

import { DayButton } from 'react-day-picker';

import { cn } from '@/shared/lib';

const DAY_BASE_CLASS =
  'flex size-8 items-center justify-center rounded-none text-body-sm tabular-nums transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-300 focus-visible:-outline-offset-2';

const DAY_STATE_CLASSES = {
  selected: 'bg-primary-300 font-medium text-surface-100',
  range: 'bg-secondary-100 text-neutral-400 enabled:hover:bg-secondary-200',
  blocked: 'bg-surface-100 text-neutral-200',
  outside: 'bg-surface-100 text-neutral-300 enabled:hover:bg-secondary-100',
  current: 'bg-surface-100 text-neutral-400 enabled:hover:bg-secondary-100',
} as const satisfies Record<DayStateKey, string>;

// `blocked` marks the days the rules disable and greys their text; `disabled` also covers days outside the offered months, which keep their normal colour.
const resolveDayStateClass = ({ selected, blocked, range, outside }: Modifiers): string => {
  if (selected) return DAY_STATE_CLASSES.selected;
  if (blocked) return DAY_STATE_CLASSES.blocked;
  if (range) return DAY_STATE_CLASSES.range;
  return outside ? DAY_STATE_CLASSES.outside : DAY_STATE_CLASSES.current;
};

export const CalendarDayButton = ({ modifiers, ...props }: DayButtonProps) => (
  <DayButton
    {...props}
    modifiers={modifiers}
    className={cn(DAY_BASE_CLASS, resolveDayStateClass(modifiers))}
  />
);

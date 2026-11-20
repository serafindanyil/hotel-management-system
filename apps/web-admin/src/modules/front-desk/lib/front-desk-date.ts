import { ROUTES } from '@/shared/config';

import { DATE_INPUT_PATTERN, FRONT_DESK_DATE_PARAM } from '../config/front-desk-rules';

const isRealCalendarDate = (value: string): boolean => {
  const [year, month, day] = value.split('-').map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
};

export const isDateInput = (value: string): boolean =>
  DATE_INPUT_PATTERN.test(value) && isRealCalendarDate(value);

export const parseDateParam = (value: string | null): string | undefined =>
  value !== null && isDateInput(value) ? value : undefined;

export const buildFrontDeskRoute = (date: string): string =>
  `${ROUTES.frontDesk}?${FRONT_DESK_DATE_PARAM}=${date}`;

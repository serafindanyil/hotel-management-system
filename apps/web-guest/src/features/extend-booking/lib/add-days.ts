import { DAY_MS } from '@/shared/config';
import { toIsoDate } from '@/shared/lib';

export const addDays = (isoDate: string, days: number): string =>
  toIsoDate(new Date(Date.parse(`${isoDate}T00:00:00Z`) + days * DAY_MS));

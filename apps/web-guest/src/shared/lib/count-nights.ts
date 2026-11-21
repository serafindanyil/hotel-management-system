import { DAY_MS } from '@/shared/config';

const parseIsoDate = (isoDate: string): number => Date.parse(`${isoDate}T00:00:00Z`);

export const countNights = (checkIn: string, checkOut: string): number =>
  Math.round((parseIsoDate(checkOut) - parseIsoDate(checkIn)) / DAY_MS);

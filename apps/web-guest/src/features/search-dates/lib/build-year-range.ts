import { YEAR_OFFSETS } from '../config/date-range-picker-config';

export const buildYearRange = (startYear: number): number[] =>
  YEAR_OFFSETS.map((offset) => startYear + offset);

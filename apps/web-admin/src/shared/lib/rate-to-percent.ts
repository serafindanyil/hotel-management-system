import type { RatePoint } from '@/shared/types';

export const PERCENT_FACTOR = 100;

export const rateToPercent = (rate: number): number => Number((rate * PERCENT_FACTOR).toFixed(1));

export const toRatePoints = (days: RatePoint[]): RatePoint[] =>
  days.map((day) => ({ date: day.date, rate: rateToPercent(day.rate) }));

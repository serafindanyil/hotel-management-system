import { PERCENT_FACTOR } from '../config/report-rules';

export const rateToPercent = (rate: number): number => Number((rate * PERCENT_FACTOR).toFixed(1));

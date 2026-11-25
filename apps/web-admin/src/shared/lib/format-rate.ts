import { rateToPercent } from './rate-to-percent';

export const formatRate = (rate: number): string => `${rateToPercent(rate).toFixed(1)} %`;

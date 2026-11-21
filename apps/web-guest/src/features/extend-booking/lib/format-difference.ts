import { formatMoney } from '@/shared/lib';

export const formatDifference = (differenceMinor: number): string =>
  differenceMinor > 0 ? `+${formatMoney(differenceMinor)}` : formatMoney(differenceMinor);

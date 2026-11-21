import { formatMoney, toMinor } from './format-money';

export const formatBonusRate = (bonusRateUah: number): string => formatMoney(toMinor(bonusRateUah));

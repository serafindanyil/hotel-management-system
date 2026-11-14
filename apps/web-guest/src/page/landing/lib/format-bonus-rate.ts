import { formatMoney } from '@/shared/lib';

import { LANDING_PAGE_COPY as COPY } from '../config/landing-page-copy';

const KOPIYKAS_PER_UAH = 100;

export const formatBonusRate = (bonusRateUah: number): string =>
  `${COPY.bonusRatePrefix} ${formatMoney(bonusRateUah * KOPIYKAS_PER_UAH)} ${COPY.bonusRateSuffix}`;

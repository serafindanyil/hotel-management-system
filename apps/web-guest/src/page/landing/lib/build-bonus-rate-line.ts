import { formatBonusRate } from '@/shared/lib';

import { LANDING_PAGE_COPY as COPY } from '../config/landing-page-copy';

export const buildBonusRateLine = (bonusRateUah: number): string =>
  `${COPY.bonusRatePrefix} ${formatBonusRate(bonusRateUah)} ${COPY.bonusRateSuffix}`;

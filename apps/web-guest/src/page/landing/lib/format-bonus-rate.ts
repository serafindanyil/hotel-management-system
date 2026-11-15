import { formatMoney, toMinor } from '@/shared/lib';

import { LANDING_PAGE_COPY as COPY } from '../config/landing-page-copy';

export const formatBonusRate = (bonusRateUah: number): string =>
  `${COPY.bonusRatePrefix} ${formatMoney(toMinor(bonusRateUah))} ${COPY.bonusRateSuffix}`;

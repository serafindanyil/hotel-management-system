import type { HowPointsWorkProps } from '../types/my-bonus-page-types';

import { formatBonusRate } from '@/shared/lib';
import { Icon, Skeleton } from '@/shared/ui';

import { MY_BONUS_PAGE_COPY as COPY, RATE_RULE_ICON } from '../config/my-bonus-page-copy';

const buildRuleText = (bonusRateUah: number | undefined): string =>
  bonusRateUah === undefined
    ? COPY.ruleFallback
    : `${COPY.rulePrefix} ${formatBonusRate(bonusRateUah)} ${COPY.ruleSuffix}`;

export const RateRule = ({ rule }: HowPointsWorkProps) => {
  if (rule.isPending) {
    return (
      <li role="status" className="flex items-start gap-sm">
        <Skeleton className="size-5 shrink-0" />
        <Skeleton className="h-6 w-full max-w-80" />
        <span className="sr-only">{COPY.ruleLoading}</span>
      </li>
    );
  }

  return (
    <li className="flex items-start gap-sm">
      <Icon name={RATE_RULE_ICON} className="mt-0.5 size-5 shrink-0 text-primary-300" />
      <span>{buildRuleText(rule.bonusRateUah)}</span>
    </li>
  );
};

import type { BonusState } from '@/entities/bonus';

export type BonusRuleState = {
  bonusRateUah: number | undefined;
  isPending: boolean;
};

export type HowPointsWorkProps = { rule: BonusRuleState };

export type BonusErrorProps = { onRetry: () => void };

export type BonusSectionProps = { state: BonusState };

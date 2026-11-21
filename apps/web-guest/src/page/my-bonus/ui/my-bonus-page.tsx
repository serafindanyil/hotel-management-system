'use client';

import { AccountTabs } from '@/widgets/account-tabs';

import { useBonus } from '@/entities/bonus';

import { MY_BONUS_PAGE_COPY } from '../config/my-bonus-page-copy';
import { useBonusRule } from '../model/use-bonus-rule';
import { BonusError } from './bonus-error';
import { BonusHistorySection } from './bonus-history-section';
import { BonusTile } from './bonus-tile';
import { HowPointsWork } from './how-points-work';

export const MyBonusPage = () => {
  const { state, actions } = useBonus();
  const rule = useBonusRule();
  return (
    <main className="flex-1 bg-surface-200 pb-section">
      <div className="mx-auto flex max-w-container flex-col gap-lg px-margin-sm pt-md lg:gap-xl lg:px-margin lg:pt-lg">
        <AccountTabs />
        <h1 className="text-headline-md font-medium text-neutral-400 lg:text-headline-lg lg:font-medium">
          {MY_BONUS_PAGE_COPY.title}
        </h1>
        <div className="grid items-stretch gap-gutter lg:grid-cols-12">
          <div className="lg:col-span-5">
            {state.isError ? <BonusError onRetry={actions.retry} /> : <BonusTile state={state} />}
          </div>
          <div className="lg:col-span-7">
            <HowPointsWork rule={rule} />
          </div>
        </div>
        {state.isError ? null : <BonusHistorySection state={state} />}
      </div>
    </main>
  );
};

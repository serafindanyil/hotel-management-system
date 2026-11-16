'use client';

import { AccountTabs } from '@/widgets/account-tabs';

import { PointsBalance, PointsHistory, useBonus } from '@/entities/bonus';

import { MY_BONUS_PAGE_COPY } from '../config/my-bonus-page-copy';
import { HowPointsWork } from './how-points-work';

export const MyBonusPage = () => {
  const { state } = useBonus();
  return (
    <main className="flex-1 bg-surface-200 pb-section">
      <div className="mx-auto flex max-w-container flex-col gap-lg px-margin-sm pt-md lg:gap-xl lg:px-margin lg:pt-lg">
        <AccountTabs />
        <h1 className="text-headline-md font-medium text-neutral-400 lg:text-headline-lg lg:font-medium">
          {MY_BONUS_PAGE_COPY.title}
        </h1>
        <div className="grid items-stretch gap-gutter lg:grid-cols-12">
          <PointsBalance points={state.balancePoints} className="lg:col-span-5" />
          <div className="lg:col-span-7">
            <HowPointsWork />
          </div>
        </div>
        <PointsHistory entries={state.history} />
      </div>
    </main>
  );
};

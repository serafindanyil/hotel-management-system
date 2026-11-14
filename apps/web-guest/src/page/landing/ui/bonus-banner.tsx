'use client';

import { Skeleton } from '@/shared/ui';

import { LANDING_PAGE_COPY as COPY } from '../config/landing-page-copy';
import { formatBonusRate } from '../lib/format-bonus-rate';
import { useBonusBanner } from '../model/use-bonus-banner';
import { BonusAction } from './bonus-action';
import { LandingIcon } from './landing-icon';

export const BonusBanner = () => {
  const { state } = useBonusBanner();
  const isRatePending = state.bonusRateUah === undefined && !state.isRateFailed;

  return (
    <section className="bg-surface-100 py-2xl">
      <div className="mx-auto grid max-w-container items-center gap-md px-margin-sm lg:grid-cols-2 lg:gap-gutter lg:px-margin">
        <div
          aria-hidden
          className="flex aspect-square items-center justify-center bg-linear-to-br from-secondary-200 to-secondary-300 text-secondary-500"
        >
          <LandingIcon name="star" className="size-20" />
        </div>
        <div className="flex flex-col items-stretch gap-lg lg:items-start lg:pl-lg">
          <div className="flex flex-col gap-sm">
            <h2 className="text-headline-md-sm text-neutral-400 lg:text-headline-md">
              {COPY.bonusTitle}
            </h2>
            {isRatePending ? (
              <div role="status">
                <Skeleton className="h-5 w-80 max-w-full" />
                <span className="sr-only">{COPY.bonusLoading}</span>
              </div>
            ) : (
              <p className="max-w-prose text-body-lg text-neutral-300 lg:text-title-md">
                {state.bonusRateUah === undefined
                  ? COPY.bonusFallback
                  : formatBonusRate(state.bonusRateUah)}
              </p>
            )}
          </div>
          <BonusAction status={state.sessionStatus} />
        </div>
      </div>
    </section>
  );
};

'use client';

import Image from 'next/image';

import { Skeleton } from '@/shared/ui';

import { LANDING_PAGE_COPY as COPY, REWARDS_PHOTO } from '../config/landing-page-copy';
import { buildBonusRateLine } from '../lib/build-bonus-rate-line';
import { useBonusBanner } from '../model/use-bonus-banner';
import { BonusAction } from './bonus-action';

export const BonusBanner = () => {
  const { state } = useBonusBanner();
  const isRatePending = state.bonusRateUah === undefined && !state.isRateFailed;

  return (
    <section className="bg-surface-100 py-2xl">
      <div className="mx-auto grid max-w-container items-center gap-md px-margin-sm lg:grid-cols-12 lg:gap-gutter lg:px-margin">
        <div aria-hidden className="relative aspect-square overflow-hidden lg:col-span-6">
          <Image
            src={REWARDS_PHOTO}
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col items-stretch gap-lg lg:col-span-6 lg:items-start lg:pl-lg">
          <div className="flex flex-col gap-sm">
            <h2 className="text-headline-md-sm font-semibold text-neutral-400 lg:text-headline-md lg:font-semibold">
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
                  : buildBonusRateLine(state.bonusRateUah)}
              </p>
            )}
          </div>
          <BonusAction status={state.sessionStatus} />
        </div>
      </div>
    </section>
  );
};

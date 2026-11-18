'use client';

import Image from 'next/image';

import type { RoomCatalogProps } from '../types/room-catalog-view';

import { useSearchParams } from 'next/navigation';

import { ActiveFilterChips, FilterPanel, FilterSheet } from '@/features/filter-rooms';
import { DateSearchForm, parseSearchDates } from '@/features/search-dates';

import { CATALOG_BANNER_PHOTO, ROOM_CATALOG_COPY } from '../config/room-catalog-copy';
import { formatRoomCount } from '../lib/format-room-count';
import { useRoomCatalog } from '../model/use-room-catalog';
import { RoomResults } from './room-results';

export const RoomCatalog = ({ title }: RoomCatalogProps) => {
  const { state, actions } = useRoomCatalog();
  const searchParams = useSearchParams();
  const count = state.view === 'ready' ? formatRoomCount(state.rooms.length) : '';

  return (
    <>
      <section className="relative border-b border-neutral-400 bg-dark-100 py-2xl lg:py-xl">
        <div aria-hidden className="absolute inset-0 overflow-hidden">
          <Image src={CATALOG_BANNER_PHOTO} alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-overlay" />
        </div>
        <div className="relative mx-auto flex max-w-container flex-col gap-lg px-margin-sm lg:px-margin">
          <div className="flex items-baseline justify-between gap-lg">
            <h1 className="text-headline-md font-semibold text-surface-100 lg:text-headline-lg lg:font-semibold">{title}</h1>
            <p
              aria-live="polite"
              className="hidden text-body-lg font-medium text-secondary-100 tabular-nums lg:block"
            >
              {count}
            </p>
          </div>
          <DateSearchForm
            submitLabel={ROOM_CATALOG_COPY.search}
            initialDates={parseSearchDates(searchParams)}
            currentQuery={searchParams.toString()}
          />
        </div>
      </section>
      <section className="flex-1 py-2xl">
        <div className="mx-auto grid max-w-container items-start gap-lg px-margin-sm lg:grid-cols-12 lg:gap-gutter lg:px-margin">
          <div className="hidden lg:col-span-3 lg:block">
            <FilterPanel />
          </div>
          <div className="flex min-w-0 flex-col gap-lg lg:col-span-9">
            <div className="flex items-center justify-between gap-md lg:hidden">
              <FilterSheet resultCount={state.view === 'ready' ? state.rooms.length : undefined} />
              <p aria-live="polite" className="text-body-lg font-medium text-neutral-400 tabular-nums">
                {count}
              </p>
            </div>
            <ActiveFilterChips />
            <RoomResults
              view={state.view}
              rooms={state.rooms}
              message={state.message}
              isBusy={state.isBusy}
              onRetry={actions.retry}
              onClearFilters={actions.clearFilters}
            />
          </div>
        </div>
      </section>
    </>
  );
};

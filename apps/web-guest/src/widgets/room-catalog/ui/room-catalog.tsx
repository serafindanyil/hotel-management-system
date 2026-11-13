'use client';

import type { RoomCatalogProps } from '../types/room-catalog-view';

import { ActiveFilterChips, FilterPanel, FilterSheet } from '@/features/filter-rooms';

import { formatRoomCount } from '../lib/format-room-count';
import { useRoomCatalog } from '../model/use-room-catalog';
import { RoomResults } from './room-results';

export const RoomCatalog = ({ title }: RoomCatalogProps) => {
  const { state, actions } = useRoomCatalog();
  const count = state.view === 'ready' ? formatRoomCount(state.rooms.length) : '';

  return (
    <>
      <section className="border-b border-neutral-400 bg-dark-100 py-2xl lg:py-xl">
        <div className="mx-auto flex max-w-container items-baseline justify-between gap-lg px-margin-sm lg:px-margin">
          <h1 className="text-headline-md text-surface-100 lg:text-headline-lg">{title}</h1>
          <p
            aria-live="polite"
            className="hidden text-body-lg font-medium text-secondary-100 tabular-nums lg:block"
          >
            {count}
          </p>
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
              onRetry={actions.retry}
              onClearFilters={actions.clearFilters}
            />
          </div>
        </div>
      </section>
    </>
  );
};

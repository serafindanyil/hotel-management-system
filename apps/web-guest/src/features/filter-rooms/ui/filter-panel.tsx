'use client';

import { FILTER_ROOMS_COPY } from '../config/filter-rooms-copy';
import { useRoomFilters } from '../model/use-room-filters';
import { FilterGroups } from './filter-groups';

export const FilterPanel = () => {
  const { actions } = useRoomFilters();

  return (
    <aside
      aria-label={FILTER_ROOMS_COPY.panelTitle}
      className="flex flex-col gap-lg border border-neutral-100 bg-surface-100 p-lg"
    >
      <div className="flex items-center justify-between gap-sm border-b border-neutral-100 pb-sm">
        <h2 className="text-title-md font-medium text-neutral-400">{FILTER_ROOMS_COPY.panelTitle}</h2>
        <button
          type="button"
          onClick={actions.clear}
          className="text-body-sm text-primary-400 underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300 lg:hover:underline"
        >
          {FILTER_ROOMS_COPY.clear}
        </button>
      </div>
      <FilterGroups layout="panel" />
    </aside>
  );
};

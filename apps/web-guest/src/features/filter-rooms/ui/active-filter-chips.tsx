'use client';

import { Icon } from '@/shared/ui';

import { FILTER_ROOMS_COPY } from '../config/filter-rooms-copy';
import { useRoomFilters } from '../model/use-room-filters';

const CHIP_CLASS =
  'inline-flex min-h-touch-target items-center gap-xs rounded-sm border border-neutral-100 bg-surface-100 px-sm text-label-sm text-neutral-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300 lg:min-h-8 lg:hover:border-neutral-200';

export const ActiveFilterChips = () => {
  const { state, actions } = useRoomFilters();
  if (state.chips.length === 0) return null;

  return (
    <ul aria-label={FILTER_ROOMS_COPY.chipsLabel} className="flex flex-wrap gap-sm">
      {state.chips.map((chip) => (
        <li key={chip.key}>
          <button
            type="button"
            aria-label={`${FILTER_ROOMS_COPY.removeChip}: ${chip.label}`}
            onClick={() => actions.removeChip(chip)}
            className={CHIP_CLASS}
          >
            {chip.label}
            <Icon name="close" className="size-3.5 text-neutral-300" />
          </button>
        </li>
      ))}
    </ul>
  );
};

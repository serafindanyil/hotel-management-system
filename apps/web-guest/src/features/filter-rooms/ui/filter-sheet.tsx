'use client';

import type { FilterSheetProps } from '../types/filter-props';

import { Button, Dialog, Icon } from '@/shared/ui';

import { FILTER_ROOMS_COPY } from '../config/filter-rooms-copy';
import { formatShowRooms } from '../lib/format-show-rooms';
import { useFilterSheet } from '../model/use-filter-sheet';
import { useRoomFilters } from '../model/use-room-filters';
import { FilterGroups } from './filter-groups';

export const FilterSheet = ({ resultCount }: FilterSheetProps) => {
  const { state, actions } = useRoomFilters();
  const sheet = useFilterSheet();
  const activeCount = state.chips.length;
  const buttonLabel =
    activeCount > 0
      ? `${FILTER_ROOMS_COPY.panelTitle} (${activeCount})`
      : FILTER_ROOMS_COPY.panelTitle;

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={sheet.actions.open}
        className="inline-flex h-touch-target items-center justify-center gap-sm rounded-sm border border-neutral-200 bg-surface-100 px-md text-label-md text-neutral-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300 lg:hidden"
      >
        <Icon name="tune" className="size-[1.125rem] text-primary-300" />
        {buttonLabel}
      </button>
      <Dialog
        variant="sheet"
        isOpen={sheet.state.isOpen}
        title={FILTER_ROOMS_COPY.panelTitle}
        onClose={sheet.actions.close}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-neutral-100 px-margin-sm">
          <p className="inline-flex items-center gap-sm text-title-md font-medium text-neutral-400">
            <Icon name="tune" className="size-5 text-primary-300" />
            {FILTER_ROOMS_COPY.panelTitle}
          </p>
          <div className="flex items-center gap-md">
            <button
              type="button"
              onClick={actions.clear}
              className="min-h-touch-target text-body-md text-primary-400 underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300"
            >
              {FILTER_ROOMS_COPY.clearAll}
            </button>
            <button
              type="button"
              aria-label={FILTER_ROOMS_COPY.closeSheet}
              onClick={sheet.actions.close}
              className="inline-flex size-touch-target items-center justify-center rounded-sm text-neutral-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300"
            >
              <Icon name="close" className="size-6" />
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-margin-sm py-lg">
          <FilterGroups layout="sheet" />
        </div>
        <div className="shrink-0 border-t border-neutral-100 px-margin-sm py-md">
          <Button isFullWidth onClick={sheet.actions.close}>
            {formatShowRooms(resultCount)}
          </Button>
        </div>
      </Dialog>
    </>
  );
};

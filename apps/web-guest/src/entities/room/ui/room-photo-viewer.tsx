import Image from 'next/image';

import type { RoomPhotoViewerProps } from '../types/room-gallery-props';

import { useEffect, useRef } from 'react';

import { cn } from '@/shared/lib';
import { Dialog, Icon } from '@/shared/ui';

import { ROOM_GALLERY_COPY } from '../config/room-gallery-copy';
import { formatPhotoAlt } from '../lib/format-room-gallery';

const CONTROL_CLASS =
  'flex size-touch-target shrink-0 items-center justify-center rounded-full border border-surface-100 text-surface-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-100 lg:hover:bg-surface-100/15';

export const RoomPhotoViewer = ({ title, photo, gallery }: RoomPhotoViewerProps) => {
  const { state, actions } = gallery;
  const closeRef = useRef<HTMLButtonElement>(null);
  const hasSeveral = state.count > 1;

  useEffect(() => {
    if (state.isViewerOpen) closeRef.current?.focus();
  }, [state.isViewerOpen]);

  return (
    <Dialog
      variant="fullscreen"
      isOpen={state.isViewerOpen}
      title={ROOM_GALLERY_COPY.viewerTitle}
      onClose={actions.closeViewer}
    >
      <div
        className="flex size-full select-none flex-col justify-between p-margin-sm lg:p-xl"
        onKeyDown={actions.handleKeyDown}
        {...actions.swipeHandlers}
      >
        <div className="flex items-center justify-between gap-md">
          <p className="min-w-0 truncate text-label-md text-secondary-100">{title}</p>
          <button
            ref={closeRef}
            type="button"
            aria-label={ROOM_GALLERY_COPY.close}
            onClick={actions.closeViewer}
            className={CONTROL_CLASS}
          >
            <Icon name="close" className="size-6" />
          </button>
        </div>
        <div className="my-md flex min-h-0 flex-1 gap-sm lg:gap-md">
          {hasSeveral && (
            <button
              type="button"
              aria-label={ROOM_GALLERY_COPY.previous}
              onClick={actions.showPrevious}
              className={cn(CONTROL_CLASS, 'self-center')}
            >
              <Icon name="chevronLeft" className="size-6" />
            </button>
          )}
          <div className="relative min-w-0 flex-1">
            {state.isViewerOpen && (
              <Image
                src={photo.url}
                alt={formatPhotoAlt(title, state.index, state.count)}
                fill
                sizes="100vw"
                draggable={false}
                className="object-contain"
              />
            )}
          </div>
          {hasSeveral && (
            <button
              type="button"
              aria-label={ROOM_GALLERY_COPY.next}
              onClick={actions.showNext}
              className={cn(CONTROL_CLASS, 'self-center')}
            >
              <Icon name="chevronRight" className="size-6" />
            </button>
          )}
        </div>
        <p aria-live="polite" className="text-center text-label-md text-secondary-100 tabular-nums">
          {state.counter}
        </p>
      </div>
    </Dialog>
  );
};

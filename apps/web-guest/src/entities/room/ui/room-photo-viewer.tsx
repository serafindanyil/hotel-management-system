import Image from 'next/image';

import type { RoomPhotoViewerProps } from '../types/room-gallery-props';

import { cn } from '@/shared/lib';
import { Dialog, Icon } from '@/shared/ui';

import { ROOM_GALLERY_COPY } from '../config/room-gallery-copy';
import { formatPhotoAlt } from '../lib/format-room-gallery';

const CONTROL_CLASS =
  'flex size-touch-target items-center justify-center rounded-full border border-surface-100 text-surface-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-100 lg:hover:bg-surface-100/15';
const ARROW_CLASS = 'absolute top-1/2 -translate-y-1/2 bg-neutral-500/60 lg:bg-transparent';

export const RoomPhotoViewer = ({ title, photo, gallery }: RoomPhotoViewerProps) => {
  const { state, actions } = gallery;
  const hasSeveral = state.count > 1;

  return (
    <Dialog
      variant="fullscreen"
      isOpen={state.isViewerOpen}
      title={ROOM_GALLERY_COPY.viewerTitle}
      onClose={actions.closeViewer}
    >
      <div
        className="flex size-full flex-col justify-between p-margin-sm lg:p-xl"
        onKeyDown={actions.handleKeyDown}
        {...actions.swipeHandlers}
      >
        <div className="flex items-center justify-between">
          <p aria-live="polite" className="text-label-md text-secondary-100 tabular-nums">
            {state.counter}
          </p>
          <button
            type="button"
            autoFocus
            aria-label={ROOM_GALLERY_COPY.close}
            onClick={actions.closeViewer}
            className={CONTROL_CLASS}
          >
            <Icon name="close" className="size-6" />
          </button>
        </div>
        <div className="relative my-md min-h-0 flex-1 lg:px-16">
          <div className="relative size-full">
            {state.isViewerOpen && (
              <Image
                src={photo.url}
                alt={formatPhotoAlt(title, state.index, state.count)}
                fill
                sizes="100vw"
                className="object-contain"
              />
            )}
          </div>
          {hasSeveral && (
            <>
              <button
                type="button"
                aria-label={ROOM_GALLERY_COPY.previous}
                onClick={actions.showPrevious}
                className={cn(CONTROL_CLASS, ARROW_CLASS, 'left-0')}
              >
                <Icon name="chevronLeft" className="size-6" />
              </button>
              <button
                type="button"
                aria-label={ROOM_GALLERY_COPY.next}
                onClick={actions.showNext}
                className={cn(CONTROL_CLASS, ARROW_CLASS, 'right-0')}
              >
                <Icon name="chevronRight" className="size-6" />
              </button>
            </>
          )}
        </div>
        <p className="text-center text-body-sm text-secondary-100">{title}</p>
      </div>
    </Dialog>
  );
};

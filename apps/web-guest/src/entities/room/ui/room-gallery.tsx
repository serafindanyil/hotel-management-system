'use client';

import type { RoomGalleryProps } from '../types/room-gallery-props';

import { Icon, RoomPhoto } from '@/shared/ui';

import { MAIN_PHOTO_SIZES, ROOM_GALLERY_COPY } from '../config/room-gallery-copy';
import { formatPhotoAlt } from '../lib/format-room-gallery';
import { useRoomGallery } from '../model/use-room-gallery';
import { RoomPhotoViewer } from './room-photo-viewer';

export const RoomGallery = ({ photos, title }: RoomGalleryProps) => {
  const gallery = useRoomGallery({ count: photos.length });
  const { index, count, counter } = gallery.state;
  const photo = photos.at(index);

  if (!photo) return <RoomPhoto alt={title} ratio="gallery" />;

  return (
    <div>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`${ROOM_GALLERY_COPY.openViewer}, ${counter}`}
        onClick={gallery.actions.openViewer}
        {...gallery.actions.swipeHandlers}
        className="relative block w-full select-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300"
      >
        <RoomPhoto
          src={photo.url}
          alt={formatPhotoAlt(title, index, count)}
          ratio="gallery"
          sizes={MAIN_PHOTO_SIZES}
          isPriority
        />
        <span className="absolute right-sm bottom-sm inline-flex items-center gap-xs rounded-sm bg-neutral-500/80 px-2.5 py-1 text-label-sm text-secondary-100 tabular-nums lg:right-md lg:bottom-md lg:px-3 lg:py-1.5">
          <Icon name="photos" className="hidden size-4 lg:block" />
          {counter}
        </span>
      </button>
      <RoomPhotoViewer title={title} photo={photo} gallery={gallery} />
    </div>
  );
};

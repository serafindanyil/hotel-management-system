import { ROOM_GALLERY_COPY } from '../config/room-gallery-copy';

export const formatPhotoCounter = (index: number, count: number): string =>
  `${index + 1} / ${count}`;

export const formatPhotoAlt = (title: string, index: number, count: number): string =>
  `${title}, ${ROOM_GALLERY_COPY.photoWord} ${index + 1} ${ROOM_GALLERY_COPY.of} ${count}`;

export const stepPhotoIndex = (index: number, step: number, count: number): number =>
  (index + step + count) % count;

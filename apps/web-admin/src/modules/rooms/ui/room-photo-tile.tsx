import Image from 'next/image';

import type { RoomPhotoTileProps } from '../types/room-ui-props';

import { Button } from '@/shared/ui';

import { ROOM_PHOTO_COPY } from '../config/room-copy';

export const RoomPhotoTile = ({ photo, position, onRemove }: RoomPhotoTileProps) => (
  <li className="grid gap-2">
    <div className="relative aspect-4/3 overflow-hidden rounded-lg bg-muted">
      <Image
        src={photo.url}
        alt={ROOM_PHOTO_COPY.alt(position)}
        fill
        sizes="(min-width: 768px) 20vw, 50vw"
        className="object-cover"
      />
    </div>
    <Button type="button" variant="outline" size="sm" onClick={() => onRemove(photo)}>
      {ROOM_PHOTO_COPY.remove}
    </Button>
  </li>
);

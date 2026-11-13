import { Bed } from 'lucide-react';

import { ROOM_PHOTO_COPY } from '../config/room-photo-copy';

export const RoomPhotoPlaceholder = () => (
  <div
    role="img"
    aria-label={ROOM_PHOTO_COPY.placeholderAlt}
    className="flex size-full items-center justify-center bg-neutral-100 text-neutral-200"
  >
    <Bed aria-hidden strokeWidth={1.5} className="size-12" />
  </div>
);

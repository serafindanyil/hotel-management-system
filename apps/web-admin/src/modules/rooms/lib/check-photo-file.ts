import { MAX_PHOTO_BYTES, PHOTO_ACCEPTED_TYPES } from '../config/room-photo-rules';
import { ROOM_PHOTO_COPY } from '../config/room-copy';

const isAcceptedType = (type: string): boolean =>
  PHOTO_ACCEPTED_TYPES.some((accepted) => accepted === type);

export const checkPhotoFile = (file: File): string | undefined => {
  if (!isAcceptedType(file.type)) return ROOM_PHOTO_COPY.wrongType;
  if (file.size > MAX_PHOTO_BYTES) return ROOM_PHOTO_COPY.tooLarge;
  return undefined;
};

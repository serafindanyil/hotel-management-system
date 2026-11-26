import { ApiError } from '@/shared/api';

import { ROOM_ERROR_FALLBACK, ROOM_PHOTO_COPY } from '../config/room-copy';
import { mapRoomError } from './map-room-error';

const CONFLICT_CODE = 'CONFLICT';

export const mapPhotoSaveError = (error: unknown): string => {
  if (error instanceof ApiError && error.code === CONFLICT_CODE) return ROOM_PHOTO_COPY.staleSet;

  return mapRoomError(error).message ?? ROOM_ERROR_FALLBACK;
};

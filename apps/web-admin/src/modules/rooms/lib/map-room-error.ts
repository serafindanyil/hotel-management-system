import type { RoomFieldName, RoomFormFailure } from '../types/room-types';

import { ApiError } from '@/shared/api';
import { mapApiFieldErrors } from '@/shared/lib';

import { ROOM_ERROR_FALLBACK } from '../config/room-copy';

const CONFLICT_CODE = 'CONFLICT';

const API_FIELD_MAP = {
  number: 'number',
  category: 'category',
  nightlyPriceMinor: 'priceUah',
  capacity: 'capacity',
  beds: 'beds',
  amenities: 'amenities',
  description: 'description',
} as const satisfies Record<string, RoomFieldName>;

const mapApiError = (error: ApiError): RoomFormFailure => {
  if (error.code === CONFLICT_CODE) return { fieldErrors: { number: error.message } };
  if (error.fieldErrors?.length) return mapApiFieldErrors(error, API_FIELD_MAP);
  return { fieldErrors: {}, message: error.message };
};

export const mapRoomError = (error: unknown): RoomFormFailure => {
  if (error instanceof ApiError) return mapApiError(error);
  if (error instanceof Error) return { fieldErrors: {}, message: error.message };
  return { fieldErrors: {}, message: ROOM_ERROR_FALLBACK };
};

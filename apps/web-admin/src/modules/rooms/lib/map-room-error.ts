import type { RoomFieldName, RoomFormFailure } from '../types/room-types';

import type { ApiError } from '@/shared/api';

import { mapFormError } from '@/shared/lib';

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

const mapConflict = (error: ApiError): RoomFormFailure | undefined =>
  error.code === CONFLICT_CODE ? { fieldErrors: { number: error.message } } : undefined;

export const mapRoomError = (error: unknown): RoomFormFailure =>
  mapFormError(error, {
    fieldMap: API_FIELD_MAP,
    fallback: ROOM_ERROR_FALLBACK,
    mapApiError: mapConflict,
  });

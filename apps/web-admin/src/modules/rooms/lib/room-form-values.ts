import type { CreateRoomRequest, RoomDetailsResponse } from '@/shared/types';
import type { Amenity, RoomFormValues } from '../types/room-types';

import { formatPriceInput, parsePriceMinor } from '@/shared/lib';

import { AMENITIES } from '../config/room-labels';

export const ROOM_FORM_DEFAULTS: RoomFormValues = {
  number: '',
  category: 'STANDARD',
  priceUah: '',
  capacity: '2',
  beds: '1',
  amenities: [],
  description: '',
};

export const sortAmenities = (amenities: readonly Amenity[]): Amenity[] =>
  AMENITIES.filter((amenity) => amenities.includes(amenity));

export const buildRoomFormValues = (room: RoomDetailsResponse): RoomFormValues => ({
  number: room.number,
  category: room.category,
  priceUah: formatPriceInput(room.nightlyPrice.amountMinor),
  capacity: String(room.capacity),
  beds: String(room.beds),
  amenities: sortAmenities(room.amenities),
  description: room.description,
});

export const buildRoomRequest = (values: RoomFormValues): CreateRoomRequest => ({
  number: values.number.trim(),
  category: values.category,
  nightlyPriceMinor: parsePriceMinor(values.priceUah),
  capacity: Number(values.capacity),
  beds: Number(values.beds),
  amenities: values.amenities,
  description: values.description.trim(),
});

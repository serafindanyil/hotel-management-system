import type { FormFailure, RoomSummaryResponse } from '@/shared/types';

export type RoomCategory = RoomSummaryResponse['category'];

export type Amenity = RoomSummaryResponse['amenities'][number];

export type RoomFormValues = {
  number: string;
  category: RoomCategory;
  priceUah: string;
  capacity: string;
  beds: string;
  amenities: Amenity[];
  description: string;
};

export type RoomFieldName = keyof RoomFormValues;

export type RoomFieldErrors = Partial<Record<RoomFieldName, string>>;

export type RoomFormFailure = FormFailure<RoomFieldName>;

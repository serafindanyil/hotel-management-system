import type { FormFailure, RoomSummaryResponse, UploaderItem } from '@/shared/types';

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

export type RoomFormFailure = FormFailure<RoomFieldName>;

export type PhotoSaveFailure = {
  isOk: false;
  error: unknown;
  sentLocalIds: string[];
  lostLocalId: string | undefined;
  knownIds: string[];
};

export type PhotoSaveResult = { isOk: true } | PhotoSaveFailure;

export type PendingPhotoReload = {
  updatedAt: number;
  items: UploaderItem[];
  result: PhotoSaveResult;
};

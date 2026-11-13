import type { RoomSummaryResponse } from '@/shared/types';

export type RoomCategory = RoomSummaryResponse['category'];

export type Amenity = RoomSummaryResponse['amenities'][number];

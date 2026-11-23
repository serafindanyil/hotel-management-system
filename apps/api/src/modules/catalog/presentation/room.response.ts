import type { Amenity, RoomCategory } from '../application/room-vocabulary.js';

import { MoneyResponse } from '../../../infrastructure/http/money.response.js';

export class RoomPhotoResponse {
  id: string;

  url: string;
}

export class RoomSummaryResponse {
  id: string;

  number: string;

  category: RoomCategory;

  nightlyPrice: MoneyResponse;

  capacity: number;

  beds: number;

  // In the order of the fixed amenity list.
  amenities: Amenity[];

  firstPhoto: RoomPhotoResponse | null;

  onSale: boolean;
}

export class RoomDetailsResponse {
  id: string;

  number: string;

  category: RoomCategory;

  nightlyPrice: MoneyResponse;

  capacity: number;

  beds: number;

  amenities: Amenity[];

  onSale: boolean;

  description: string;

  // In the order the manager set; new photos come last.
  photos: RoomPhotoResponse[];
}

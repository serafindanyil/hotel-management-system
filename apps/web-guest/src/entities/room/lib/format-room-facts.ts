import type { Amenity, RoomCategory } from '../types/room-labels';

import { pluralize } from '@/shared/lib';

import { MAX_CARD_AMENITIES, ROOM_CARD_COPY } from '../config/room-card-copy';
import { ROOM_CATEGORY_LABELS } from '../config/room-labels';

type CardAmenities = { visible: Amenity[]; hiddenCount: number };

export const formatRoomTitle = (category: RoomCategory, number: string): string =>
  `${ROOM_CATEGORY_LABELS[category]} ${ROOM_CARD_COPY.roomWord} ${number}`;

export const formatGuestCapacity = (capacity: number): string =>
  `${ROOM_CARD_COPY.guestsPrefix} ${capacity} ${pluralize(capacity, ROOM_CARD_COPY.guestSingular, ROOM_CARD_COPY.guestPlural)}`;

export const formatBedCount = (beds: number): string =>
  `${beds} ${pluralize(beds, ROOM_CARD_COPY.bedSingular, ROOM_CARD_COPY.bedPlural)}`;

export const splitCardAmenities = (amenities: Amenity[]): CardAmenities => ({
  visible: amenities.slice(0, MAX_CARD_AMENITIES),
  hiddenCount: Math.max(0, amenities.length - MAX_CARD_AMENITIES),
});

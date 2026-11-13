import type { RoomCategory } from '../types/room-labels';

import { ROOM_CATEGORIES } from '../config/room-labels';

export const isRoomCategory = (value: unknown): value is RoomCategory =>
  ROOM_CATEGORIES.some((category) => category === value);

import { pluralize } from '@/shared/lib';

import { ROOM_CATALOG_COPY } from '../config/room-catalog-copy';

export const formatRoomCount = (count: number): string =>
  `${count} ${pluralize(count, ROOM_CATALOG_COPY.roomSingular, ROOM_CATALOG_COPY.roomPlural)}`;

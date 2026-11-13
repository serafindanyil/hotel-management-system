import { pluralize } from '@/shared/lib';

import { FILTER_ROOMS_COPY } from '../config/filter-rooms-copy';

export const formatShowRooms = (count: number | undefined): string =>
  count === undefined
    ? FILTER_ROOMS_COPY.showRoomsFallback
    : `${FILTER_ROOMS_COPY.showRooms} ${count} ${pluralize(count, FILTER_ROOMS_COPY.roomSingular, FILTER_ROOMS_COPY.roomPlural)}`;

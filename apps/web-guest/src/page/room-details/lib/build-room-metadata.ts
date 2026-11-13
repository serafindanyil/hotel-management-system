import type { Metadata } from 'next';

import type { RoomDetailsResponse } from '@/shared/types';

import { formatRoomTitle } from '@/entities/room';
import { HOTEL_NAME } from '@/shared/config';

import { META_DESCRIPTION_LENGTH } from '../config/room-details-page-copy';

export const buildRoomMetadata = (room: RoomDetailsResponse): Metadata => {
  const title = formatRoomTitle(room.category, room.number);
  const image = room.photos.at(0)?.url;
  return {
    title: `${title} — ${HOTEL_NAME}`,
    description: room.description.slice(0, META_DESCRIPTION_LENGTH),
    openGraph: { title, images: image ? [image] : [] },
  };
};

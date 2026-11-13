import type { Metadata } from 'next';

import {
  buildRoomMetadata,
  fetchRoom,
  ROOM_NOT_AVAILABLE_METADATA,
  RoomDetailsPage,
} from '@/page/room-details';

export const revalidate = 60;

export const generateMetadata = async ({
  params,
}: PageProps<'/rooms/[roomId]'>): Promise<Metadata> => {
  const room = await fetchRoom((await params).roomId);
  return room ? buildRoomMetadata(room) : ROOM_NOT_AVAILABLE_METADATA;
};

const RoomRoute = async ({ params }: PageProps<'/rooms/[roomId]'>) => (
  <RoomDetailsPage roomId={(await params).roomId} />
);

export default RoomRoute;

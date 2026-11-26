import type { EditRoomPageProps } from '../types/edit-room-page-props';

import { RoomEditor } from '@/modules/rooms';

import { EDIT_ROOM_PAGE_COPY } from '../config/edit-room-page-copy';
import { RoomPageFrame } from './room-page-frame';

export const EditRoomPage = ({ roomId }: EditRoomPageProps) => (
  <RoomPageFrame
    title={EDIT_ROOM_PAGE_COPY.editTitle}
    description={EDIT_ROOM_PAGE_COPY.editDescription}
  >
    <RoomEditor roomId={roomId} />
  </RoomPageFrame>
);

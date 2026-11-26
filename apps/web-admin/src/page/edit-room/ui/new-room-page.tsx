import { RoomForm } from '@/modules/rooms';

import { EDIT_ROOM_PAGE_COPY } from '../config/edit-room-page-copy';
import { RoomPageFrame } from './room-page-frame';

export const NewRoomPage = () => (
  <RoomPageFrame
    title={EDIT_ROOM_PAGE_COPY.createTitle}
    description={EDIT_ROOM_PAGE_COPY.createDescription}
  >
    <RoomForm />
  </RoomPageFrame>
);

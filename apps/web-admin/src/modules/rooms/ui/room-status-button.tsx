'use client';

import type { RoomStatusButtonProps } from '../types/room-ui-props';

import { StatusActionButton } from '@/shared/ui';

import { ROOM_STATUS_COPY } from '../config/room-copy';
import { useRoomStatusAction } from '../model/use-room-status-action';

export const RoomStatusButton = ({ roomId, roomNumber, isOnSale }: RoomStatusButtonProps) => {
  const { state, actions } = useRoomStatusAction({ roomId, roomNumber, isOnSale });

  return (
    <StatusActionButton
      isOnSale={isOnSale}
      subject={roomNumber}
      copy={ROOM_STATUS_COPY}
      state={state}
      actions={actions}
    />
  );
};

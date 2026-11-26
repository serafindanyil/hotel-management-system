'use client';

import type { RoomStatusButtonProps } from '../types/room-ui-props';

import { buildStatusConfirm } from '@/shared/lib';
import { Button, ConfirmActionDialog } from '@/shared/ui';

import { ROOM_STATUS_COPY } from '../config/room-copy';
import { useRoomStatusAction } from '../model/use-room-status-action';

export const RoomStatusButton = ({ roomId, roomNumber, isOnSale }: RoomStatusButtonProps) => {
  const { state, actions } = useRoomStatusAction({ roomId, roomNumber, isOnSale });
  const label = isOnSale ? ROOM_STATUS_COPY.withdrawLabel : ROOM_STATUS_COPY.restoreLabel;

  return (
    <>
      <Button variant="outline" size="sm" onClick={() => actions.openChange(true)}>
        {label}
      </Button>
      <ConfirmActionDialog
        {...buildStatusConfirm({
          isOnSale,
          subject: roomNumber,
          copy: ROOM_STATUS_COPY,
          state,
          actions,
        })}
      />
    </>
  );
};

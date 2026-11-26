'use client';

import type { RoomRowProps } from '../types/room-ui-props';

import { buildRoomRoute } from '@/shared/config';
import { buildStatusConfirm } from '@/shared/lib';
import { RowActionsMenu } from '@/shared/ui';

import { ROOM_STATUS_COPY, ROOMS_COPY } from '../config/room-copy';
import { useRoomStatusAction } from '../model/use-room-status-action';

export const RoomRowActions = ({ room }: RoomRowProps) => {
  const { state, actions } = useRoomStatusAction({
    roomId: room.id,
    roomNumber: room.number,
    isOnSale: room.onSale,
  });
  const statusLabel = room.onSale ? ROOM_STATUS_COPY.withdrawLabel : ROOM_STATUS_COPY.restoreLabel;

  return (
    <RowActionsMenu
      items={[
        { kind: 'link', label: ROOMS_COPY.edit, href: buildRoomRoute(room.id) },
        {
          kind: 'confirm',
          label: statusLabel,
          dialog: buildStatusConfirm({
            isOnSale: room.onSale,
            subject: room.number,
            copy: ROOM_STATUS_COPY,
            state,
            actions,
          }),
        },
      ]}
    />
  );
};

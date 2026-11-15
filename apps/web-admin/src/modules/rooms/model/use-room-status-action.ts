import type { RoomStatusButtonProps } from '../types/room-ui-props';

import { useQueryClient } from '@tanstack/react-query';

import { useStatusAction } from '@/shared/lib';
import { roomManagementRestore, roomManagementWithdraw } from '@/shared/types';

import { ROOM_ERROR_FALLBACK, ROOM_NOTICE_COPY } from '../config/room-copy';
import { mapRoomError } from '../lib/map-room-error';
import { invalidateRoomQueries } from './room-queries';

export const useRoomStatusAction = ({
  roomId,
  roomNumber,
  isOnSale,
}: Pick<RoomStatusButtonProps, 'roomId' | 'roomNumber' | 'isOnSale'>) => {
  const queryClient = useQueryClient();

  return useStatusAction({
    isOnSale,
    withdraw: () => roomManagementWithdraw({ roomId }),
    restore: () => roomManagementRestore({ roomId }),
    onChanged: () => invalidateRoomQueries(queryClient),
    describeError: (error) => mapRoomError(error).message ?? ROOM_ERROR_FALLBACK,
    messages: {
      withdrawn: ROOM_NOTICE_COPY.withdrawn(roomNumber),
      restored: ROOM_NOTICE_COPY.restored(roomNumber),
    },
  });
};

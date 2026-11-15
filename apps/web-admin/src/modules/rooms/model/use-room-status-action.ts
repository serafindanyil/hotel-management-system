import type { RoomStatusButtonProps } from '../types/room-ui-props';

import { useQueryClient } from '@tanstack/react-query';

import { useStatusAction } from '@/shared/lib';
import { roomManagementRestore, roomManagementWithdraw } from '@/shared/types';

import { ROOM_ERROR_FALLBACK } from '../config/room-copy';
import { mapRoomError } from '../lib/map-room-error';
import { invalidateRoomQueries } from './room-queries';

export const useRoomStatusAction = ({
  roomId,
  isOnSale,
}: Pick<RoomStatusButtonProps, 'roomId' | 'isOnSale'>) => {
  const queryClient = useQueryClient();

  return useStatusAction({
    isOnSale,
    withdraw: () => roomManagementWithdraw({ roomId }),
    restore: () => roomManagementRestore({ roomId }),
    onChanged: () => invalidateRoomQueries(queryClient),
    describeError: (error) => mapRoomError(error).message ?? ROOM_ERROR_FALLBACK,
  });
};

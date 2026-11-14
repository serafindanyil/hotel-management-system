import type { RoomStatusButtonProps } from '../types/room-ui-props';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

import {
  roomManagementRestoreMutationOptions,
  roomManagementWithdrawMutationOptions,
} from '@/shared/types';

import { ROOM_ERROR_FALLBACK } from '../config/room-copy';
import { mapRoomError } from '../lib/map-room-error';
import { invalidateRoomQueries } from './room-queries';

export const useRoomStatusAction = ({
  roomId,
  isOnSale,
}: Pick<RoomStatusButtonProps, 'roomId' | 'isOnSale'>) => {
  const queryClient = useQueryClient();
  const [isOpen, setIsOpen] = useState(false);
  const withdraw = useMutation(roomManagementWithdrawMutationOptions());
  const restore = useMutation(roomManagementRestoreMutationOptions());
  const mutation = isOnSale ? withdraw : restore;

  const handleOpenChange = (open: boolean): void => {
    if (mutation.isPending) return;
    mutation.reset();
    setIsOpen(open);
  };

  const handleConfirm = (): void => {
    mutation.mutate(
      { roomId },
      {
        onSuccess: async () => {
          await invalidateRoomQueries(queryClient);
          setIsOpen(false);
        },
      },
    );
  };

  return {
    state: {
      isOpen,
      isPending: mutation.isPending,
      errorMessage: mutation.error
        ? (mapRoomError(mutation.error).message ?? ROOM_ERROR_FALLBACK)
        : undefined,
    },
    actions: { openChange: handleOpenChange, confirm: handleConfirm },
  };
};

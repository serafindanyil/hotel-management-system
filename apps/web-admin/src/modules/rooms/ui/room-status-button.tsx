'use client';

import type { RoomStatusButtonProps } from '../types/room-ui-props';

import {
  Alert,
  AlertDescription,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui';

import { ROOM_STATUS_COPY, ROOMS_COPY } from '../config/room-copy';
import { useRoomStatusAction } from '../model/use-room-status-action';

export const RoomStatusButton = ({ roomId, roomNumber, isOnSale }: RoomStatusButtonProps) => {
  const { state, actions } = useRoomStatusAction({ roomId, isOnSale });
  const title = isOnSale ? ROOM_STATUS_COPY.withdrawTitle : ROOM_STATUS_COPY.restoreTitle;
  const description = isOnSale
    ? ROOM_STATUS_COPY.withdrawDescription(roomNumber)
    : ROOM_STATUS_COPY.restoreDescription(roomNumber);
  const confirmLabel = isOnSale
    ? ROOM_STATUS_COPY.withdrawConfirm
    : ROOM_STATUS_COPY.restoreConfirm;

  return (
    <>
      <Button variant="outline" size="sm" onClick={() => actions.openChange(true)}>
        {isOnSale ? ROOMS_COPY.withdraw : ROOMS_COPY.restore}
      </Button>
      <Dialog open={state.isOpen} onOpenChange={actions.openChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </DialogHeader>
          {state.errorMessage && (
            <Alert variant="destructive">
              <AlertDescription>{state.errorMessage}</AlertDescription>
            </Alert>
          )}
          <DialogFooter>
            <Button
              variant="outline"
              disabled={state.isPending}
              onClick={() => actions.openChange(false)}
            >
              {ROOM_STATUS_COPY.cancel}
            </Button>
            <Button disabled={state.isPending} onClick={actions.confirm}>
              {state.isPending ? ROOM_STATUS_COPY.working : confirmLabel}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

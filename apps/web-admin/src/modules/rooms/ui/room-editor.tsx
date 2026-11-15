'use client';

import type { RoomEditorProps } from '../types/room-ui-props';

import Link from 'next/link';

import { ROUTES } from '@/shared/config';
import { ErrorState, LoadingState } from '@/shared/ui';

import { ROOM_FORM_COPY, ROOMS_COPY } from '../config/room-copy';
import { useRoomEditor } from '../model/use-room-editor';
import { RoomForm } from './room-form';
import { RoomPhotoManager } from './room-photo-manager';
import { RoomStatusBadge } from './room-status-badge';
import { RoomStatusButton } from './room-status-button';

export const RoomEditor = ({ roomId }: RoomEditorProps) => {
  const { state, actions } = useRoomEditor(roomId);
  const { room } = state;

  if (state.status === 'pending') return <LoadingState label={ROOM_FORM_COPY.loading} />;
  if (state.isMissing) {
    return (
      <div className="grid gap-3">
        <p>{ROOM_FORM_COPY.notFound}</p>
        <Link href={ROUTES.rooms} className="text-sm underline">
          {ROOM_FORM_COPY.backToRooms}
        </Link>
      </div>
    );
  }
  if (!room) {
    return (
      <ErrorState
        message={ROOMS_COPY.errorTitle}
        retryLabel={ROOMS_COPY.retry}
        onRetry={actions.retry}
      />
    );
  }

  return (
    <div className="grid gap-6">
      <div className="flex items-center gap-3">
        <RoomStatusBadge isOnSale={room.onSale} />
        <RoomStatusButton roomId={room.id} roomNumber={room.number} isOnSale={room.onSale} />
      </div>
      <RoomForm key={room.id} room={room} />
      <RoomPhotoManager roomId={room.id} photos={room.photos} />
    </div>
  );
};

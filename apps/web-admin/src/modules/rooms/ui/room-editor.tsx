'use client';

import Link from 'next/link';

import type { RoomEditorProps } from '../types/room-ui-props';

import { ROUTES } from '@/shared/config';
import { ErrorState, LoadingState, Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui';

import { ROOM_EDITOR_COPY, ROOM_FORM_COPY, ROOMS_COPY } from '../config/room-copy';
import { useRoomEditor } from '../model/use-room-editor';
import { RoomForm } from './room-form';
import { RoomPhotosTab } from './room-photos-tab';
import { RoomSaleStatusCard } from './room-sale-status-card';

const KEPT_MOUNTED_CLASS = 'data-[state=inactive]:hidden';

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
    <Tabs defaultValue="details">
      <TabsList variant="line" aria-label={ROOM_EDITOR_COPY.tabsLabel}>
        <TabsTrigger value="details">{ROOM_EDITOR_COPY.details}</TabsTrigger>
        <TabsTrigger value="photos">{ROOM_EDITOR_COPY.photos}</TabsTrigger>
        <TabsTrigger value="sale-status">{ROOM_EDITOR_COPY.saleStatus}</TabsTrigger>
      </TabsList>
      <TabsContent value="details" forceMount className={KEPT_MOUNTED_CLASS}>
        <RoomForm key={room.id} room={room} />
      </TabsContent>
      <TabsContent value="photos" forceMount className={KEPT_MOUNTED_CLASS}>
        <RoomPhotosTab key={room.id} room={room} />
      </TabsContent>
      <TabsContent value="sale-status">
        <RoomSaleStatusCard room={room} />
      </TabsContent>
    </Tabs>
  );
};

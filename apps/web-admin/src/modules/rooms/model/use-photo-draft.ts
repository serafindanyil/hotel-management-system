import type { RoomDetailsResponse, RoomPhotoResponse, UploaderItem } from '@/shared/types';
import type { PendingPhotoReload } from '../types/room-types';

import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

import { SAVE_COPY } from '@/shared/config';
import {
  areOrderedIdsEqual,
  notifyError,
  notifyLoading,
  notifySuccess,
  toOrderedIds,
} from '@/shared/lib';

import { ROOM_NOTICE_COPY, ROOM_PHOTO_COPY } from '../config/room-copy';
import {
  buildUnsentLocals,
  isPhotoDraftDirty,
  rebuildPhotoDraft,
  toRemoteItems,
} from '../lib/photo-draft';
import { mapPhotoSaveError } from '../lib/map-photo-save-error';
import { savePhotoDraft } from '../lib/save-photo-draft';
import { adminRoomQueryOptions, invalidateRoomQueries } from './room-queries';

export const usePhotoDraft = (room: RoomDetailsResponse) => {
  const queryClient = useQueryClient();
  const roomQuery = adminRoomQueryOptions(room.id);
  const { data, dataUpdatedAt } = useQuery(roomQuery);
  const photos = (data ?? room).photos;
  const storedIds = toOrderedIds(photos);
  const [items, setItems] = useState<UploaderItem[]>(() => toRemoteItems(photos));
  const [baseIds, setBaseIds] = useState<string[]>(storedIds);
  const [seenIds, setSeenIds] = useState<string[]>(storedIds);
  const [pendingReload, setPendingReload] = useState<PendingPhotoReload | undefined>();
  const [isSaving, setIsSaving] = useState(false);

  const resetDraft = (stored: readonly RoomPhotoResponse[], unsent: readonly UploaderItem[]) => {
    setItems(rebuildPhotoDraft(stored, unsent));
    setBaseIds(toOrderedIds(stored));
  };

  if (pendingReload && dataUpdatedAt !== pendingReload.updatedAt) {
    setPendingReload(undefined);
    setSeenIds(storedIds);
    resetDraft(photos, buildUnsentLocals(pendingReload.items, pendingReload.result, photos));
  } else if (!areOrderedIdsEqual(seenIds, storedIds)) {
    setSeenIds(storedIds);
    if (!isPhotoDraftDirty(items, seenIds)) resetDraft(photos, []);
  }

  const loadStoredPhotos = async (): Promise<readonly RoomPhotoResponse[] | undefined> => {
    await invalidateRoomQueries(queryClient);
    if (queryClient.getQueryState(roomQuery.queryKey)?.status === 'error') return undefined;

    return (queryClient.getQueryData(roomQuery.queryKey) ?? room).photos;
  };

  const runSave = async (): Promise<void> => {
    const toastId = notifyLoading(SAVE_COPY.saving);
    const result = await savePhotoDraft({ roomId: room.id, items, baseIds, storedIds });
    const reloaded = await loadStoredPhotos();

    if (reloaded === undefined) {
      const updatedAt = queryClient.getQueryState(roomQuery.queryKey)?.dataUpdatedAt ?? 0;
      setPendingReload({ updatedAt, items, result });
      notifyError(
        result.isOk
          ? ROOM_PHOTO_COPY.reloadFailedSaved
          : `${mapPhotoSaveError(result.error)} ${ROOM_PHOTO_COPY.reloadFailed}`,
        toastId,
      );
      return;
    }
    resetDraft(reloaded, buildUnsentLocals(items, result, reloaded));
    if (result.isOk) notifySuccess(ROOM_NOTICE_COPY.photosSaved(room.number), toastId);
    else notifyError(mapPhotoSaveError(result.error), toastId);
  };

  const handleSave = async (): Promise<void> => {
    if (isSaving) return;
    setIsSaving(true);
    try {
      await runSave();
    } finally {
      setIsSaving(false);
    }
  };

  const isDirty = isPhotoDraftDirty(items, storedIds);
  const isAwaitingReload = pendingReload !== undefined;

  return {
    state: { items, isSaving, isSaveDisabled: isSaving || isAwaitingReload || !isDirty },
    actions: { change: setItems, save: handleSave },
  };
};

import type { RoomPhotoResponse, UploaderItem } from '@/shared/types';
import type { PhotoSaveFailure, PhotoSaveResult } from '../types/room-types';

import { areOrderedIdsEqual, toOrderedIds } from '@/shared/lib';

export const toRemoteItems = (photos: readonly RoomPhotoResponse[]): UploaderItem[] =>
  photos.map(({ id, url }) => ({ kind: 'remote', id, url }));

const hasLocalItem = (items: readonly UploaderItem[]): boolean =>
  items.some((item) => item.kind === 'local');

export const isPhotoDraftDirty = (
  items: readonly UploaderItem[],
  storedIds: readonly string[],
): boolean => hasLocalItem(items) || !areOrderedIdsEqual(toOrderedIds(items), storedIds);

export const rebuildPhotoDraft = (
  photos: readonly RoomPhotoResponse[],
  unsentLocals: readonly UploaderItem[],
): UploaderItem[] => [...toRemoteItems(photos), ...unsentLocals];

export const resolveSentLocalIds = (
  failure: PhotoSaveFailure,
  photos: readonly RoomPhotoResponse[],
): string[] => {
  const { sentLocalIds, lostLocalId, knownIds } = failure;
  if (lostLocalId === undefined) return sentLocalIds;
  const known = new Set(knownIds);

  return photos.some((photo) => !known.has(photo.id))
    ? [...sentLocalIds, lostLocalId]
    : sentLocalIds;
};

export const buildUnsentLocals = (
  items: readonly UploaderItem[],
  result: PhotoSaveResult,
  photos: readonly RoomPhotoResponse[],
): UploaderItem[] => {
  if (result.isOk) return [];
  const sentIds = resolveSentLocalIds(result, photos);

  return items.filter((item) => item.kind === 'local' && !sentIds.includes(item.id));
};

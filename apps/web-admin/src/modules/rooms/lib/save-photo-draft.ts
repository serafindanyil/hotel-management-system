import type { UploaderItem } from '@/shared/types';
import type { PhotoSaveResult } from '../types/room-types';

import { NetworkError } from '@/shared/api';
import { roomPhotosRemove, roomPhotosReorder, roomPhotosUpload } from '@/shared/types';

import { PHOTO_UPLOAD_TIMEOUT_MS } from '../config/room-photo-rules';

type SavePhotoDraftOptions = {
  roomId: string;
  items: readonly UploaderItem[];
  baseIds: readonly string[];
  storedIds: readonly string[];
};

type UploadOutcome = {
  photoIds: string[];
  sentLocalIds: string[];
  uploadedIds: string[];
  failure?: { error: unknown; pendingLocalId: string };
};

const EMPTY_UPLOAD: UploadOutcome = { photoIds: [], sentLocalIds: [], uploadedIds: [] };

const removeDroppedPhotos = async ({
  roomId,
  items,
  baseIds,
}: SavePhotoDraftOptions): Promise<void> => {
  const keptIds = new Set(items.map((item) => item.id));

  for (const photoId of baseIds) {
    if (!keptIds.has(photoId)) await roomPhotosRemove({ roomId, photoId });
  }
};

const uploadNewFiles = async (
  roomId: string,
  items: readonly UploaderItem[],
): Promise<UploadOutcome> => {
  const outcome: UploadOutcome = { photoIds: [], sentLocalIds: [], uploadedIds: [] };

  for (const item of items) {
    if (item.kind === 'remote') {
      outcome.photoIds.push(item.id);
      continue;
    }
    try {
      const uploaded = await roomPhotosUpload(
        { roomId, body: { file: item.file } },
        { timeoutMs: PHOTO_UPLOAD_TIMEOUT_MS },
      );
      outcome.sentLocalIds.push(item.id);
      outcome.uploadedIds.push(uploaded.id);
      outcome.photoIds.push(uploaded.id);
    } catch (error) {
      return { ...outcome, failure: { error, pendingLocalId: item.id } };
    }
  }

  return outcome;
};

type FailureContext = {
  options: SavePhotoDraftOptions;
  error: unknown;
  upload: UploadOutcome;
  pendingLocalId?: string;
};

const buildFailure = ({
  options,
  error,
  upload,
  pendingLocalId,
}: FailureContext): PhotoSaveResult => ({
  isOk: false,
  error,
  sentLocalIds: upload.sentLocalIds,
  lostLocalId: error instanceof NetworkError ? pendingLocalId : undefined,
  knownIds: [...options.storedIds, ...upload.uploadedIds],
});

export const savePhotoDraft = async (options: SavePhotoDraftOptions): Promise<PhotoSaveResult> => {
  try {
    await removeDroppedPhotos(options);
  } catch (error) {
    return buildFailure({ options, error, upload: EMPTY_UPLOAD });
  }

  const upload = await uploadNewFiles(options.roomId, options.items);
  if (upload.failure) {
    const { error, pendingLocalId } = upload.failure;
    return buildFailure({ options, error, upload, pendingLocalId });
  }

  try {
    if (upload.photoIds.length > 0) {
      await roomPhotosReorder({ roomId: options.roomId, body: { photoIds: upload.photoIds } });
    }
  } catch (error) {
    return buildFailure({ options, error, upload });
  }

  return { isOk: true };
};

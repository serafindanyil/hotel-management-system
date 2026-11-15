import type { ChangeEvent } from 'react';
import type { RoomPhotoResponse } from '@/shared/types';
import type { RoomPhotoManagerProps } from '../types/room-ui-props';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

import { NetworkError } from '@/shared/api';
import { roomPhotosRemoveMutationOptions, roomPhotosUpload } from '@/shared/types';

import { ROOM_ERROR_FALLBACK } from '../config/room-copy';
import { MAX_ROOM_PHOTOS, PHOTO_UPLOAD_TIMEOUT_MS } from '../config/room-photo-rules';
import { checkPhotoFile } from '../lib/check-photo-file';
import { mapRoomError } from '../lib/map-room-error';
import { invalidateRoomQueries } from './room-queries';

const describeError = (error: unknown): string =>
  mapRoomError(error).message ?? ROOM_ERROR_FALLBACK;

export const useRoomPhotos = ({ roomId, photos }: RoomPhotoManagerProps) => {
  const queryClient = useQueryClient();
  const [checkError, setCheckError] = useState<string>();
  const [lastFile, setLastFile] = useState<File>();
  const [photoToRemove, setPhotoToRemove] = useState<RoomPhotoResponse>();

  const upload = useMutation({
    mutationFn: async (file: File) => {
      try {
        return await roomPhotosUpload(
          { roomId, body: { file } },
          { timeoutMs: PHOTO_UPLOAD_TIMEOUT_MS },
        );
      } catch (error) {
        if (error instanceof NetworkError) await invalidateRoomQueries(queryClient);
        throw error;
      }
    },
    onSuccess: () => invalidateRoomQueries(queryClient),
  });
  const remove = useMutation({
    ...roomPhotosRemoveMutationOptions(),
    onSuccess: async () => {
      await invalidateRoomQueries(queryClient);
      setPhotoToRemove(undefined);
    },
  });

  const startUpload = (file: File): void => {
    setLastFile(file);
    upload.mutate(file);
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    const problem = checkPhotoFile(file);
    setCheckError(problem);
    upload.reset();
    if (!problem) startUpload(file);
  };

  const handleRetry = (): void => {
    if (lastFile) startUpload(lastFile);
  };

  const handleRemoveOpenChange = (open: boolean): void => {
    if (remove.isPending || open) return;
    remove.reset();
    setPhotoToRemove(undefined);
  };

  const handleRemoveConfirm = (): void => {
    if (photoToRemove) remove.mutate({ roomId, photoId: photoToRemove.id });
  };

  const handleRemoveRequest = (photo: RoomPhotoResponse): void => {
    remove.reset();
    setPhotoToRemove(photo);
  };

  const isLimitReached = photos.length >= MAX_ROOM_PHOTOS;
  const uploadError = upload.error ? describeError(upload.error) : undefined;

  return {
    state: {
      isUploadDisabled: upload.isPending || isLimitReached,
      isLimitReached,
      isUploading: upload.isPending,
      canRetry: Boolean(uploadError),
      uploadError: checkError ?? uploadError,
      photoToRemove,
      isRemoving: remove.isPending,
      removeError: remove.error ? describeError(remove.error) : undefined,
    },
    actions: {
      fileChange: handleFileChange,
      retry: handleRetry,
      removeRequest: handleRemoveRequest,
      removeOpenChange: handleRemoveOpenChange,
      removeConfirm: handleRemoveConfirm,
    },
  };
};

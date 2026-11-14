'use client';

import type { RoomPhotoManagerProps } from '../types/room-ui-props';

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
  Label,
} from '@/shared/ui';

import { ROOM_PHOTO_COPY } from '../config/room-copy';
import { PHOTO_ACCEPT_ATTRIBUTE } from '../config/room-photo-rules';
import { useRoomPhotos } from '../model/use-room-photos';
import { RoomPhotoTile } from './room-photo-tile';

export const RoomPhotoManager = ({ roomId, photos }: RoomPhotoManagerProps) => {
  const { state, actions } = useRoomPhotos({ roomId, photos });

  return (
    <section className="grid gap-4" aria-labelledby="room-photos-title">
      <h2 id="room-photos-title" className="text-lg font-semibold">
        {ROOM_PHOTO_COPY.title}
      </h2>
      {photos.length === 0 ? (
        <p className="text-sm text-muted-foreground">{ROOM_PHOTO_COPY.empty}</p>
      ) : (
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {photos.map((photo, index) => (
            <RoomPhotoTile
              key={photo.id}
              photo={photo}
              position={index + 1}
              onRemove={actions.removeRequest}
            />
          ))}
        </ul>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <Label
          htmlFor="room-photo-input"
          aria-disabled={state.isUploadDisabled}
          className="inline-flex h-8 cursor-pointer items-center rounded-lg border px-3 text-sm aria-disabled:pointer-events-none aria-disabled:opacity-50"
        >
          {state.isUploading ? ROOM_PHOTO_COPY.uploading : ROOM_PHOTO_COPY.upload}
        </Label>
        <input
          id="room-photo-input"
          type="file"
          accept={PHOTO_ACCEPT_ATTRIBUTE}
          disabled={state.isUploadDisabled}
          onChange={actions.fileChange}
          className="sr-only"
        />
        {state.isLimitReached && (
          <p className="text-sm text-muted-foreground">{ROOM_PHOTO_COPY.limitReached}</p>
        )}
      </div>
      {state.uploadError && (
        <Alert variant="destructive">
          <AlertDescription>{state.uploadError}</AlertDescription>
          {state.canRetry && (
            <Button type="button" variant="outline" size="sm" onClick={actions.retry}>
              {ROOM_PHOTO_COPY.retry}
            </Button>
          )}
        </Alert>
      )}
      <Dialog open={Boolean(state.photoToRemove)} onOpenChange={actions.removeOpenChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{ROOM_PHOTO_COPY.removeTitle}</DialogTitle>
            <DialogDescription>{ROOM_PHOTO_COPY.removeDescription}</DialogDescription>
          </DialogHeader>
          {state.removeError && (
            <Alert variant="destructive">
              <AlertDescription>{state.removeError}</AlertDescription>
            </Alert>
          )}
          <DialogFooter>
            <Button
              variant="outline"
              disabled={state.isRemoving}
              onClick={() => actions.removeOpenChange(false)}
            >
              {ROOM_PHOTO_COPY.cancel}
            </Button>
            <Button disabled={state.isRemoving} onClick={actions.removeConfirm}>
              {state.isRemoving ? ROOM_PHOTO_COPY.removing : ROOM_PHOTO_COPY.remove}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
};

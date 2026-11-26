'use client';

import type { FormEvent } from 'react';
import type { RoomPhotosTabProps } from '../types/room-ui-props';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  ImagesUploader,
  SaveButton,
} from '@/shared/ui';

import { ROOM_PHOTO_COPY } from '../config/room-copy';
import { MAX_ROOM_PHOTOS, PHOTO_ACCEPT_ATTRIBUTE } from '../config/room-photo-rules';
import { checkPhotoFile } from '../lib/check-photo-file';
import { usePhotoDraft } from '../model/use-photo-draft';

export const RoomPhotosTab = ({ room }: RoomPhotosTabProps) => {
  const { state, actions } = usePhotoDraft(room);

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    void actions.save();
  };

  return (
    <form noValidate onSubmit={handleSubmit}>
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>{ROOM_PHOTO_COPY.title}</CardTitle>
          <CardDescription>{ROOM_PHOTO_COPY.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <ImagesUploader
            value={state.items}
            copy={ROOM_PHOTO_COPY}
            acceptAttribute={PHOTO_ACCEPT_ATTRIBUTE}
            maxImages={MAX_ROOM_PHOTOS}
            checkFile={checkPhotoFile}
            disabled={state.isSaving}
            onChange={actions.change}
          />
        </CardContent>
        <CardFooter>
          <SaveButton isLoading={state.isSaving} disabled={state.isSaveDisabled} />
        </CardFooter>
      </Card>
    </form>
  );
};

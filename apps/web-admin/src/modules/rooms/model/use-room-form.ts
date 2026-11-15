import type { CreateRoomRequest, RoomDetailsResponse } from '@/shared/types';
import type { RoomFieldName, RoomFormFailure, RoomFormValues } from '../types/room-types';
import type { RoomFormProps } from '../types/room-ui-props';

import { useForm, useStore } from '@tanstack/react-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { NetworkError } from '@/shared/api';
import { buildRoomRoute } from '@/shared/config';
import { notifyError, notifySuccess, removeFieldError } from '@/shared/lib';
import {
  roomManagementCreateMutationOptions,
  roomManagementUpdateMutationOptions,
} from '@/shared/types';

import { ROOM_NOTICE_COPY } from '../config/room-copy';
import { mapRoomError } from '../lib/map-room-error';
import { ROOM_FORM_SCHEMA } from '../lib/room-form-schema';
import { buildRoomFormValues, buildRoomRequest, ROOM_FORM_DEFAULTS } from '../lib/room-form-values';
import { adminRoomQueryOptions, invalidateRoomQueries } from './room-queries';

const EMPTY_FAILURE: RoomFormFailure = { fieldErrors: {} };

export const useRoomForm = ({ room }: RoomFormProps) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [failure, setFailure] = useState<RoomFormFailure>(EMPTY_FAILURE);
  const createRoom = useMutation(roomManagementCreateMutationOptions());
  const updateRoom = useMutation(roomManagementUpdateMutationOptions());

  const saveRoom = (body: CreateRoomRequest): Promise<RoomDetailsResponse> =>
    room ? updateRoom.mutateAsync({ roomId: room.id, body }) : createRoom.mutateAsync({ body });

  const finishSave = async (saved: RoomDetailsResponse): Promise<void> => {
    queryClient.setQueryData(adminRoomQueryOptions(saved.id).queryKey, saved);
    await invalidateRoomQueries(queryClient);
    if (room) {
      notifySuccess(ROOM_NOTICE_COPY.saved(saved.number));
      return;
    }
    notifySuccess(ROOM_NOTICE_COPY.created(saved.number));
    router.push(buildRoomRoute(saved.id));
  };

  const applyFailure = (next: RoomFormFailure): void => {
    setFailure({ fieldErrors: next.fieldErrors });
    if (next.message) notifyError(next.message);
  };

  const submitValues = async (values: RoomFormValues): Promise<void> => {
    setFailure(EMPTY_FAILURE);
    try {
      await finishSave(await saveRoom(buildRoomRequest(values)));
    } catch (error) {
      if (error instanceof NetworkError) await invalidateRoomQueries(queryClient);
      applyFailure(mapRoomError(error));
    }
  };

  const form = useForm({
    defaultValues: room ? buildRoomFormValues(room) : ROOM_FORM_DEFAULTS,
    validators: {
      onChange: ROOM_FORM_SCHEMA,
      onBlur: ROOM_FORM_SCHEMA,
      onSubmit: ROOM_FORM_SCHEMA,
    },
    onSubmit: ({ value }) => submitValues(value),
  });
  const isSubmitting = useStore(form.store, (state) => state.isSubmitting);
  const isSchemaValid = useStore(
    form.store,
    (state) => ROOM_FORM_SCHEMA.safeParse(state.values).success,
  );

  const handleSubmit = (): void => {
    if (!isSubmitting) void form.handleSubmit();
  };

  const handleFieldChange = (name: RoomFieldName): void => {
    setFailure((current) => removeFieldError(current, name));
  };

  return {
    form,
    state: {
      isEdit: Boolean(room),
      isSubmitting,
      isSubmitDisabled: isSubmitting || !isSchemaValid,
      fieldErrors: failure.fieldErrors,
    },
    actions: { submit: handleSubmit, changeField: handleFieldChange },
  };
};

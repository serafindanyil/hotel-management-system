import type { CreateRoomRequest, RoomDetailsResponse } from '@/shared/types';
import type { RoomFieldName, RoomFormValues } from '../types/room-types';
import type { RoomFormProps } from '../types/room-ui-props';

import { useForm } from '@tanstack/react-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';

import { NetworkError } from '@/shared/api';
import { buildRoomRoute, SAVE_COPY } from '@/shared/config';
import {
  notifyLoading,
  notifySuccess,
  submitOnce,
  useFormFailure,
  useSaveGate,
  validateWith,
} from '@/shared/lib';
import {
  roomManagementCreateMutationOptions,
  roomManagementUpdateMutationOptions,
} from '@/shared/types';

import { ROOM_NOTICE_COPY } from '../config/room-copy';
import { mapRoomError } from '../lib/map-room-error';
import { ROOM_FORM_SCHEMA } from '../lib/room-form-schema';
import { buildRoomFormValues, buildRoomRequest, ROOM_FORM_DEFAULTS } from '../lib/room-form-values';
import { adminRoomQueryOptions, invalidateRoomQueries } from './room-queries';

export const useRoomForm = ({ room }: RoomFormProps) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const failure = useFormFailure<RoomFieldName>();
  const createRoom = useMutation(roomManagementCreateMutationOptions());
  const updateRoom = useMutation(roomManagementUpdateMutationOptions());

  const saveRoom = (body: CreateRoomRequest): Promise<RoomDetailsResponse> =>
    room ? updateRoom.mutateAsync({ roomId: room.id, body }) : createRoom.mutateAsync({ body });

  const finishSave = async (
    saved: RoomDetailsResponse,
    toastId: string | number,
  ): Promise<void> => {
    queryClient.setQueryData(adminRoomQueryOptions(saved.id).queryKey, saved);
    await invalidateRoomQueries(queryClient);
    form.reset(buildRoomFormValues(saved));
    if (room) {
      notifySuccess(ROOM_NOTICE_COPY.saved(saved.number), toastId);
      return;
    }
    notifySuccess(ROOM_NOTICE_COPY.created(saved.number), toastId);
    router.push(buildRoomRoute(saved.id));
  };

  const submitValues = async (values: RoomFormValues): Promise<void> => {
    failure.clearFailure();
    const toastId = notifyLoading(SAVE_COPY.saving);
    try {
      await finishSave(await saveRoom(buildRoomRequest(values)), toastId);
    } catch (error) {
      if (error instanceof NetworkError) await invalidateRoomQueries(queryClient);
      failure.applyFailure(mapRoomError(error), toastId);
    }
  };

  const form = useForm({
    defaultValues: room ? buildRoomFormValues(room) : ROOM_FORM_DEFAULTS,
    validators: validateWith(ROOM_FORM_SCHEMA),
    onSubmit: ({ value }) => submitValues(value),
  });
  const { isSubmitting, isSaveDisabled } = useSaveGate(form.store, ROOM_FORM_SCHEMA);

  const handleSubmit = (): void => submitOnce(form);

  return {
    form,
    state: {
      isEdit: Boolean(room),
      isSubmitting,
      isSaveDisabled,
      fieldErrors: failure.fieldErrors,
    },
    actions: { submit: handleSubmit, changeField: failure.bindFieldChange },
  };
};

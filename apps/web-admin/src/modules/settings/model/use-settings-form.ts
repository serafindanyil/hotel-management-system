import type { SettingsFieldName, SettingsFormValues } from '../types/settings-types';
import type { SettingsFormFieldsProps } from '../types/settings-ui-props';

import { useForm } from '@tanstack/react-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import {
  notifyLoading,
  notifySuccess,
  submitOnce,
  useFormFailure,
  useSaveGate,
  validateWith,
} from '@/shared/lib';
import { SAVE_COPY } from '@/shared/config';
import { settingsSaveMutationOptions } from '@/shared/types';

import { SETTINGS_COPY } from '../config/settings-copy';
import { mapSettingsError } from '../lib/map-settings-error';
import { SETTINGS_FORM_SCHEMA } from '../lib/settings-form-schema';
import { buildSettingsFormValues, buildSettingsRequest } from '../lib/settings-form-values';
import { invalidateSettingsQueries } from './settings-queries';

export const useSettingsForm = ({ settings }: SettingsFormFieldsProps) => {
  const queryClient = useQueryClient();
  const failure = useFormFailure<SettingsFieldName>();
  const saveSettings = useMutation(settingsSaveMutationOptions());

  const submitValues = async (values: SettingsFormValues): Promise<void> => {
    failure.clearFailure();
    const toastId = notifyLoading(SAVE_COPY.saving);
    try {
      await saveSettings.mutateAsync({ body: buildSettingsRequest(values) });
      await invalidateSettingsQueries(queryClient);
      form.reset(values);
      notifySuccess(SETTINGS_COPY.saved, toastId);
    } catch (error) {
      failure.applyFailure(mapSettingsError(error), toastId);
    }
  };

  const form = useForm({
    defaultValues: buildSettingsFormValues(settings),
    validators: validateWith(SETTINGS_FORM_SCHEMA),
    onSubmit: ({ value }) => submitValues(value),
  });
  const { isSubmitting, isSaveDisabled } = useSaveGate(form.store, SETTINGS_FORM_SCHEMA);

  const handleSubmit = (): void => submitOnce(form);

  return {
    form,
    state: {
      isSubmitting,
      isSaveDisabled,
      fieldErrors: failure.fieldErrors,
    },
    actions: { submit: handleSubmit, changeField: failure.bindFieldChange },
  };
};

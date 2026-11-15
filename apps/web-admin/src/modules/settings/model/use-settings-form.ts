import type {
  SettingsFieldName,
  SettingsFormFailure,
  SettingsFormValues,
} from '../types/settings-types';
import type { SettingsFormFieldsProps } from '../types/settings-ui-props';

import { useForm, useStore } from '@tanstack/react-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

import { notifyError, notifySuccess, removeFieldError } from '@/shared/lib';
import { settingsSaveMutationOptions } from '@/shared/types';

import { SETTINGS_COPY } from '../config/settings-copy';
import { mapSettingsError } from '../lib/map-settings-error';
import { SETTINGS_FORM_SCHEMA } from '../lib/settings-form-schema';
import { buildSettingsFormValues, buildSettingsRequest } from '../lib/settings-form-values';
import { invalidateSettingsQueries } from './settings-queries';

const EMPTY_FAILURE: SettingsFormFailure = { fieldErrors: {} };

export const useSettingsForm = ({ settings }: SettingsFormFieldsProps) => {
  const queryClient = useQueryClient();
  const [failure, setFailure] = useState<SettingsFormFailure>(EMPTY_FAILURE);
  const saveSettings = useMutation(settingsSaveMutationOptions());

  const applyFailure = (next: SettingsFormFailure): void => {
    setFailure({ fieldErrors: next.fieldErrors });
    if (next.message) notifyError(next.message);
  };

  const submitValues = async (values: SettingsFormValues): Promise<void> => {
    setFailure(EMPTY_FAILURE);
    try {
      await saveSettings.mutateAsync({ body: buildSettingsRequest(values) });
      await invalidateSettingsQueries(queryClient);
      form.reset(values);
      notifySuccess(SETTINGS_COPY.saved);
    } catch (error) {
      applyFailure(mapSettingsError(error));
    }
  };

  const form = useForm({
    defaultValues: buildSettingsFormValues(settings),
    validators: {
      onChange: SETTINGS_FORM_SCHEMA,
      onBlur: SETTINGS_FORM_SCHEMA,
      onSubmit: SETTINGS_FORM_SCHEMA,
    },
    onSubmit: ({ value }) => submitValues(value),
  });
  const isSubmitting = useStore(form.store, (state) => state.isSubmitting);
  const isSchemaValid = useStore(
    form.store,
    (state) => SETTINGS_FORM_SCHEMA.safeParse(state.values).success,
  );

  const handleSubmit = (): void => {
    if (!isSubmitting) void form.handleSubmit();
  };

  const handleFieldChange = (name: SettingsFieldName): void => {
    setFailure((current) => removeFieldError(current, name));
  };

  return {
    form,
    state: {
      isSubmitting,
      isSubmitDisabled: isSubmitting || !isSchemaValid,
      fieldErrors: failure.fieldErrors,
    },
    actions: { submit: handleSubmit, changeField: handleFieldChange },
  };
};

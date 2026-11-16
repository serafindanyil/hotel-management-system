'use client';

import type { FormEvent } from 'react';
import type { SettingsFormFieldsProps } from '../types/settings-ui-props';

import { resolveFieldError } from '@/shared/lib';
import { Button, TextField } from '@/shared/ui';

import { SETTINGS_COPY, SETTINGS_FIELD_LABELS } from '../config/settings-copy';
import { SETTINGS_FIELD_NAMES } from '../config/settings-fields';
import { useSettingsForm } from '../model/use-settings-form';

export const SettingsFormFields = ({ settings }: SettingsFormFieldsProps) => {
  const { form, state, actions } = useSettingsForm({ settings });

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    actions.submit();
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="grid max-w-md gap-1">
      {SETTINGS_FIELD_NAMES.map((name) => (
        <form.Field key={name} name={name}>
          {(field) => (
            <TextField
              label={SETTINGS_FIELD_LABELS[name]}
              isRequired
              inputMode="numeric"
              name={field.name}
              value={field.state.value}
              onChange={(event) => {
                actions.changeField(name);
                field.handleChange(event.target.value);
              }}
              onBlur={field.handleBlur}
              error={state.fieldErrors[name] ?? resolveFieldError(field.state.meta)}
            />
          )}
        </form.Field>
      ))}
      <div className="mt-3">
        <Button type="submit" disabled={state.isSubmitDisabled}>
          {state.isSubmitting ? SETTINGS_COPY.saving : SETTINGS_COPY.save}
        </Button>
      </div>
    </form>
  );
};

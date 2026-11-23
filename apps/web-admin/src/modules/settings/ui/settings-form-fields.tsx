'use client';

import type { FormEvent } from 'react';
import type { SettingsFormFieldsProps } from '../types/settings-ui-props';

import { resolveFieldError, useFieldControl } from '@/shared/lib';
import { Button, Field, FieldErrorSlot, FieldLabel, Input } from '@/shared/ui';

import { SETTINGS_COPY, SETTINGS_FIELD_LABELS } from '../config/settings-copy';
import { SETTINGS_FIELD_NAMES } from '../config/settings-fields';
import { useSettingsForm } from '../model/use-settings-form';

export const SettingsFormFields = ({ settings }: SettingsFormFieldsProps) => {
  const { form, state, actions } = useSettingsForm({ settings });
  const getFieldControl = useFieldControl();

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    actions.submit();
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="grid max-w-md gap-1">
      {SETTINGS_FIELD_NAMES.map((name) => (
        <form.Field key={name} name={name}>
          {(field) => {
            const error = state.fieldErrors[name] ?? resolveFieldError(field.state.meta);
            const { id, errorId, control } = getFieldControl(name, { error, isRequired: true });

            return (
              <Field data-invalid={Boolean(error)} className="gap-2">
                <FieldLabel htmlFor={id} required>
                  {SETTINGS_FIELD_LABELS[name]}
                </FieldLabel>
                <Input
                  {...control}
                  inputMode="numeric"
                  name={field.name}
                  value={field.state.value}
                  onChange={(event) => {
                    actions.changeField(name);
                    field.handleChange(event.target.value);
                  }}
                  onBlur={field.handleBlur}
                />
                <FieldErrorSlot id={errorId} message={error} />
              </Field>
            );
          }}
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

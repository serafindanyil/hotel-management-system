'use client';

import type { FormEvent } from 'react';
import type { SettingsFormFieldsProps } from '../types/settings-ui-props';

import { resolveFieldError } from '@/shared/lib';
import { FieldSet, SaveButton } from '@/shared/ui';

import { SETTINGS_SECTIONS } from '../config/settings-fields';
import { useSettingsForm } from '../model/use-settings-form';
import { SettingsField } from './settings-field';
import { SettingsSectionCard } from './settings-section-card';

export const SettingsFormFields = ({ settings }: SettingsFormFieldsProps) => {
  const { form, state, actions } = useSettingsForm({ settings });

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    actions.submit();
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="max-w-2xl">
      <FieldSet disabled={state.isSubmitting} className="min-w-0">
        {SETTINGS_SECTIONS.map(({ id, fieldNames }) => (
          <SettingsSectionCard key={id} sectionId={id}>
            {fieldNames.map((name) => (
              <form.Field key={name} name={name}>
                {(field) => (
                  <SettingsField
                    name={name}
                    value={field.state.value}
                    error={state.fieldErrors[name] ?? resolveFieldError(field.state.meta)}
                    onChange={actions.changeField(name, field.handleChange)}
                    onBlur={field.handleBlur}
                  />
                )}
              </form.Field>
            ))}
          </SettingsSectionCard>
        ))}
        <div className="flex justify-end">
          <SaveButton isLoading={state.isSubmitting} disabled={state.isSaveDisabled} />
        </div>
      </FieldSet>
    </form>
  );
};

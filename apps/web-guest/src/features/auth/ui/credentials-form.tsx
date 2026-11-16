'use client';

import type { FormEvent } from 'react';
import type { CredentialsFormProps } from '../types/auth-ui-props';

import { Button, PasswordField, TextField } from '@/shared/ui';

import { AUTH_FIELD_COPY } from '../config/auth-copy';
import { resolveFieldError } from '../lib/resolve-field-error';
import { useCredentialsForm } from '../model/use-credentials-form';
import { AuthErrorBanner } from './auth-error-banner';

export const CredentialsForm = ({
  variant,
  returnPath,
  passwordSlot,
  children,
}: CredentialsFormProps) => {
  const { form, state } = useCredentialsForm({ variant, returnPath });
  const { settings } = state;

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    void form.handleSubmit();
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-xs">
        {settings.hasNameField && (
          <form.Field name="name">
            {(field) => (
              <TextField
                label={AUTH_FIELD_COPY.nameLabel}
                autoComplete="name"
                autoFocus
                name={field.name}
                value={field.state.value ?? ''}
                onChange={(event) => field.handleChange(event.target.value)}
                onBlur={field.handleBlur}
                error={resolveFieldError(field.state.meta)}
              />
            )}
          </form.Field>
        )}
        <form.Field name="email">
          {(field) => (
            <TextField
              label={AUTH_FIELD_COPY.emailLabel}
              type="email"
              autoComplete="email"
              autoFocus={!settings.hasNameField}
              name={field.name}
              value={field.state.value}
              onChange={(event) => field.handleChange(event.target.value)}
              onBlur={field.handleBlur}
              error={resolveFieldError(field.state.meta)}
            />
          )}
        </form.Field>
        <form.Field name="password">
          {(field) => (
            <PasswordField
              label={AUTH_FIELD_COPY.passwordLabel}
              showLabel={AUTH_FIELD_COPY.showPassword}
              hideLabel={AUTH_FIELD_COPY.hidePassword}
              autoComplete={settings.passwordAutoComplete}
              description={settings.passwordDescription}
              name={field.name}
              value={field.state.value}
              onChange={(event) => field.handleChange(event.target.value)}
              onBlur={field.handleBlur}
              error={resolveFieldError(field.state.meta)}
            />
          )}
        </form.Field>
        {passwordSlot}
      </div>
      <AuthErrorBanner kind={state.bannerKind} />
      <Button type="submit" isFullWidth isLoading={state.isBusy}>
        {state.isBusy ? settings.submittingLabel : settings.submitLabel}
      </Button>
      {children}
    </form>
  );
};

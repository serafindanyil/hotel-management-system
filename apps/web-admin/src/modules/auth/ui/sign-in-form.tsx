'use client';

import type { FormEvent } from 'react';

import { resolveFieldError, useFieldControl } from '@/shared/lib';
import { Button, Field, FieldErrorSlot, FieldLabel, Input, InputPassword } from '@/shared/ui';

import { SIGN_IN_FORM_COPY } from '../config/auth-copy';
import { useSignInForm } from '../model/use-sign-in-form';
import { AuthErrorBanner } from './auth-error-banner';

export const SignInForm = () => {
  const { form, state } = useSignInForm();
  const getFieldControl = useFieldControl();

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    void form.handleSubmit();
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="grid gap-1">
      <form.Field name="email">
        {(field) => {
          const error = resolveFieldError(field.state.meta);
          const { id, errorId, control } = getFieldControl('email', { error, isRequired: true });

          return (
            <Field data-invalid={Boolean(error)} className="gap-2">
              <FieldLabel htmlFor={id} required>
                {SIGN_IN_FORM_COPY.emailLabel}
              </FieldLabel>
              <Input
                {...control}
                type="email"
                autoComplete="email"
                autoFocus
                name={field.name}
                value={field.state.value}
                onChange={(event) => field.handleChange(event.target.value)}
                onBlur={field.handleBlur}
              />
              <FieldErrorSlot id={errorId} message={error} />
            </Field>
          );
        }}
      </form.Field>
      <form.Field name="password">
        {(field) => {
          const error = resolveFieldError(field.state.meta);
          const { id, errorId, control } = getFieldControl('password', { error, isRequired: true });

          return (
            <Field data-invalid={Boolean(error)} className="gap-2">
              <FieldLabel htmlFor={id} required>
                {SIGN_IN_FORM_COPY.passwordLabel}
              </FieldLabel>
              <InputPassword
                {...control}
                autoComplete="current-password"
                name={field.name}
                value={field.state.value}
                onChange={(event) => field.handleChange(event.target.value)}
                onBlur={field.handleBlur}
              />
              <FieldErrorSlot id={errorId} message={error} />
            </Field>
          );
        }}
      </form.Field>
      <Button type="submit" className="mt-3" disabled={state.isSubmitDisabled}>
        {state.isBusy ? SIGN_IN_FORM_COPY.submitting : SIGN_IN_FORM_COPY.submit}
      </Button>
      <AuthErrorBanner kind={state.bannerKind} />
    </form>
  );
};

'use client';

import type { FormEvent } from 'react';

import { resolveFieldError } from '@/shared/lib';
import { Button, TextField } from '@/shared/ui';

import { SIGN_IN_FORM_COPY } from '../config/auth-copy';
import { useSignInForm } from '../model/use-sign-in-form';
import { AuthErrorBanner } from './auth-error-banner';

export const SignInForm = () => {
  const { form, state } = useSignInForm();

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    void form.handleSubmit();
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="grid gap-1">
      <form.Field name="email">
        {(field) => (
          <TextField
            label={SIGN_IN_FORM_COPY.emailLabel}
            isRequired
            type="email"
            autoComplete="email"
            autoFocus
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
          <TextField
            label={SIGN_IN_FORM_COPY.passwordLabel}
            isRequired
            type="password"
            autoComplete="current-password"
            name={field.name}
            value={field.state.value}
            onChange={(event) => field.handleChange(event.target.value)}
            onBlur={field.handleBlur}
            error={resolveFieldError(field.state.meta)}
          />
        )}
      </form.Field>
      <Button type="submit" className="mt-3" disabled={state.isSubmitDisabled}>
        {state.isBusy ? SIGN_IN_FORM_COPY.submitting : SIGN_IN_FORM_COPY.submit}
      </Button>
      <AuthErrorBanner kind={state.bannerKind} />
    </form>
  );
};

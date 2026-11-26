'use client';

import type { FormEvent } from 'react';

import { resolveFieldError, useFieldControl } from '@/shared/lib';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Field,
  FieldErrorSlot,
  InputPassword,
} from '@/shared/ui';

import { SIGN_IN_FORM_COPY } from '../config/auth-copy';
import { useSignInForm } from '../model/use-sign-in-form';
import { AuthEmailField } from './auth-email-field';
import { AuthErrorBanner } from './auth-error-banner';
import { AuthSubmitButton } from './auth-submit-button';
import { SignInPasswordLabel } from './sign-in-password-label';

export const SignInCard = () => {
  const { form, state } = useSignInForm();
  const getFieldControl = useFieldControl();

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    void form.handleSubmit();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h1>{SIGN_IN_FORM_COPY.title}</h1>
        </CardTitle>
        <CardDescription>{SIGN_IN_FORM_COPY.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <form noValidate onSubmit={handleSubmit} className="grid gap-1">
          <form.Field name="email">
            {(field) => (
              <AuthEmailField
                label={SIGN_IN_FORM_COPY.emailLabel}
                name={field.name}
                value={field.state.value}
                error={resolveFieldError(field.state.meta)}
                onChange={field.handleChange}
                onBlur={field.handleBlur}
              />
            )}
          </form.Field>
          <form.Field name="password">
            {(field) => {
              const error = resolveFieldError(field.state.meta);
              const { id, errorId, control } = getFieldControl('password', {
                error,
                isRequired: true,
              });

              return (
                <Field data-invalid={Boolean(error)} className="gap-2">
                  <SignInPasswordLabel htmlFor={id} />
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
          <AuthSubmitButton
            isBusy={state.isBusy}
            isDisabled={state.isSubmitDisabled}
            label={SIGN_IN_FORM_COPY.submit}
            busyLabel={SIGN_IN_FORM_COPY.submitting}
          />
          <AuthErrorBanner kind={state.bannerKind} />
        </form>
      </CardContent>
    </Card>
  );
};

'use client';

import type { FormEvent } from 'react';

import { resolveFieldError } from '@/shared/lib';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui';

import { FORGOT_PASSWORD_COPY } from '../config/auth-copy';
import { useForgotPasswordForm } from '../model/use-forgot-password-form';
import { AuthEmailField } from './auth-email-field';
import { AuthErrorBanner } from './auth-error-banner';
import { AuthSubmitButton } from './auth-submit-button';
import { BackToSignInLink } from './back-to-sign-in-link';

export const ForgotPasswordCard = () => {
  const { form, state } = useForgotPasswordForm();

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    void form.handleSubmit();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h1>{FORGOT_PASSWORD_COPY.title}</h1>
        </CardTitle>
        <CardDescription>{FORGOT_PASSWORD_COPY.description}</CardDescription>
      </CardHeader>
      <CardContent>
        {state.isSent ? (
          <div className="grid gap-6">
            <p role="status" className="text-sm">
              {FORGOT_PASSWORD_COPY.sent}
            </p>
            <BackToSignInLink />
          </div>
        ) : (
          <form noValidate onSubmit={handleSubmit} className="grid gap-1">
            <form.Field name="email">
              {(field) => (
                <AuthEmailField
                  label={FORGOT_PASSWORD_COPY.emailLabel}
                  name={field.name}
                  value={field.state.value}
                  error={resolveFieldError(field.state.meta)}
                  onChange={field.handleChange}
                  onBlur={field.handleBlur}
                />
              )}
            </form.Field>
            <AuthSubmitButton
              isBusy={state.isBusy}
              isDisabled={state.isSubmitDisabled}
              label={FORGOT_PASSWORD_COPY.submit}
              busyLabel={FORGOT_PASSWORD_COPY.submitting}
            />
            <AuthErrorBanner kind={state.bannerKind} />
            <BackToSignInLink />
          </form>
        )}
      </CardContent>
    </Card>
  );
};

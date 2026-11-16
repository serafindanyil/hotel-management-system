'use client';

import type { FormEvent } from 'react';
import type { NewPasswordFormProps } from '../types/auth-ui-props';

import { ROUTES } from '@/shared/config';
import { Button, LinkButton, PasswordField } from '@/shared/ui';

import { AUTH_FIELD_COPY, NEW_PASSWORD_COPY } from '../config/auth-copy';
import { resolveFieldError } from '../lib/resolve-field-error';
import { useNewPasswordForm } from '../model/use-new-password-form';
import { AuthErrorBanner } from './auth-error-banner';
import { BackToSignInLink } from './back-to-sign-in-link';
import { NewPasswordSkeleton } from './new-password-skeleton';
import { ResultPanel } from './result-panel';

export const NewPasswordForm = ({ oobCode }: NewPasswordFormProps) => {
  const { form, state, actions } = useNewPasswordForm({ oobCode });

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    void form.handleSubmit();
  };

  if (state.isDone) {
    return (
      <ResultPanel icon="check" title={NEW_PASSWORD_COPY.doneTitle}>
        <p className="text-body-md text-neutral-400">{NEW_PASSWORD_COPY.doneText}</p>
        <LinkButton href={ROUTES.signIn} isFullWidth>
          {NEW_PASSWORD_COPY.signIn}
        </LinkButton>
      </ResultPanel>
    );
  }

  if (state.linkStatus === 'checking') return <NewPasswordSkeleton />;

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
      <p className="text-body-lg text-neutral-300">{NEW_PASSWORD_COPY.description}</p>
      {state.linkStatus === 'unavailable' && (
        <Button variant="secondary" onClick={actions.retryCheck} className="self-start">
          {NEW_PASSWORD_COPY.retryCheck}
        </Button>
      )}
      <div className="flex flex-col gap-xs">
        <form.Field name="password">
          {(field) => (
            <PasswordField
              label={AUTH_FIELD_COPY.newPasswordLabel}
              showLabel={AUTH_FIELD_COPY.showPassword}
              hideLabel={AUTH_FIELD_COPY.hidePassword}
              description={AUTH_FIELD_COPY.newPasswordHelp}
              autoComplete="new-password"
              autoFocus
              disabled={state.isLocked}
              name={field.name}
              value={field.state.value}
              onChange={(event) => field.handleChange(event.target.value)}
              onBlur={field.handleBlur}
              error={resolveFieldError(field.state.meta)}
            />
          )}
        </form.Field>
        <form.Field name="confirmPassword">
          {(field) => (
            <PasswordField
              label={AUTH_FIELD_COPY.confirmPasswordLabel}
              showLabel={AUTH_FIELD_COPY.showPassword}
              hideLabel={AUTH_FIELD_COPY.hidePassword}
              autoComplete="new-password"
              disabled={state.isLocked}
              name={field.name}
              value={field.state.value}
              onChange={(event) => field.handleChange(event.target.value)}
              onBlur={field.handleBlur}
              error={resolveFieldError(field.state.meta)}
            />
          )}
        </form.Field>
      </div>
      <AuthErrorBanner kind={state.bannerKind} />
      <Button type="submit" isFullWidth disabled={state.isLocked} isLoading={state.isBusy}>
        {state.isBusy ? NEW_PASSWORD_COPY.submitting : NEW_PASSWORD_COPY.submit}
      </Button>
      <BackToSignInLink />
    </form>
  );
};

'use client';

import type { FormEvent } from 'react';
import type { PasswordResetRequestFormProps } from '../types/auth-ui-props';

import { ROUTES } from '@/shared/config';
import { Button, LinkButton, TextField } from '@/shared/ui';

import {
  AUTH_FIELD_COPY,
  formatResendCountdown,
  PASSWORD_RESET_COPY,
} from '../config/auth-copy';
import { resolveFieldError } from '../lib/resolve-field-error';
import { usePasswordResetRequestForm } from '../model/use-password-reset-request-form';
import { AuthErrorBanner } from './auth-error-banner';
import { BackToSignInLink } from './back-to-sign-in-link';
import { ResultPanel } from './result-panel';

export const PasswordResetRequestForm = ({ initialEmail }: PasswordResetRequestFormProps) => {
  const { form, state, actions } = usePasswordResetRequestForm({ initialEmail });

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    void form.handleSubmit();
  };

  if (state.sentEmail) {
    const isWaiting = state.secondsLeft > 0;
    return (
      <ResultPanel icon="mail" title={PASSWORD_RESET_COPY.sentTitle}>
        <p className="text-body-md text-neutral-400">
          {PASSWORD_RESET_COPY.sentPrefix}
          <span className="font-medium">{state.sentEmail}</span>
          {PASSWORD_RESET_COPY.sentSuffix}
        </p>
        <Button
          variant="secondary"
          disabled={isWaiting}
          isLoading={state.isResending}
          onClick={() => void actions.resend()}
          className="self-start"
        >
          {isWaiting ? formatResendCountdown(state.secondsLeft) : PASSWORD_RESET_COPY.resend}
        </Button>
        <AuthErrorBanner kind={state.bannerKind} />
        <LinkButton href={ROUTES.signIn} isFullWidth>
          {PASSWORD_RESET_COPY.backToSignIn}
        </LinkButton>
      </ResultPanel>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
      <p className="text-body-lg text-neutral-300">{PASSWORD_RESET_COPY.description}</p>
      <form.Field name="email">
        {(field) => (
          <TextField
            label={AUTH_FIELD_COPY.emailLabel}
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
      <AuthErrorBanner kind={state.bannerKind} />
      <Button type="submit" isFullWidth isLoading={state.isBusy}>
        {state.isBusy ? PASSWORD_RESET_COPY.submitting : PASSWORD_RESET_COPY.submit}
      </Button>
      <BackToSignInLink />
    </form>
  );
};

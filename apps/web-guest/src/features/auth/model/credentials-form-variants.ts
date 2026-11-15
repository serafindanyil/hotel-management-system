import type { QueryClient } from '@tanstack/react-query';
import type { User, UserCredential } from 'firebase/auth';
import type { z } from 'zod';
import type { CredentialsFormValues, CredentialsFormVariant } from '../types/credentials';

import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from 'firebase/auth';

import { firebaseAuth } from '@/shared/firebase';

import { AUTH_FIELD_COPY, CREDENTIALS_FORM_COPY } from '../config/auth-copy';
import { SIGN_IN_SCHEMA, SIGN_UP_SCHEMA } from '../lib/credentials-schema';
import { retrySessionSync } from './session-sync';

type CredentialsFormSettings = {
  schema: z.ZodType<unknown, CredentialsFormValues>;
  hasNameField: boolean;
  submitCredentials: (values: CredentialsFormValues, queryClient: QueryClient) => Promise<unknown>;
  submitLabel: string;
  submittingLabel: string;
  passwordAutoComplete: string;
  passwordDescription?: string;
};

const trySetDisplayName = (user: User, displayName: string): Promise<void> =>
  updateProfile(user, { displayName }).catch(() => undefined);

const submitSignUp = async (
  { name = '', email, password }: CredentialsFormValues,
  queryClient: QueryClient,
): Promise<UserCredential> => {
  const credential = await createUserWithEmailAndPassword(firebaseAuth, email, password);
  await trySetDisplayName(credential.user, name);
  await retrySessionSync(queryClient);
  return credential;
};

export const CREDENTIALS_FORM_VARIANTS: Record<CredentialsFormVariant, CredentialsFormSettings> = {
  signIn: {
    schema: SIGN_IN_SCHEMA,
    hasNameField: false,
    submitCredentials: ({ email, password }) =>
      signInWithEmailAndPassword(firebaseAuth, email, password),
    submitLabel: CREDENTIALS_FORM_COPY.signIn.submit,
    submittingLabel: CREDENTIALS_FORM_COPY.signIn.submitting,
    passwordAutoComplete: 'current-password',
  },
  signUp: {
    schema: SIGN_UP_SCHEMA,
    hasNameField: true,
    submitCredentials: submitSignUp,
    submitLabel: CREDENTIALS_FORM_COPY.signUp.submit,
    submittingLabel: CREDENTIALS_FORM_COPY.signUp.submitting,
    passwordAutoComplete: 'new-password',
    passwordDescription: AUTH_FIELD_COPY.newPasswordHelp,
  },
};

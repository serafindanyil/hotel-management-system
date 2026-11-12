import type { UserCredential } from 'firebase/auth';
import type { z } from 'zod';
import type { Credentials, CredentialsFormVariant } from '../types/credentials';

import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';

import { firebaseAuth } from '@/shared/firebase';

import { AUTH_FIELD_COPY, CREDENTIALS_FORM_COPY } from '../config/auth-copy';
import { SIGN_IN_SCHEMA, SIGN_UP_SCHEMA } from '../lib/credentials-schema';

type CredentialsFormSettings = {
  schema: z.ZodType<Credentials, Credentials>;
  submitCredentials: (credentials: Credentials) => Promise<UserCredential>;
  submitLabel: string;
  submittingLabel: string;
  passwordAutoComplete: string;
  passwordDescription?: string;
};

export const CREDENTIALS_FORM_VARIANTS: Record<CredentialsFormVariant, CredentialsFormSettings> = {
  signIn: {
    schema: SIGN_IN_SCHEMA,
    submitCredentials: ({ email, password }) =>
      signInWithEmailAndPassword(firebaseAuth, email, password),
    submitLabel: CREDENTIALS_FORM_COPY.signIn.submit,
    submittingLabel: CREDENTIALS_FORM_COPY.signIn.submitting,
    passwordAutoComplete: 'current-password',
  },
  signUp: {
    schema: SIGN_UP_SCHEMA,
    submitCredentials: ({ email, password }) =>
      createUserWithEmailAndPassword(firebaseAuth, email, password),
    submitLabel: CREDENTIALS_FORM_COPY.signUp.submit,
    submittingLabel: CREDENTIALS_FORM_COPY.signUp.submitting,
    passwordAutoComplete: 'new-password',
    passwordDescription: AUTH_FIELD_COPY.newPasswordHelp,
  },
};

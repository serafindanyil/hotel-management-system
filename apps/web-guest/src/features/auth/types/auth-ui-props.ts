import type { ReactNode } from 'react';

import type { AuthErrorKind } from './auth-error';
import type { CredentialsFormVariant } from './credentials';

export type AuthFormProps = { returnPath: string };

export type CredentialsFormProps = {
  variant: CredentialsFormVariant;
  returnPath: string;
  passwordSlot?: ReactNode;
  children?: ReactNode;
};

export type AuthErrorBannerProps = { kind: AuthErrorKind | null };

export type AccountGuardProps = { children: ReactNode };

export type SyncFailedPanelProps = { onRetry: () => void };

export type AuthLinkPromptProps = { prompt: string; label: string; href: string };

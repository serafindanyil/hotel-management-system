import type { ReactNode } from 'react';
import type { ButtonProps } from '@/shared/ui';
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

export type PasswordResetRequestFormProps = { initialEmail: string };

export type NewPasswordFormProps = { oobCode: string | null; signInHref: string };

export type BackToSignInLinkProps = { href?: string };

export type ResultPanelIcon = 'mail' | 'check';

export type ResultPanelProps = { icon: ResultPanelIcon; title: string; children: ReactNode };

export type ResultPanelIconProps = { icon: ResultPanelIcon };

export type SignOutButtonProps = Pick<ButtonProps, 'variant' | 'className'>;

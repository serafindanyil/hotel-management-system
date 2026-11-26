import type { ReactNode } from 'react';
import type { AuthBannerKind } from './auth-error';

import type { TextFieldProps } from '@/shared/types';

export type AuthErrorBannerProps = { kind: AuthBannerKind | null };

export type ManagerGuardProps = { children: ReactNode };

export type SyncFailedPanelProps = { onRetry: () => void };

export type AuthPageFrameProps = { children: ReactNode };

export type SignInPasswordLabelProps = { htmlFor: string };

export type AuthEmailFieldProps = Pick<
  TextFieldProps,
  'label' | 'name' | 'value' | 'error' | 'onChange' | 'onBlur'
>;

export type AuthSubmitButtonProps = {
  isBusy: boolean;
  isDisabled: boolean;
  label: string;
  busyLabel: string;
};

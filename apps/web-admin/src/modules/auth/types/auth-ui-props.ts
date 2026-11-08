import type { ReactNode } from 'react';

import type { AuthBannerKind } from './auth-error';

export type AuthErrorBannerProps = { kind: AuthBannerKind | null };

export type ManagerGuardProps = { children: ReactNode };

export type SyncFailedPanelProps = { onRetry: () => void };

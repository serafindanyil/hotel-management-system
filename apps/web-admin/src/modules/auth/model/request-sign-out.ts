import { notifyError } from '@/shared/lib';

import { SESSION_COPY } from '../config/auth-copy';
import { signOutUser } from './session-sync';

export const requestSignOut = (): void => {
  signOutUser().catch(() => notifyError(SESSION_COPY.signOutFailed));
};

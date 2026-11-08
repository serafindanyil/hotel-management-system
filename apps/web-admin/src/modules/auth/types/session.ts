import type { Role } from '@/shared/types';

export type SessionStatus = 'pending' | 'signedOut' | 'signedIn' | 'syncFailed';

export type SessionUser = { userId: string; role: Role; email: string | null };

export type SessionNotice = 'emailTaken' | 'noAccess';

export type SessionState = {
  status: SessionStatus;
  user: SessionUser | null;
  notice: SessionNotice | null;
};

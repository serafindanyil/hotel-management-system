import type { QueryClient } from '@tanstack/react-query';
import type { Unsubscribe, User } from 'firebase/auth';
import type { UserResponse } from '@/shared/types';
import type { SessionNotice, SessionUser } from '../types/session';

import { FirebaseError } from 'firebase/app';
import { onAuthStateChanged, signOut } from 'firebase/auth';

import { ApiError } from '@/shared/api';
import { firebaseAuth } from '@/shared/firebase';

import { meQueryOptions } from './me-query';
import { sessionActions } from './session-store';

type FailureKind = 'conflict' | 'noAccess' | 'signOut' | 'failed';

type SyncOutcome = { kind: 'synced'; user: SessionUser } | { kind: FailureKind };

const MANAGER_ROLE: UserResponse['role'] = 'MANAGER';

const ENDED_SESSION_CODES: ReadonlySet<string> = new Set([
  'auth/user-token-expired',
  'auth/user-disabled',
  'auth/user-not-found',
  'auth/invalid-user-token',
]);

const API_FAILURE_KINDS: Partial<Record<number, FailureKind>> = {
  401: 'signOut',
  409: 'conflict',
};

const FAILURE_NOTICES: Partial<Record<FailureKind, SessionNotice>> = {
  conflict: 'emailTaken',
  noAccess: 'noAccess',
};

let latestRunId = 0;

const startRun = (): (() => boolean) => {
  latestRunId += 1;
  const runId = latestRunId;
  return () => runId === latestRunId;
};

const isEndedSessionError = (error: unknown): boolean =>
  error instanceof FirebaseError && ENDED_SESSION_CODES.has(error.code);

const resolveApiFailureKind = (error: unknown): FailureKind =>
  error instanceof ApiError ? (API_FAILURE_KINDS[error.status] ?? 'failed') : 'failed';

const mapUserToOutcome = (me: UserResponse, user: User): SyncOutcome =>
  me.role === MANAGER_ROLE
    ? { kind: 'synced', user: { userId: me.id, role: me.role, email: user.email } }
    : { kind: 'noAccess' };

const refreshIdToken = async (user: User): Promise<SyncOutcome | undefined> => {
  try {
    await user.getIdToken(true);
    return undefined;
  } catch (error) {
    return { kind: isEndedSessionError(error) ? 'signOut' : 'failed' };
  }
};

const fetchSessionUser = async (queryClient: QueryClient, user: User): Promise<SyncOutcome> => {
  try {
    return mapUserToOutcome(await queryClient.fetchQuery(meQueryOptions(user.uid)), user);
  } catch (error) {
    return { kind: resolveApiFailureKind(error) };
  }
};

const resolveSyncOutcome = async (queryClient: QueryClient, user: User): Promise<SyncOutcome> =>
  (await refreshIdToken(user)) ?? fetchSessionUser(queryClient, user);

const applySyncOutcome = async (outcome: SyncOutcome): Promise<void> => {
  if (outcome.kind === 'synced') return sessionActions.setSignedIn(outcome.user);
  if (outcome.kind === 'failed') return sessionActions.setSyncFailed();
  const notice = FAILURE_NOTICES[outcome.kind];
  if (notice) sessionActions.showNotice(notice);
  try {
    await signOut(firebaseAuth);
  } catch {
    sessionActions.setSyncFailed();
  }
};

const syncSignedInUser = async (queryClient: QueryClient, user: User): Promise<void> => {
  const isCurrentRun = startRun();
  sessionActions.setPending();
  const outcome = await resolveSyncOutcome(queryClient, user);
  if (isCurrentRun()) await applySyncOutcome(outcome);
};

const clearSession = (queryClient: QueryClient): void => {
  startRun();
  queryClient.clear();
  sessionActions.setSignedOut();
};

export const watchSession = (queryClient: QueryClient): Unsubscribe =>
  onAuthStateChanged(firebaseAuth, (user) => {
    if (!user) return clearSession(queryClient);
    void syncSignedInUser(queryClient, user);
  });

export const retrySessionSync = (queryClient: QueryClient): Promise<void> => {
  const user = firebaseAuth.currentUser;
  if (user) return syncSignedInUser(queryClient, user);
  clearSession(queryClient);
  return Promise.resolve();
};

export const signOutUser = (): Promise<void> => signOut(firebaseAuth);

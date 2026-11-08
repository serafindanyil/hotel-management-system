import type { SessionNotice, SessionState, SessionUser } from '../types/session';

import { create } from 'zustand';

const INITIAL_SESSION: SessionState = { status: 'pending', user: null, notice: null };

export const useSessionStore = create<SessionState>(() => INITIAL_SESSION);

export const sessionActions = {
  setPending: (): void => useSessionStore.setState({ status: 'pending' }),
  setSignedIn: (user: SessionUser): void =>
    useSessionStore.setState({ status: 'signedIn', user, notice: null }),
  setSignedOut: (): void => useSessionStore.setState({ status: 'signedOut', user: null }),
  setSyncFailed: (): void => useSessionStore.setState({ status: 'syncFailed', user: null }),
  showNotice: (notice: SessionNotice): void => useSessionStore.setState({ notice }),
  clearNotice: (): void => useSessionStore.setState({ notice: null }),
};

import type { SessionState } from '../types/session';

import { useSessionStore } from './session-store';

export const useSession = (): SessionState => useSessionStore();

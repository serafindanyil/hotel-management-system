import { useSession } from './use-session';

export const useSessionEmail = (): string => useSession().user?.email ?? '';

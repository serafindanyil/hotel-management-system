import type { SessionStatus } from '../types/session';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

import { ROUTES } from '@/shared/config';

import { useSession } from './use-session';

const SIGNED_IN_STATUSES: ReadonlySet<SessionStatus> = new Set(['signedIn', 'syncFailed']);

export const useRedirectWhenSignedIn = (): void => {
  const { status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (SIGNED_IN_STATUSES.has(status)) router.replace(ROUTES.home);
  }, [status, router]);
};

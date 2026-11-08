import type { SessionStatus } from '@/entities/user';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

import { useSession } from '@/entities/user';

const SIGNED_IN_STATUSES: ReadonlySet<SessionStatus> = new Set(['signedIn', 'syncFailed']);

export const useRedirectWhenSignedIn = (returnPath: string): void => {
  const { status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (SIGNED_IN_STATUSES.has(status)) router.replace(returnPath);
  }, [status, returnPath, router]);
};

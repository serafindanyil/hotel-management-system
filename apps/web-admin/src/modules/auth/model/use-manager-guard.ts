import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

import { ROUTES } from '@/shared/config';

import { retrySessionSync } from './session-sync';
import { useSession } from './use-session';

export const useManagerGuard = () => {
  const { status } = useSession();
  const router = useRouter();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (status === 'signedOut') router.replace(ROUTES.signIn);
  }, [status, router]);

  const handleRetry = (): void => {
    void retrySessionSync(queryClient);
  };

  return { state: { status }, actions: { retry: handleRetry } };
};

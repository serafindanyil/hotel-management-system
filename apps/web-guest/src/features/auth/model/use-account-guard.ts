import { useQueryClient } from '@tanstack/react-query';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';

import { useSession } from '@/entities/user';
import { ROUTES } from '@/shared/config';

import { buildPathWithReturn } from '../lib/return-path';
import { retrySessionSync } from './session-sync';

export const useAccountGuard = () => {
  const { status } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (status === 'signedOut') router.replace(buildPathWithReturn(ROUTES.signIn, pathname));
  }, [status, pathname, router]);

  const handleRetry = (): void => {
    void retrySessionSync(queryClient);
  };

  return { state: { status }, actions: { retry: handleRetry } };
};

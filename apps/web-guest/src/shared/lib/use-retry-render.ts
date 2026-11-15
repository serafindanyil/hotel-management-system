'use client';

import { useRouter } from 'next/navigation';
import { startTransition } from 'react';

export const useRetryRender = (reset: () => void): (() => void) => {
  const router = useRouter();

  return () => {
    startTransition(() => {
      router.refresh();
      reset();
    });
  };
};

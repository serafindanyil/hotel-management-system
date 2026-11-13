'use client';

import type { SignOutButtonProps } from '../types/auth-ui-props';

import { useRouter } from 'next/navigation';

import { ROUTES } from '@/shared/config';
import { Button } from '@/shared/ui';

import { SESSION_COPY } from '../config/auth-copy';
import { signOutUser } from '../model/session-sync';

export const SignOutButton = ({ variant = 'secondary', className }: SignOutButtonProps) => {
  const router = useRouter();

  const handleSignOut = async (): Promise<void> => {
    await signOutUser();
    router.replace(ROUTES.home);
  };

  return (
    <Button variant={variant} className={className} onClick={() => void handleSignOut()}>
      {SESSION_COPY.signOut}
    </Button>
  );
};

'use client';

import { Button } from '@/shared/ui';

import { SESSION_COPY } from '../config/auth-copy';
import { signOutUser } from '../model/session-sync';

const handleSignOut = (): void => {
  void signOutUser();
};

export const SignOutButton = () => (
  <Button variant="secondary" onClick={handleSignOut}>
    {SESSION_COPY.signOut}
  </Button>
);

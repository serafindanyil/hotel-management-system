'use client';

import { Button } from '@/shared/ui';

import { SESSION_COPY } from '../config/auth-copy';
import { requestSignOut } from '../model/request-sign-out';

export const SignOutButton = () => (
  <Button variant="outline" onClick={requestSignOut}>
    {SESSION_COPY.signOut}
  </Button>
);

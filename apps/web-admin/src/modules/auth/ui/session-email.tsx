'use client';

import { useSession } from '../model/use-session';

export const SessionEmail = () => {
  const { user } = useSession();
  return <span className="text-sm text-muted-foreground">{user?.email}</span>;
};

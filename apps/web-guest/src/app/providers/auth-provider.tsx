'use client';

import type { ReactNode } from 'react';

import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';

import { watchSession } from '@/features/auth';
import { setIdTokenSource } from '@/shared/api';
import { firebaseAuth } from '@/shared/firebase';

type AuthProviderProps = { children: ReactNode };

const readCurrentIdToken = (): Promise<string> | undefined => firebaseAuth.currentUser?.getIdToken();

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const queryClient = useQueryClient();

  useEffect(() => {
    setIdTokenSource(readCurrentIdToken);
    const unsubscribe = watchSession(queryClient);
    return () => {
      unsubscribe();
      setIdTokenSource(undefined);
    };
  }, [queryClient]);

  return children;
};

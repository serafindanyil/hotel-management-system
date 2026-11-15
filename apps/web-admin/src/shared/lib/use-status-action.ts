'use client';

import type { StatusActionMessages } from '@/shared/types';

import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';

import { notifyError, notifySuccess } from './notify';

type UseStatusActionOptions = {
  isOnSale: boolean;
  withdraw: () => Promise<unknown>;
  restore: () => Promise<unknown>;
  onChanged: () => Promise<unknown>;
  describeError: (error: unknown) => string;
  messages: StatusActionMessages;
};

export const useStatusAction = ({
  isOnSale,
  withdraw,
  restore,
  onChanged,
  describeError,
  messages,
}: UseStatusActionOptions) => {
  const [isOpen, setIsOpen] = useState(false);
  const mutation = useMutation({
    mutationFn: () => (isOnSale ? withdraw() : restore()),
    onSuccess: async () => {
      notifySuccess(isOnSale ? messages.withdrawn : messages.restored);
      await onChanged();
      setIsOpen(false);
    },
    onError: (error) => notifyError(describeError(error)),
  });

  const handleOpenChange = (open: boolean): void => {
    if (mutation.isPending) return;
    mutation.reset();
    setIsOpen(open);
  };

  const handleConfirm = (): void => {
    mutation.mutate();
  };

  return {
    state: { isOpen, isPending: mutation.isPending },
    actions: { openChange: handleOpenChange, confirm: handleConfirm },
  };
};

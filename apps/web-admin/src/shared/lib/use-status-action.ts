'use client';

import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';

type UseStatusActionOptions = {
  isOnSale: boolean;
  withdraw: () => Promise<unknown>;
  restore: () => Promise<unknown>;
  onChanged: () => Promise<unknown>;
  describeError: (error: unknown) => string;
};

export const useStatusAction = ({
  isOnSale,
  withdraw,
  restore,
  onChanged,
  describeError,
}: UseStatusActionOptions) => {
  const [isOpen, setIsOpen] = useState(false);
  const mutation = useMutation({
    mutationFn: () => (isOnSale ? withdraw() : restore()),
    onSuccess: async () => {
      await onChanged();
      setIsOpen(false);
    },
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
    state: {
      isOpen,
      isPending: mutation.isPending,
      errorMessage: mutation.error ? describeError(mutation.error) : undefined,
    },
    actions: { openChange: handleOpenChange, confirm: handleConfirm },
  };
};

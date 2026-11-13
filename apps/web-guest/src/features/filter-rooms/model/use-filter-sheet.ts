import { useState } from 'react';

export const useFilterSheet = () => {
  const [isOpen, setIsOpen] = useState(false);

  return {
    state: { isOpen },
    actions: { open: () => setIsOpen(true), close: () => setIsOpen(false) },
  };
};

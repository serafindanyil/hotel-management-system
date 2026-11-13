import { useEffect, useRef } from 'react';

type DialogElementOptions = { isOpen: boolean };

export const useDialogElement = ({ isOpen }: DialogElementOptions) => {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (isOpen && !element.open) element.showModal();
    if (!isOpen && element.open) element.close();
  }, [isOpen]);

  return { ref };
};

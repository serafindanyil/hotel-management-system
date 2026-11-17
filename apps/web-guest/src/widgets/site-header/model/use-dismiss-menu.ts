import type { DismissMenuOptions } from '../types/site-header-props';

import { useEffect } from 'react';

const ESCAPE_KEY = 'Escape';

export const useDismissMenu = ({ isOpen, rootRef, triggerRef, onClose }: DismissMenuOptions) => {
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent): void => {
      const isInside = event.target instanceof Node && rootRef.current?.contains(event.target);
      if (!isInside) onClose();
    };

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== ESCAPE_KEY) return;
      onClose();
      triggerRef.current?.focus();
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, rootRef, triggerRef, onClose]);
};

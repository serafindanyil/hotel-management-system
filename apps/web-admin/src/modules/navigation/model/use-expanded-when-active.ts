import { useState } from 'react';

export const useExpandedWhenActive = (isActive: boolean) => {
  const [isOpen, setIsOpen] = useState(isActive);
  const [wasActive, setWasActive] = useState(isActive);

  if (isActive !== wasActive) {
    setWasActive(isActive);
    if (isActive) setIsOpen(true);
  }

  return { isOpen, setIsOpen };
};

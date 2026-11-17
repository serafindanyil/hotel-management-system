import { usePathname } from 'next/navigation';
import { useState } from 'react';

export const usePathScopedOpen = () => {
  const pathname = usePathname();
  const [openedAtPath, setOpenedAtPath] = useState<string | null>(null);
  const isOpen = openedAtPath === pathname;

  if (openedAtPath !== null && !isOpen) setOpenedAtPath(null);

  const handleToggle = (): void => setOpenedAtPath(isOpen ? null : pathname);
  const handleClose = (): void => setOpenedAtPath(null);

  return { isOpen, toggle: handleToggle, close: handleClose };
};

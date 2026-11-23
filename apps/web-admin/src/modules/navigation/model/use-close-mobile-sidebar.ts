import { useSidebar } from '@/shared/ui';

export const useCloseMobileSidebar = (): (() => void) => {
  const { isMobile, setOpenMobile } = useSidebar();

  return () => {
    if (isMobile) setOpenMobile(false);
  };
};

import { useEffect, useState, useSyncExternalStore } from 'react';

const subscribeToScroll = (onChange: () => void): (() => void) => {
  window.addEventListener('scroll', onChange, { passive: true });
  return () => window.removeEventListener('scroll', onChange);
};

const getServerSnapshot = (): boolean => false;

export const useIsScrolledPast = (thresholdPx: number): boolean =>
  useSyncExternalStore(subscribeToScroll, () => window.scrollY > thresholdPx, getServerSnapshot);

export const useHasScrolledOnPath = (pathname: string): boolean => {
  const [scrolledPath, setScrolledPath] = useState<string | null>(null);

  useEffect(() => {
    const markScrolledOnScroll = (): void => {
      if (window.scrollY > 0) setScrolledPath(pathname);
    };
    window.addEventListener('scroll', markScrolledOnScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', markScrolledOnScroll);
      setScrolledPath(null);
    };
  }, [pathname]);

  return scrolledPath === pathname;
};

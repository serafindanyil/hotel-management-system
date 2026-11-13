import { useSyncExternalStore } from 'react';

const subscribeToScroll = (onChange: () => void): (() => void) => {
  window.addEventListener('scroll', onChange, { passive: true });
  return () => window.removeEventListener('scroll', onChange);
};

const getServerSnapshot = (): boolean => false;

export const useIsScrolledPast = (thresholdPx: number): boolean =>
  useSyncExternalStore(subscribeToScroll, () => window.scrollY > thresholdPx, getServerSnapshot);

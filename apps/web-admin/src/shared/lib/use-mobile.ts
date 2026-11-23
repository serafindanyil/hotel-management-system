'use client';

import { useSyncExternalStore } from 'react';

const MOBILE_BREAKPOINT = 768;
const MOBILE_MEDIA_QUERY = `(max-width: ${MOBILE_BREAKPOINT - 1}px)`;

const getIsMobileSnapshot = () => window.innerWidth < MOBILE_BREAKPOINT;
const getServerIsMobileSnapshot = () => false;

const subscribeToMobileChanges = (onStoreChange: () => void) => {
  const mediaQueryList = window.matchMedia(MOBILE_MEDIA_QUERY);

  mediaQueryList.addEventListener('change', onStoreChange);

  return () => mediaQueryList.removeEventListener('change', onStoreChange);
};

export const useIsMobile = () =>
  useSyncExternalStore(subscribeToMobileChanges, getIsMobileSnapshot, getServerIsMobileSnapshot);

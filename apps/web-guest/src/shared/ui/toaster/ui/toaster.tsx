'use client';

import { Toaster as SonnerToaster } from 'sonner';

import { TOAST_CLASS_NAMES, TOAST_DURATION_MS } from '../config/toaster-config';

export const Toaster = () => (
  <SonnerToaster
    position="bottom-center"
    duration={TOAST_DURATION_MS}
    toastOptions={{ unstyled: true, classNames: TOAST_CLASS_NAMES }}
  />
);

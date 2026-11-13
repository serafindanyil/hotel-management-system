'use client';

import { Skeleton } from '@/shared/ui';

import { SITE_FOOTER_COPY } from '../config/site-footer-copy';
import { formatBookingNote, formatHoursLine } from '../lib/format-settings-lines';
import { usePublicSettings } from '../model/use-public-settings';

export const FooterSettings = () => {
  const { state } = usePublicSettings();
  if (state.isError) return null;
  if (!state.settings) {
    return (
      <div role="status" className="flex flex-col items-center gap-sm lg:items-start">
        <Skeleton className="h-4 w-56" />
        <Skeleton className="h-4 w-72" />
        <span className="sr-only">{SITE_FOOTER_COPY.settingsLoading}</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-xs text-body-sm">
      <p>{formatHoursLine(state.settings)}</p>
      <p>{formatBookingNote(state.settings)}</p>
    </div>
  );
};

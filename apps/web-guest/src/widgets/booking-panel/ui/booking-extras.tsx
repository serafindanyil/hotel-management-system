import type { ReactNode } from 'react';

import type { BookingExtrasProps } from '../types/booking-panel-props';

import { BOOKING_PANEL_COPY } from '../config/booking-panel-copy';
import { ExtrasGroups } from './extras-groups';
import { ExtrasSkeleton } from './extras-skeleton';
import { PanelError } from './panel-error';

const renderContent = ({
  services,
  selectedIds,
  onToggle,
  onRetry,
}: BookingExtrasProps): ReactNode => {
  if (services.isPending) return <ExtrasSkeleton />;
  if (services.isError) {
    return <PanelError message={BOOKING_PANEL_COPY.servicesError} onRetry={onRetry} />;
  }
  return <ExtrasGroups groups={services.groups} selectedIds={selectedIds} onToggle={onToggle} />;
};

export const BookingExtras = (props: BookingExtrasProps) => (
  <div className="flex flex-col gap-md border-t border-neutral-100 pt-md">
    <h3 className="text-title-md text-neutral-400">{BOOKING_PANEL_COPY.extrasHeading}</h3>
    {renderContent(props)}
  </div>
);

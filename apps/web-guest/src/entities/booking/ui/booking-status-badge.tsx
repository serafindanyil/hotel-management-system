import type { BookingStatusBadgeProps } from '../types/booking-props';

import { cn } from '@/shared/lib';
import { Badge, Icon } from '@/shared/ui';

import { BOOKING_STATUS_VIEWS } from '../config/booking-status-views';

export const BookingStatusBadge = ({ status, className }: BookingStatusBadgeProps) => {
  const view = BOOKING_STATUS_VIEWS[status];
  return (
    <Badge className={cn('gap-xs font-medium', view.className, className)}>
      <Icon name={view.icon} className={cn('size-4', view.iconClassName)} />
      <span>{view.label}</span>
    </Badge>
  );
};

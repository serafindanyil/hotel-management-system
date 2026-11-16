import type { BookingCategoryChipProps } from '../types/booking-props';

import { cn } from '@/shared/lib';
import { Badge } from '@/shared/ui';

import { BOOKING_CATEGORY_LABELS } from '../config/booking-category-labels';

export const BookingCategoryChip = ({ category, className }: BookingCategoryChipProps) => (
  <Badge className={cn('py-0.5', className)}>{BOOKING_CATEGORY_LABELS[category]}</Badge>
);

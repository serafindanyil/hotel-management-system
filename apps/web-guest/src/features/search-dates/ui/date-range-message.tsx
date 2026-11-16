import type { DateRangeMessageProps } from '../types/search-dates';

import { cn } from '@/shared/lib';
import { FieldMessage, Icon } from '@/shared/ui';

import { SEARCH_DATES_COPY as COPY } from '../config/search-dates-copy';

export const DateRangeMessage = ({ isInvalid, className }: DateRangeMessageProps) => (
  <FieldMessage className={cn('flex items-center gap-xs', className)}>
    {isInvalid && (
      <>
        <Icon name="error" className="size-4 shrink-0" />
        {COPY.dateRangeError}
      </>
    )}
  </FieldMessage>
);

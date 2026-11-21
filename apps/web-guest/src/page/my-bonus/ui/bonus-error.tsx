import type { BonusErrorProps } from '../types/my-bonus-page-types';

import { Alert, Button } from '@/shared/ui';

import { MY_BONUS_PAGE_COPY as COPY } from '../config/my-bonus-page-copy';

export const BonusError = ({ onRetry }: BonusErrorProps) => (
  <Alert variant="error" className="flex flex-col items-start gap-md p-lg">
    <p className="text-body-md">{COPY.error}</p>
    <Button onClick={onRetry}>{COPY.tryAgain}</Button>
  </Alert>
);

import type { PanelErrorProps } from '../types/booking-panel-props';

import { Alert, Button } from '@/shared/ui';

import { BOOKING_PANEL_COPY } from '../config/booking-panel-copy';

export const PanelError = ({ message, onRetry }: PanelErrorProps) => (
  <div className="flex flex-col gap-sm">
    <Alert variant="error">{message}</Alert>
    <Button variant="outline" onClick={onRetry}>
      {BOOKING_PANEL_COPY.tryAgain}
    </Button>
  </div>
);

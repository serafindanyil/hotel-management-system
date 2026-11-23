import type { OccupancyFigureCardProps } from '../types/report-ui-props';

import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui';

import { REPORTS_COPY } from '../config/reports-copy';
import { formatRate } from '../lib/format-rate';

export const OccupancyFigureCard = ({ title, rate, held, offered }: OccupancyFigureCardProps) => (
  <Card className="gap-3 py-4">
    <CardHeader>
      <CardTitle>{title}</CardTitle>
    </CardHeader>
    <CardContent className="grid gap-1">
      <p className="text-2xl font-semibold">{formatRate(rate)}</p>
      <p className="text-sm text-muted-foreground">
        {REPORTS_COPY.occupancy.figure({ held, offered })}
      </p>
    </CardContent>
  </Card>
);

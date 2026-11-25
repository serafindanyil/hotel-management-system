import type { ChartCardProps } from '@/shared/types';

import { cn } from '@/shared/lib';

import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from './card';
import { Spinner } from './spinner';

export const ChartCard = ({
  title,
  description,
  action,
  isLoading = false,
  emptyMessage,
  children,
}: ChartCardProps) => (
  <Card className="@container/card">
    <CardHeader>
      <CardTitle>{title}</CardTitle>
      <CardDescription>{description}</CardDescription>
      {action !== undefined && <CardAction>{action}</CardAction>}
    </CardHeader>
    <CardContent className="px-2 sm:px-6">
      <div className="relative h-62.5" aria-busy={isLoading}>
        <div className={cn('h-full', isLoading && 'opacity-40 transition-opacity')}>{children}</div>
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <Spinner className="size-6" />
          </div>
        )}
        {emptyMessage !== undefined && (
          <div
            data-slot="chart-empty"
            className="absolute inset-0 flex items-center justify-center p-4 text-center text-muted-foreground"
          >
            {emptyMessage}
          </div>
        )}
      </div>
    </CardContent>
  </Card>
);

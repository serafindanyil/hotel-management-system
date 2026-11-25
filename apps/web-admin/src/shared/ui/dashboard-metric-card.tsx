import Link from 'next/link';

import type { DashboardMetricCardProps } from '@/shared/types';

import { cn } from '@/shared/lib';

import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from './card';
import { MetricChangeBadge } from './metric-change-badge';
import { MetricTrendLine } from './metric-trend-line';
import { Spinner } from './spinner';

const LINK_CLASS =
  'block rounded-xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50';

export const DashboardMetricCard = ({
  description,
  value,
  footerDescription,
  change,
  href,
  isLoading = false,
}: DashboardMetricCardProps) => {
  const card = (
    <Card
      className={cn(
        '@container/card bg-gradient-to-t from-primary/5 to-card shadow-xs',
        href !== undefined && 'transition-colors hover:border-ring/50',
      )}
    >
      <CardHeader>
        <CardDescription>{description}</CardDescription>
        <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
          <span className="inline-flex h-9 min-w-12 items-center">
            {isLoading ? <Spinner className="size-6" /> : value}
          </span>
        </CardTitle>
        {change !== undefined && (
          <CardAction>
            <MetricChangeBadge change={change} isLoading={isLoading} />
          </CardAction>
        )}
      </CardHeader>
      <CardFooter className="flex-col items-start gap-1.5 text-sm">
        {change !== undefined && <MetricTrendLine trend={change.trend} isLoading={isLoading} />}
        <p className="text-muted-foreground">{footerDescription}</p>
      </CardFooter>
    </Card>
  );

  if (href === undefined) return card;

  return (
    <Link href={href} className={LINK_CLASS}>
      {card}
    </Link>
  );
};

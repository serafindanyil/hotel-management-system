'use client';

import dynamic from 'next/dynamic';

import { ChartCard, ErrorBoundary } from '@/shared/ui';

import { DASHBOARD_COPY } from '../config/dashboard-copy';
import { CountCards } from './count-cards';
import { DashboardCardSlot } from './dashboard-card-slot';
import { OccupancyCard } from './occupancy-card';
import { RevenueCard } from './revenue-card';
import { TrendCardLoadError } from './trend-card-load-error';

const { trend: copy } = DASHBOARD_COPY;

const TrendCard = dynamic(() => import('./trend-card').then((module) => module.TrendCard), {
  ssr: false,
  loading: () => <ChartCard title={copy.title} description={copy.description} isLoading />,
});

const renderTrendCardError = () => <TrendCardLoadError />;

export const DashboardView = () => (
  <div className="grid gap-6">
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <CountCards />
    </div>
    <div className="grid gap-4 md:grid-cols-2">
      <OccupancyCard />
      <RevenueCard />
    </div>
    <DashboardCardSlot card="trend">
      <ErrorBoundary fallback={renderTrendCardError}>
        <TrendCard />
      </ErrorBoundary>
    </DashboardCardSlot>
  </div>
);

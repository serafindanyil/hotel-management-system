import dynamic from 'next/dynamic';

import type { OccupancyReportBodyProps } from '../types/report-ui-props';

import { ROOM_CATEGORY_LABELS } from '@/shared/config';
import { ChartCard, SectionCard } from '@/shared/ui';

import { REPORTS_COPY } from '../config/reports-copy';
import { OccupancyDayTable } from './occupancy-day-table';
import { OccupancyFigureCard } from './occupancy-figure-card';

const { occupancy: copy } = REPORTS_COPY;

const OccupancyChart = dynamic(
  () => import('./occupancy-chart').then((module) => module.OccupancyChart),
  {
    ssr: false,
    loading: () => (
      <ChartCard title={copy.chartTitle} description={copy.chartDescription} isLoading />
    ),
  },
);

export const OccupancyReportBody = ({ report, isRefreshing }: OccupancyReportBodyProps) => (
  <>
    <section
      aria-label={copy.categoriesHeading}
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
    >
      <OccupancyFigureCard
        title={copy.overallTitle}
        rate={report.overall.rate}
        held={report.overall.roomNightsHeld}
        offered={report.overall.roomNightsOffered}
      />
      {report.byCategory.map((figures) => (
        <OccupancyFigureCard
          key={figures.category}
          title={ROOM_CATEGORY_LABELS[figures.category]}
          rate={figures.rate}
          held={figures.roomNightsHeld}
          offered={figures.roomNightsOffered}
        />
      ))}
    </section>
    <OccupancyChart
      days={report.byDay}
      isRefreshing={isRefreshing}
      isEmpty={report.overall.roomNightsHeld === 0}
    />
    <SectionCard title={copy.tableHeading}>
      <OccupancyDayTable days={report.byDay} />
    </SectionCard>
  </>
);

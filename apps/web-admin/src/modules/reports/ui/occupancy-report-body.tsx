import dynamic from 'next/dynamic';

import type { OccupancyReportBodyProps } from '../types/report-ui-props';

import { ROOM_CATEGORY_LABELS } from '@/shared/config';

import { REPORTS_COPY } from '../config/reports-copy';
import { ChartPlaceholder } from './chart-placeholder';
import { OccupancyDayTable } from './occupancy-day-table';
import { OccupancyFigureCard } from './occupancy-figure-card';
import { ReportSection } from './report-section';

const OccupancyChart = dynamic(
  () => import('./occupancy-chart').then((module) => module.OccupancyChart),
  { ssr: false, loading: () => <ChartPlaceholder /> },
);

const { occupancy: copy } = REPORTS_COPY;

export const OccupancyReportBody = ({ report }: OccupancyReportBodyProps) => (
  <>
    {report.overall.roomNightsHeld === 0 && <p className="text-muted-foreground">{copy.empty}</p>}
    <ReportSection heading={copy.categoriesHeading}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
      </div>
    </ReportSection>
    <ReportSection heading={copy.chartHeading}>
      <OccupancyChart days={report.byDay} />
    </ReportSection>
    <ReportSection heading={copy.tableHeading}>
      <OccupancyDayTable days={report.byDay} />
    </ReportSection>
  </>
);

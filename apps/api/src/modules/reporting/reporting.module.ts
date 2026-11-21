import { Module } from '@nestjs/common';

import { CategoryPopularityReport } from './application/category-popularity-report.js';
import { OccupancyReport } from './application/occupancy-report.js';
import { RegularClientsReport } from './application/regular-clients-report.js';
import { ReportQueries } from './application/report-queries.js';
import { RevenueReport } from './application/revenue-report.js';
import { PrismaReportQueries } from './infrastructure/prisma-report-queries.js';
import { ReportsController } from './presentation/reports.controller.js';

@Module({
  controllers: [ReportsController],
  providers: [
    OccupancyReport,
    CategoryPopularityReport,
    RevenueReport,
    RegularClientsReport,
    { provide: ReportQueries, useClass: PrismaReportQueries },
  ],
})
export class ReportingModule {}

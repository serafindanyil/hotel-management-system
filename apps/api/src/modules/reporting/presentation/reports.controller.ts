import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiForbiddenResponse,
  ApiOkResponse,
  ApiServiceUnavailableResponse,
  ApiUnauthorizedResponse,
  ApiUnprocessableEntityResponse,
} from '@nestjs/swagger';

import { ManagerOnly } from '../../identity/index.js';

import { CategoryPopularityReport } from '../application/category-popularity-report.js';
import { DateRange } from '../application/date-range.js';
import { OccupancyReport } from '../application/occupancy-report.js';
import { MAX_REPORT_RANGE_DAYS } from '../application/range-report.js';
import { RegularClientsReport } from '../application/regular-clients-report.js';
import { RevenueReport } from '../application/revenue-report.js';
import { CategoryPopularityResponse } from './category-popularity.response.js';
import { MonthlyRevenueResponse } from './monthly-revenue.response.js';
import { OccupancyReportResponse } from './occupancy.response.js';
import { RegularClientResponse } from './regular-client.response.js';
import { ReportRangeQuery } from './report-range.query.js';
import {
  toCategoryPopularityResponse,
  toMonthlyRevenueResponse,
  toOccupancyResponse,
  toRegularClientResponse,
} from './report-response.mapper.js';
import { RevenueQuery } from './revenue.query.js';

import { CalendarDate } from '../../../shared/calendar-date.js';
import { errorReply } from '../../../shared/error-reply.js';

const RANGE_REJECTED = errorReply(
  `The range ends before it starts or covers more than ${MAX_REPORT_RANGE_DAYS} days.`,
);

const toRange = (query: ReportRangeQuery): DateRange =>
  new DateRange(CalendarDate.parse(query.from), CalendarDate.parse(query.to));

@Controller('reports')
@ApiBearerAuth()
export class ReportsController {
  constructor(
    private readonly occupancyReport: OccupancyReport,
    private readonly popularityReport: CategoryPopularityReport,
    private readonly revenueReport: RevenueReport,
    private readonly regularClientsReport: RegularClientsReport,
  ) {}

  @Get('occupancy')
  @ManagerOnly()
  @ApiOkResponse({
    type: OccupancyReportResponse,
    description:
      'Room nights held and offered with their rate for the range, overall, per category and per day. Only rooms on sale now count.',
  })
  @ApiBadRequestResponse(errorReply('A date is missing or is not a real date written YYYY-MM-DD.'))
  @ApiUnauthorizedResponse(errorReply('Missing or invalid token, or the user is not synced.'))
  @ApiForbiddenResponse(errorReply('The caller is not a manager.'))
  @ApiUnprocessableEntityResponse(RANGE_REJECTED)
  @ApiServiceUnavailableResponse(errorReply('Firebase signing keys are unreachable.'))
  async occupancy(@Query() query: ReportRangeQuery): Promise<OccupancyReportResponse> {
    return toOccupancyResponse(await this.occupancyReport.generate(toRange(query)));
  }

  @Get('category-popularity')
  @ManagerOnly()
  @ApiOkResponse({
    type: CategoryPopularityResponse,
    isArray: true,
    description:
      'Bookings and nights per room category for the stays that check in within the range; all three categories are listed.',
  })
  @ApiBadRequestResponse(errorReply('A date is missing or is not a real date written YYYY-MM-DD.'))
  @ApiUnauthorizedResponse(errorReply('Missing or invalid token, or the user is not synced.'))
  @ApiForbiddenResponse(errorReply('The caller is not a manager.'))
  @ApiUnprocessableEntityResponse(RANGE_REJECTED)
  @ApiServiceUnavailableResponse(errorReply('Firebase signing keys are unreachable.'))
  async categoryPopularity(@Query() query: ReportRangeQuery): Promise<CategoryPopularityResponse[]> {
    return toCategoryPopularityResponse(await this.popularityReport.generate(toRange(query)));
  }

  @Get('revenue')
  @ManagerOnly()
  @ApiOkResponse({
    type: MonthlyRevenueResponse,
    isArray: true,
    description:
      'The totals of the bookings checked out in each month of the year, months in the hotel time zone; all twelve months are listed.',
  })
  @ApiBadRequestResponse(errorReply('The year is missing or is not a whole number from 2000 to 2100.'))
  @ApiUnauthorizedResponse(errorReply('Missing or invalid token, or the user is not synced.'))
  @ApiForbiddenResponse(errorReply('The caller is not a manager.'))
  @ApiServiceUnavailableResponse(errorReply('Firebase signing keys are unreachable.'))
  async revenue(@Query() query: RevenueQuery): Promise<MonthlyRevenueResponse[]> {
    return toMonthlyRevenueResponse(await this.revenueReport.generate({ year: query.year }));
  }

  @Get('regular-clients')
  @ManagerOnly()
  @ApiOkResponse({
    type: RegularClientResponse,
    isArray: true,
    description:
      'Registered guests with three or more checked-out bookings, most stays first, then highest spending.',
  })
  @ApiUnauthorizedResponse(errorReply('Missing or invalid token, or the user is not synced.'))
  @ApiForbiddenResponse(errorReply('The caller is not a manager.'))
  @ApiServiceUnavailableResponse(errorReply('Firebase signing keys are unreachable.'))
  async regularClients(): Promise<RegularClientResponse[]> {
    return toRegularClientResponse(await this.regularClientsReport.generate());
  }
}

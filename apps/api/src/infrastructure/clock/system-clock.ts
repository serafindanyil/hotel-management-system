import type { EnvironmentVariables } from '../../config/environment-variables.js';

import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import { CalendarDate } from '../../shared/calendar-date.js';
import { Clock } from '../../shared/clock.js';

const DEFAULT_HOTEL_TIME_ZONE = 'Europe/Kyiv';

@Injectable()
export class SystemClock extends Clock {
  readonly timeZone: string;

  constructor(config: ConfigService<EnvironmentVariables, true>) {
    super();
    this.timeZone = config.get('HOTEL_TIME_ZONE', { infer: true }) ?? DEFAULT_HOTEL_TIME_ZONE;
  }

  now(): Date {
    return new Date();
  }

  today(): CalendarDate {
    const text = new Intl.DateTimeFormat('en-CA', {
      timeZone: this.timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(this.now());
    return CalendarDate.parse(text);
  }
}

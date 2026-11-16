import type { BookingStayMomentProps } from '../types/booking-props';

import { formatWeekdayDate, formatWeekdayDateYear } from '@/shared/lib';

export const BookingStayMoment = ({ isoDate, time, prefix }: BookingStayMomentProps) => (
  <>
    <span className="sm:hidden">{`${formatWeekdayDateYear(isoDate)}, ${prefix} ${time}`}</span>
    <span className="hidden sm:inline">{`${formatWeekdayDate(isoDate)}, ${time}`}</span>
  </>
);

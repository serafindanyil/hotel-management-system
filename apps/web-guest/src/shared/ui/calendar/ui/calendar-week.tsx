import type { WeekProps } from 'react-day-picker';

import { Week } from 'react-day-picker';

// The table is laid out as blocks and grids, which drops its implicit row role.
export const CalendarWeek = (props: WeekProps) => <Week {...props} role="row" />;

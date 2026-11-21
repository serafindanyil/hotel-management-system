'use client';

import type { RevenueYearPickerProps } from '../types/report-ui-props';

import { Label, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui';

import { REPORTS_COPY } from '../config/reports-copy';
import { buildYearOptions } from '../lib/build-year-options';

const YEAR_SELECT_ID = 'report-year';

export const RevenueYearPicker = ({ year, onChange }: RevenueYearPickerProps) => (
  <div className="grid gap-2">
    <Label htmlFor={YEAR_SELECT_ID}>{REPORTS_COPY.revenue.yearLabel}</Label>
    <Select value={String(year)} onValueChange={(value) => onChange(Number(value))}>
      <SelectTrigger id={YEAR_SELECT_ID}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {buildYearOptions(year).map((option) => (
          <SelectItem key={option} value={String(option)}>
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  </div>
);

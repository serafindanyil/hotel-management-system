'use client';

import type { FormEvent } from 'react';
import type { ReportRangeFormProps } from '../types/report-ui-props';

import { useState } from 'react';

import { Button, FieldErrorSlot, Input, Label } from '@/shared/ui';

import { MAX_DATE_INPUT } from '../config/report-rules';
import { REPORTS_COPY } from '../config/reports-copy';

const FROM_INPUT_ID = 'report-from';
const TO_INPUT_ID = 'report-to';
const ERROR_ID = 'report-range-error';

export const ReportRangeForm = ({ from, to, error, onApply }: ReportRangeFormProps) => {
  const [draft, setDraft] = useState({ from, to });

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    onApply(draft.from, draft.to);
  };

  const errorProps = {
    'aria-invalid': error !== undefined,
    'aria-describedby': error === undefined ? undefined : ERROR_ID,
  };

  return (
    <form aria-label={REPORTS_COPY.rangeLabel} onSubmit={handleSubmit} className="grid gap-1">
      <div className="flex flex-wrap items-end gap-4">
        <div className="grid gap-2">
          <Label htmlFor={FROM_INPUT_ID}>{REPORTS_COPY.fromLabel}</Label>
          <Input
            id={FROM_INPUT_ID}
            type="date"
            required
            max={MAX_DATE_INPUT}
            value={draft.from}
            onChange={(event) => setDraft({ ...draft, from: event.target.value })}
            {...errorProps}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor={TO_INPUT_ID}>{REPORTS_COPY.toLabel}</Label>
          <Input
            id={TO_INPUT_ID}
            type="date"
            required
            max={MAX_DATE_INPUT}
            value={draft.to}
            onChange={(event) => setDraft({ ...draft, to: event.target.value })}
            {...errorProps}
          />
        </div>
        <Button type="submit">{REPORTS_COPY.apply}</Button>
      </div>
      <FieldErrorSlot id={ERROR_ID} message={error} />
    </form>
  );
};

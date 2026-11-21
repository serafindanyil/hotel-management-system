import type { ExtendStayDialogProps } from '../types/extend-booking';

import { formatWeekdayDateYear } from '@/shared/lib';
import {
  Button,
  CalendarGrid,
  CalendarMonthArrows,
  Dialog,
  FieldMessage,
  formatMonthTitle,
} from '@/shared/ui';

import { EXTEND_BOOKING_COPY as COPY } from '../config/extend-booking-copy';
import { ExtendPriceLines } from './extend-price-lines';

export const ExtendStayDialog = ({ currentCheckOut, state, actions }: ExtendStayDialogProps) => (
  <Dialog isOpen={state.isOpen} title={COPY.dialogTitle} onClose={actions.handleClose}>
    <p className="text-body-md text-neutral-400">
      <span className="text-neutral-300">{COPY.currentCheckOut}</span>{' '}
      {formatWeekdayDateYear(currentCheckOut)}
    </p>
    {state.isLimitReached ? (
      <p className="text-body-md text-neutral-400">{COPY.maxNights}</p>
    ) : (
      <div role="group" aria-label={COPY.newCheckOutLabel} className="flex flex-col gap-sm">
        <p className="flex min-h-6 items-center justify-between gap-sm text-label-md text-neutral-400">
          {COPY.newCheckOutLabel}
          <span className="text-body-md text-neutral-300">
            {state.pickedDate ? formatWeekdayDateYear(state.pickedDate) : COPY.pickPlaceholder}
          </span>
        </p>
        <div className="flex items-center justify-between">
          <span className="text-label-md text-neutral-400">
            {formatMonthTitle(state.viewedMonth)}
          </span>
          <CalendarMonthArrows
            isPreviousDisabled={state.isPreviousDisabled}
            isNextDisabled={state.isNextDisabled}
            onShift={actions.handleMonthShift}
          />
        </div>
        <CalendarGrid
          {...state.dayRules}
          viewedMonth={state.viewedMonth}
          monthLimits={state.monthLimits}
          onDayClick={actions.handleDayPick}
          onMonthShift={actions.handleMonthShift}
        />
      </div>
    )}
    <ExtendPriceLines summary={state.summary} isLoading={state.isQuoting} />
    <FieldMessage role="alert">{state.notice?.message}</FieldMessage>
    <div className="flex flex-col-reverse gap-sm sm:flex-row sm:justify-end">
      <Button type="button" variant="secondary" onClick={actions.handleClose}>
        {COPY.keep}
      </Button>
      <Button
        type="button"
        isLoading={state.isPending}
        disabled={!state.canConfirm}
        onClick={actions.handleConfirm}
      >
        {state.isPending ? COPY.confirming : COPY.confirm}
      </Button>
    </div>
  </Dialog>
);

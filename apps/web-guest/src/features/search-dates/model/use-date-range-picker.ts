import type {
  DateRangePickerController,
  DateRangePickerOptions,
  DateStep,
  PanelPlacement,
} from '../types/date-range-picker';
import type { SearchDates } from '../types/search-dates';
import type { ViewedMonth } from '@/shared/ui';

import { useCallback, useEffect, useLayoutEffect, useState } from 'react';

import { getHotelToday } from '@/shared/lib';
import { shiftViewedMonth, toViewedMonth } from '@/shared/ui';

import { applyDayPick } from '../lib/apply-day-pick';
import { resolveOpeningStep } from '../lib/resolve-opening-step';
import { resolvePanelPlacement } from '../lib/resolve-panel-placement';
import { resolveViewedMonth } from '../lib/viewed-month';

const EMPTY_DATES: SearchDates = { checkIn: '', checkOut: '' };
const ESCAPE_KEY = 'Escape';

export const useDateRangePicker = ({
  dates,
  onChange,
  refs: { rootRef, fieldRef, panelRef },
}: DateRangePickerOptions): DateRangePickerController => {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<DateStep>('checkIn');
  const [today, setToday] = useState(getHotelToday);
  const [viewedMonth, setViewedMonth] = useState<ViewedMonth>(() => toViewedMonth(getHotelToday()));
  const [isMonthViewOpen, setIsMonthViewOpen] = useState(false);
  const [placement, setPlacement] = useState<PanelPlacement>('below');

  const focusField = useCallback((): void => {
    fieldRef.current?.focus();
  }, [fieldRef]);

  const placePanel = useCallback((shouldReveal: boolean): void => {
    const panel = panelRef.current;
    const field = panel?.offsetParent;
    if (!panel || !field) return;

    const { top, bottom } = field.getBoundingClientRect();
    const { marginTop, marginBottom } = getComputedStyle(panel);
    const gap = Math.max(parseFloat(marginTop), parseFloat(marginBottom));
    const fit = resolvePanelPlacement({
      above: top - gap,
      below: document.documentElement.clientHeight - bottom - gap,
      panelHeight: panel.offsetHeight,
    });
    setPlacement(fit.placement);
    if (fit.isCut && shouldReveal) panel.scrollIntoView({ block: 'nearest' });
  }, [panelRef]);

  useLayoutEffect(() => {
    if (!isOpen) return;

    const handleResize = (): void => placePanel(true);
    const handleScroll = (): void => placePanel(false);

    placePanel(true);
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, { capture: true, passive: true });
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll, { capture: true });
    };
  }, [isOpen, step, placePanel]);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent): void => {
      const isInside = event.target instanceof Node && rootRef.current?.contains(event.target);
      if (!isInside) setIsOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== ESCAPE_KEY) return;
      if (isMonthViewOpen) {
        setIsMonthViewOpen(false);
        return;
      }
      setIsOpen(false);
      focusField();
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, isMonthViewOpen, focusField, rootRef]);

  const handleFieldClick = (): void => {
    if (isOpen) {
      setIsOpen(false);
      return;
    }
    const todayIso = getHotelToday();
    const openingStep = resolveOpeningStep(dates);
    setToday(todayIso);
    setStep(openingStep);
    setViewedMonth(resolveViewedMonth(dates, openingStep, todayIso));
    setIsMonthViewOpen(false);
    setIsOpen(true);
    focusField();
  };

  const handleDayClick = (iso: string): void => {
    const result = applyDayPick(step, dates, iso);
    onChange(result.dates);
    if (result.isComplete) {
      setIsOpen(false);
      focusField();
      return;
    }
    if (result.nextStep === step) return;
    setStep(result.nextStep);
    focusField();
  };

  const handleMonthShift = (delta: number): void =>
    setViewedMonth((previous) => shiftViewedMonth(previous, delta));

  const handleMonthViewToggle = (): void => setIsMonthViewOpen((previous) => !previous);

  const handleMonthPick = (month: ViewedMonth): void => {
    setViewedMonth(month);
    setIsMonthViewOpen(false);
  };

  const handleClear = (): void => {
    onChange(EMPTY_DATES);
    setStep('checkIn');
    focusField();
  };

  const handleToday = (): void => {
    const todayIso = getHotelToday();
    setToday(todayIso);
    onChange({ checkIn: todayIso, checkOut: '' });
    setStep('checkOut');
    setViewedMonth(toViewedMonth(todayIso));
    focusField();
  };

  return {
    state: { isOpen, step, today, viewedMonth, isMonthViewOpen, placement },
    actions: {
      handleFieldClick,
      handleDayClick,
      handleMonthShift,
      handleMonthViewToggle,
      handleMonthPick,
      handleClear,
      handleToday,
    },
  };
};

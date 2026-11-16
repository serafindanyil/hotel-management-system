import type {
  DateRangePickerController,
  DateRangePickerOptions,
  DateStep,
  PanelPlacement,
  ViewedMonth,
} from '../types/date-range-picker';
import type { SearchDates } from '../types/search-dates';

import { useCallback, useEffect, useLayoutEffect, useState } from 'react';

import { applyDayPick } from '../lib/apply-day-pick';
import { resolvePanelPlacement } from '../lib/resolve-panel-placement';
import { getTodayIso } from '../lib/to-iso-date';
import { resolveViewedMonth, shiftViewedMonth, toViewedMonth } from '../lib/viewed-month';

const EMPTY_DATES: SearchDates = { checkIn: '', checkOut: '' };
const ESCAPE_KEY = 'Escape';

export const useDateRangePicker = ({
  dates,
  onChange,
  refs: { rootRef, checkInRef, checkOutRef, panelRef },
}: DateRangePickerOptions): DateRangePickerController => {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<DateStep>('checkIn');
  const [today, setToday] = useState(getTodayIso);
  const [viewedMonth, setViewedMonth] = useState<ViewedMonth>(() => toViewedMonth(getTodayIso()));
  const [isMonthViewOpen, setIsMonthViewOpen] = useState(false);
  const [placement, setPlacement] = useState<PanelPlacement>('below');

  const focusField = useCallback((target: DateStep): void => {
    const fieldRefs = { checkIn: checkInRef, checkOut: checkOutRef };
    fieldRefs[target].current?.focus();
  }, [checkInRef, checkOutRef]);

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
      focusField(step);
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, isMonthViewOpen, step, focusField, rootRef]);

  const handleFieldClick = (target: DateStep): void => {
    if (isOpen && step === target) {
      setIsOpen(false);
      return;
    }
    const todayIso = getTodayIso();
    setToday(todayIso);
    setStep(target);
    setViewedMonth(resolveViewedMonth(dates, target, todayIso));
    setIsMonthViewOpen(false);
    setIsOpen(true);
    focusField(target);
  };

  const handleDayClick = (iso: string): void => {
    const result = applyDayPick(step, dates, iso);
    onChange(result.dates);
    if (result.isComplete) {
      setIsOpen(false);
      focusField(result.nextStep);
      return;
    }
    if (result.nextStep === step) return;
    setStep(result.nextStep);
    focusField(result.nextStep);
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
    focusField('checkIn');
  };

  const handleToday = (): void => {
    const todayIso = getTodayIso();
    setToday(todayIso);
    onChange({ checkIn: todayIso, checkOut: '' });
    setStep('checkOut');
    setViewedMonth(toViewedMonth(todayIso));
    focusField('checkOut');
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

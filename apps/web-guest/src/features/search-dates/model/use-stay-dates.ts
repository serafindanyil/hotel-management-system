'use client';

import type { SearchDates } from '../types/search-dates';

import { useEffect } from 'react';

import { STAY_DATES_STORAGE_KEY } from '../config/search-dates-config';
import { useStayDatesStore } from './stay-dates-store';

const hasAnyDate = ({ checkIn, checkOut }: SearchDates): boolean => checkIn !== '' || checkOut !== '';

export const useStayDates = (preferredDates?: SearchDates) => {
  const dates = useStayDatesStore((store) => store.dates);
  const setDates = useStayDatesStore((store) => store.setDates);
  const preferredCheckIn = preferredDates?.checkIn ?? '';
  const preferredCheckOut = preferredDates?.checkOut ?? '';

  useEffect(() => {
    const preferred = { checkIn: preferredCheckIn, checkOut: preferredCheckOut };
    void Promise.resolve(useStayDatesStore.persist.rehydrate()).then(() => {
      if (hasAnyDate(preferred)) useStayDatesStore.getState().setDates(preferred);
    });
  }, [preferredCheckIn, preferredCheckOut]);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STAY_DATES_STORAGE_KEY) void useStayDatesStore.persist.rehydrate();
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  return { dates, setDates };
};

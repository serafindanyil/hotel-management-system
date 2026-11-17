import type { StayDatesState } from '../types/search-dates';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { STAY_DATES_STORAGE_KEY } from '../config/search-dates-config';
import { sanitizeStayDates } from '../lib/sanitize-stay-dates';
import { getTodayIso } from '../lib/to-iso-date';

const EMPTY_DATES = { checkIn: '', checkOut: '' };

const hasStoredDates = (persisted: unknown): persisted is { dates: unknown } =>
  typeof persisted === 'object' && persisted !== null && 'dates' in persisted;

export const useStayDatesStore = create<StayDatesState>()(
  persist(
    (set) => ({
      dates: EMPTY_DATES,
      setDates: (dates) => set({ dates }),
    }),
    {
      name: STAY_DATES_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: ({ dates }) => ({ dates }),
      merge: (persisted, current) =>
        hasStoredDates(persisted)
          ? { ...current, dates: sanitizeStayDates(persisted.dates, getTodayIso()) }
          : current,
    },
  ),
);

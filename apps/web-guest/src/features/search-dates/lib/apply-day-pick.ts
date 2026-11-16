import type { DateStep, DayPickResult } from '../types/date-range-picker';
import type { SearchDates } from '../types/search-dates';

export const applyDayPick = (step: DateStep, dates: SearchDates, iso: string): DayPickResult => {
  if (step === 'checkIn') {
    const checkOut = dates.checkOut > iso ? dates.checkOut : '';
    return { dates: { checkIn: iso, checkOut }, nextStep: 'checkOut', isComplete: false };
  }
  if (dates.checkIn === '' || iso <= dates.checkIn) {
    return { dates: { checkIn: iso, checkOut: '' }, nextStep: 'checkOut', isComplete: false };
  }
  return { dates: { ...dates, checkOut: iso }, nextStep: 'checkOut', isComplete: true };
};

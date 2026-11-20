import type { ChoiceParams } from '../types/booking-panel-props';

import { z } from 'zod';

import {
  CHOICE_PARAMS,
  MAX_SERVICE_IDS,
  MIN_GUESTS,
  SERVICE_ID_SEPARATOR,
} from '../config/booking-panel-config';

const readParam = (params: ChoiceParams, name: string): string => params.get(name) ?? '';

const isServiceId = (value: string): boolean => z.uuid().safeParse(value).success;

export const parseInitialGuests = (params: ChoiceParams, capacity: number): number => {
  const guests = Number(readParam(params, CHOICE_PARAMS.guests));
  return Number.isInteger(guests) && guests >= MIN_GUESTS && guests <= capacity
    ? guests
    : MIN_GUESTS;
};

export const parseInitialServiceIds = (params: ChoiceParams): readonly string[] => {
  const ids = readParam(params, CHOICE_PARAMS.services)
    .split(SERVICE_ID_SEPARATOR)
    .filter(isServiceId);
  return [...new Set(ids)].slice(0, MAX_SERVICE_IDS);
};

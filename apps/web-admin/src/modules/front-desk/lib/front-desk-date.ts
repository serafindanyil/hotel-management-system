import { ROUTES } from '@/shared/config';

import { FRONT_DESK_DATE_PARAM } from '../config/front-desk-rules';

export const buildFrontDeskRoute = (date: string): string =>
  `${ROUTES.frontDesk}?${FRONT_DESK_DATE_PARAM}=${date}`;

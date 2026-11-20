import { buildPathWithReturn } from '@/features/auth';
import { ROUTES } from '@/shared/config';

import { CHOICE_PARAMS, SERVICE_ID_SEPARATOR } from '../config/booking-panel-config';

type BuildSignInHrefOptions = { roomId: string; guests: number; serviceIds: readonly string[] };

export const buildSignInHref = ({ roomId, guests, serviceIds }: BuildSignInHrefOptions): string => {
  const query = [`${CHOICE_PARAMS.guests}=${guests}`];
  if (serviceIds.length > 0) {
    query.push(`${CHOICE_PARAMS.services}=${serviceIds.join(SERVICE_ID_SEPARATOR)}`);
  }
  return buildPathWithReturn(ROUTES.signIn, `${ROUTES.roomDetails(roomId)}?${query.join('&')}`);
};

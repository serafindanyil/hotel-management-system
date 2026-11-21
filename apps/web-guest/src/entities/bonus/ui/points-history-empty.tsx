import { ROUTES } from '@/shared/config';
import { Icon, LinkButton } from '@/shared/ui';

import { BONUS_COPY } from '../config/bonus-copy';

export const PointsHistoryEmpty = () => (
  <section
    aria-label={BONUS_COPY.historyHeading}
    className="flex flex-col items-center gap-md border border-neutral-100 bg-surface-100 p-xl text-center"
  >
    <Icon name="gift" className="size-12 text-primary-300" />
    <p className="max-w-prose text-body-lg text-neutral-300">{BONUS_COPY.empty}</p>
    <LinkButton href={ROUTES.rooms}>{BONUS_COPY.findRoom}</LinkButton>
  </section>
);

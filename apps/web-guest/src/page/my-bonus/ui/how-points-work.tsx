import type { HowPointsWorkProps } from '../types/my-bonus-page-types';

import { Icon } from '@/shared/ui';

import { MY_BONUS_PAGE_COPY as COPY, STATIC_POINTS_RULES } from '../config/my-bonus-page-copy';
import { RateRule } from './rate-rule';

export const HowPointsWork = ({ rule }: HowPointsWorkProps) => (
  <section
    aria-labelledby="how-points-work-heading"
    className="flex flex-col justify-center gap-md bg-secondary-100 p-lg lg:p-xl"
  >
    <h2 id="how-points-work-heading" className="text-headline-sm font-medium text-neutral-400">
      {COPY.howHeading}
    </h2>
    <ul className="flex flex-col gap-sm text-body-md text-neutral-400">
      <RateRule rule={rule} />
      {STATIC_POINTS_RULES.map(({ icon, text }) => (
        <li key={text} className="flex items-start gap-sm">
          <Icon name={icon} className="mt-0.5 size-5 shrink-0 text-primary-300" />
          <span>{text}</span>
        </li>
      ))}
    </ul>
  </section>
);

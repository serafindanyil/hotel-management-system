import {
  ADDITIONAL_SERVICE_KINDS,
  ADDITIONAL_SERVICE_LABELS,
  ADDITIONAL_SERVICE_TEASERS,
} from '@/entities/additional-service';

import { EXTRA_ICONS, LANDING_PAGE_COPY as COPY } from '../config/landing-page-copy';
import { LandingIcon } from './landing-icon';

const PANEL_CLASS =
  'flex aspect-square items-center justify-center bg-linear-to-br from-primary-500 to-neutral-500 text-primary-200';

export const ExtrasSection = () => (
  <section className="bg-dark-100 py-2xl">
    <div className="mx-auto grid max-w-container items-center gap-lg px-margin-sm lg:grid-cols-12 lg:gap-gutter lg:px-margin">
      <div className="flex flex-col gap-lg lg:col-span-5">
        <h2 className="text-headline-md-sm text-surface-100 lg:text-headline-md">
          {COPY.extrasTitle}
        </h2>
        <ul className="flex flex-col gap-md">
          {ADDITIONAL_SERVICE_KINDS.map((kind) => (
            <li key={kind} className="flex items-start gap-md">
              <LandingIcon
                name={EXTRA_ICONS[kind]}
                className="mt-0.5 size-7 shrink-0 text-primary-100"
              />
              <div className="flex flex-col gap-xs">
                <h3 className="text-headline-sm text-secondary-100">
                  {ADDITIONAL_SERVICE_LABELS[kind]}
                </h3>
                <p className="text-body-lg text-neutral-200 lg:text-title-md">
                  {ADDITIONAL_SERVICE_TEASERS[kind]}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className="inline-flex items-center gap-sm text-body-lg text-secondary-100">
          <LandingIcon name="info" className="size-5 shrink-0 text-primary-100" />
          {COPY.extrasNote}
        </p>
      </div>
      <div aria-hidden className="hidden grid-cols-2 items-start gap-md lg:col-span-7 lg:grid">
        <div className={PANEL_CLASS}>
          <LandingIcon name="meals" className="size-16" />
        </div>
        <div className={`${PANEL_CLASS} mt-6`}>
          <LandingIcon name="spa" className="size-16" />
        </div>
      </div>
    </div>
  </section>
);

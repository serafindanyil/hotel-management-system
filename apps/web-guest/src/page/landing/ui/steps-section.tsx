import { BOOKING_STEPS, LANDING_PAGE_COPY as COPY } from '../config/landing-page-copy';
import { LandingIcon } from './landing-icon';

export const StepsSection = () => (
  <section aria-label={COPY.stepsLabel} className="border-b border-neutral-100 bg-surface-200">
    <ol className="mx-auto flex max-w-container flex-col divide-y divide-neutral-100 px-margin-sm py-md lg:grid lg:grid-cols-3 lg:divide-x lg:divide-y-0 lg:px-margin lg:py-lg">
      {BOOKING_STEPS.map(({ key, title, icon }) => (
        <li key={key} className="flex justify-center px-lg py-sm lg:py-xs">
          <div className="flex w-64 items-center gap-md lg:w-auto">
            <LandingIcon name={icon} className="size-7 shrink-0 text-secondary-500 lg:size-8" />
            <h2 className="flex-1 text-center text-title-md font-medium text-secondary-500 lg:flex-none lg:text-label-md lg:tracking-wide lg:uppercase">
              {title}
            </h2>
          </div>
        </li>
      ))}
    </ol>
  </section>
);

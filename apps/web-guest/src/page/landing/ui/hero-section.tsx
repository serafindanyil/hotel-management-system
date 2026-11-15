import { ROUTES } from '@/shared/config';
import { cn } from '@/shared/lib';
import { Icon, LinkButton } from '@/shared/ui';

import { LANDING_PAGE_COPY as COPY } from '../config/landing-page-copy';

export const HeroSection = () => (
  <section className="relative flex min-h-[54.5rem] flex-col justify-center bg-gradient-to-br from-dark-100 via-neutral-500 to-neutral-500 pt-header text-surface-100 lg:min-h-[46.25rem]">
    <div className="absolute inset-0 bg-overlay" aria-hidden />
    <div className="relative mx-auto flex w-full max-w-container flex-col items-start gap-lg px-margin-sm py-lg lg:px-margin lg:py-2xl">
      <div className="flex max-w-hero flex-col gap-sm lg:gap-md">
        <h1 className="text-display-mobile text-balance lg:text-display">{COPY.heroTitle}</h1>
        <p className="text-body-lg text-secondary-100 lg:text-title-md">{COPY.heroSubtitle}</p>
      </div>
      <LinkButton
        href={ROUTES.rooms}
        variant="outlineLight"
        className={cn(
          'w-full lg:w-auto lg:border-0 lg:px-0 lg:hover:bg-transparent lg:hover:underline',
        )}
      >
        {COPY.browseRooms}
        <Icon name="arrow" className="size-5" />
      </LinkButton>
    </div>
  </section>
);

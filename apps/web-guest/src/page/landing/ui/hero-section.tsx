import Image from 'next/image';

import { DateSearchForm } from '@/features/search-dates';
import { ROUTES } from '@/shared/config';
import { LinkButton, Icon } from '@/shared/ui';

import { HERO_PHOTO, LANDING_PAGE_COPY as COPY } from '../config/landing-page-copy';

const HERO_SECTION_CLASS =
  'relative flex min-h-hero-mobile flex-col justify-center pt-header text-surface-100 lg:min-h-hero-desktop';
const PHOTO_FRAME_CLASS = 'absolute inset-0 overflow-hidden';
const BROWSE_LINK_CLASS =
  'w-full text-label-md lg:w-auto lg:self-start lg:border-0 lg:px-0 lg:hover:bg-transparent lg:hover:underline';

export const HeroSection = () => (
  <section className={HERO_SECTION_CLASS}>
    <div aria-hidden className={PHOTO_FRAME_CLASS}>
      <Image src={HERO_PHOTO} alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-overlay" />
    </div>
    <div className="relative mx-auto flex w-full max-w-container flex-col px-margin-sm py-lg lg:px-margin lg:py-2xl">
      <div className="flex w-full max-w-hero flex-col gap-lg">
        <div className="flex flex-col gap-sm lg:gap-md">
          <h1 className="text-display-mobile font-semibold text-balance lg:text-display lg:font-semibold">{COPY.heroTitle}</h1>
          <p className="text-body-lg text-secondary-100 lg:text-title-md">{COPY.heroSubtitle}</p>
        </div>
        <DateSearchForm submitLabel={COPY.searchRooms} labelSize="md" />
        <LinkButton href={ROUTES.rooms} variant="outlineLight" className={BROWSE_LINK_CLASS}>
          {COPY.browseRooms}
          <Icon name="arrow" className="size-5" />
        </LinkButton>
      </div>
    </div>
  </section>
);

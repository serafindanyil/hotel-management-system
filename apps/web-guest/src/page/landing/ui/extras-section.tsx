import Image from 'next/image';

import {
  ADDITIONAL_SERVICE_KINDS,
  ADDITIONAL_SERVICE_LABELS,
  ADDITIONAL_SERVICE_TEASERS,
} from '@/entities/additional-service';
import { Icon } from '@/shared/ui';

import { EXTRA_ICONS, EXTRA_PHOTOS, LANDING_PAGE_COPY as COPY } from '../config/landing-page-copy';

const PHOTO_BOX_CLASS = 'relative aspect-square overflow-hidden';
const PHOTO_SIZES = '(min-width: 1024px) 28vw, 100vw';

export const ExtrasSection = () => (
  <section className="relative overflow-hidden bg-dark-100 py-2xl">
    <div aria-hidden className="absolute inset-x-0 top-0 h-1/2 lg:hidden">
      <Image src={EXTRA_PHOTOS.breakfast} alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-dark-100/20 via-dark-100/70 to-dark-100" />
    </div>
    <div className="relative mx-auto grid max-w-container items-center gap-lg px-margin-sm lg:grid-cols-12 lg:gap-gutter lg:px-margin">
      <div className="flex flex-col gap-lg pt-section lg:col-span-5 lg:pt-0">
        <h2 className="text-headline-md-sm font-semibold text-surface-100 lg:text-headline-md lg:font-semibold">
          {COPY.extrasTitle}
        </h2>
        <ul className="flex flex-col gap-md">
          {ADDITIONAL_SERVICE_KINDS.map((kind) => (
            <li key={kind} className="flex items-start gap-md">
              <Icon
                name={EXTRA_ICONS[kind]}
                className="mt-0.5 size-7 shrink-0 text-primary-100"
              />
              <div className="flex flex-col gap-xs">
                <h3 className="text-headline-sm font-semibold text-secondary-100">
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
          <Icon name="info" className="size-5 shrink-0 text-primary-100" />
          {COPY.extrasNote}
        </p>
      </div>
      <div aria-hidden className="hidden grid-cols-2 items-start gap-md lg:col-span-7 lg:grid">
        <div className={PHOTO_BOX_CLASS}>
          <Image src={EXTRA_PHOTOS.breakfast} alt="" fill sizes={PHOTO_SIZES} className="object-cover" />
        </div>
        <div className={`${PHOTO_BOX_CLASS} mt-6`}>
          <Image src={EXTRA_PHOTOS.spa} alt="" fill sizes={PHOTO_SIZES} className="object-cover" />
        </div>
      </div>
    </div>
  </section>
);

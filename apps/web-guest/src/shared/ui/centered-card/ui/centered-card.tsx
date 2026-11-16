import Image from 'next/image';

import type { CenteredCardProps } from '../types/centered-card-props';

const CARD_CLASS =
  'flex w-full max-w-card flex-col gap-lg border border-neutral-100 bg-surface-100 p-lg lg:p-xl';

const LAYOUT_CLASS = {
  split: {
    main: 'relative flex min-h-auth-main flex-1 flex-col justify-center overflow-hidden bg-dark-100 px-margin-sm py-2xl lg:grid lg:min-h-0 lg:grid-cols-12 lg:bg-surface-200 lg:p-0',
    column: 'relative z-10 flex w-full items-center justify-center lg:col-span-6 lg:px-margin lg:py-2xl',
  },
  plain: {
    main: 'flex flex-1 items-center justify-center bg-surface-200 px-margin-sm py-2xl',
    column: 'flex w-full items-center justify-center',
  },
} as const satisfies Record<'split' | 'plain', { main: string; column: string }>;

export const CenteredCard = ({ title, photoSrc, children }: CenteredCardProps) => {
  const layout = LAYOUT_CLASS[photoSrc ? 'split' : 'plain'];

  return (
    <main className={layout.main}>
      {photoSrc && (
        <div aria-hidden className="pointer-events-none absolute inset-0 lg:relative lg:inset-auto lg:col-span-6">
          <Image
            src={photoSrc}
            alt=""
            fill
            priority
            sizes="(min-width: 64rem) 50vw, 100vw"
            className="object-cover opacity-80 lg:opacity-100"
          />
        </div>
      )}
      <div className={layout.column}>
        <section className={CARD_CLASS}>
          <h1 className="text-headline-lg-mobile font-semibold text-neutral-400 lg:text-headline-lg lg:font-semibold">{title}</h1>
          {children}
        </section>
      </div>
    </main>
  );
};

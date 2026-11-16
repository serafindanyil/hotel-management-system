import type { StatusPageProps } from '../types/status-page-props';

import { DoorIllustration } from './door-illustration';

export const StatusPage = ({ title, text, illustration, children }: StatusPageProps) => (
  <main className="flex flex-1 items-center bg-surface-100 py-section-sm lg:py-section">
    <div className="mx-auto grid w-full max-w-container items-center gap-xl px-margin-sm lg:grid-cols-12 lg:gap-gutter lg:px-margin">
      <div className="mx-auto w-full max-w-[18.75rem] lg:col-span-5 lg:max-w-[26.25rem]">
        {illustration ?? <DoorIllustration />}
      </div>
      <div className="flex flex-col items-start gap-lg lg:col-span-6 lg:col-start-7">
        <div className="flex flex-col gap-sm lg:gap-md">
          <h1 className="text-headline-md font-semibold text-neutral-400 lg:text-headline-lg lg:font-semibold">{title}</h1>
          <p className="max-w-prose text-body-lg text-neutral-300">{text}</p>
        </div>
        <div className="flex w-full flex-col gap-sm lg:w-auto lg:flex-row lg:gap-md">
          {children}
        </div>
      </div>
    </div>
  </main>
);

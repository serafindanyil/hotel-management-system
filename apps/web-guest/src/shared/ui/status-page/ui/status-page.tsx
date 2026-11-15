import type { StatusPageProps } from '../types/status-page-props';

export const StatusPage = ({ title, text, children }: StatusPageProps) => (
  <main className="flex flex-1 items-center bg-surface-100 py-section-sm lg:py-section">
    <div className="mx-auto grid w-full max-w-container items-center gap-xl px-margin-sm lg:grid-cols-12 lg:gap-gutter lg:px-margin">
      <svg
        aria-hidden
        viewBox="0 0 240 280"
        fill="none"
        className="mx-auto w-full max-w-[18.75rem] lg:col-span-5 lg:max-w-[26.25rem]"
      >
        <rect x="20" y="20" width="200" height="240" className="fill-secondary-100" />
        <path
          d="M70 260V120a50 50 0 0 1 100 0v140z"
          className="fill-secondary-300"
        />
        <path d="M95 260V125a25 25 0 0 1 50 0v135z" className="fill-secondary-500" />
        <circle cx="132" cy="195" r="4" className="fill-secondary-100" />
        <path
          d="M40 60h30M170 80h30M52 90h18"
          className="stroke-secondary-400"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      <div className="flex flex-col items-start gap-lg lg:col-span-6 lg:col-start-7">
        <div className="flex flex-col gap-sm lg:gap-md">
          <h1 className="text-headline-md text-neutral-400 lg:text-headline-lg">{title}</h1>
          <p className="max-w-prose text-body-lg text-neutral-300">{text}</p>
        </div>
        <div className="flex w-full flex-col gap-sm lg:w-auto lg:flex-row lg:gap-md">
          {children}
        </div>
      </div>
    </div>
  </main>
);

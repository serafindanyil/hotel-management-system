import type { ReportSectionProps } from '../types/report-ui-props';

import { useId } from 'react';

export const ReportSection = ({ heading, children }: ReportSectionProps) => {
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className="grid gap-3">
      <h2 id={headingId} className="text-lg font-semibold">
        {heading}
      </h2>
      {children}
    </section>
  );
};

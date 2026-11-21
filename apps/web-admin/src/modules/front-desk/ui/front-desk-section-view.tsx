import type { FrontDeskSectionViewProps } from '../types/front-desk-ui-props';

import { FrontDeskTable } from './front-desk-table';

export const FrontDeskSectionView = ({ section, bookings }: FrontDeskSectionViewProps) => (
  <section className="grid gap-3">
    <h2 className="text-lg font-semibold">{section.heading}</h2>
    {bookings.length === 0 ? (
      <p className="text-muted-foreground">{section.empty}</p>
    ) : (
      <FrontDeskTable bookings={bookings} actions={section.actions} />
    )}
  </section>
);

import type { FrontDeskSectionViewProps } from '../types/front-desk-ui-props';

import { SectionCard } from '@/shared/ui';

import { FrontDeskTable } from './front-desk-table';

export const FrontDeskSectionView = ({ section, bookings }: FrontDeskSectionViewProps) => (
  <SectionCard title={section.heading}>
    <FrontDeskTable
      bookings={bookings}
      actions={section.actions}
      heading={section.heading}
      emptyLabel={section.empty}
    />
  </SectionCard>
);

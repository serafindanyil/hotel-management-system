import { ServiceTable } from '@/modules/services';

import { SERVICES_PAGE_COPY } from '../config/services-page-copy';

export const ServicesPage = () => (
  <ServiceTable
    heading={{ title: SERVICES_PAGE_COPY.title, description: SERVICES_PAGE_COPY.description }}
  />
);

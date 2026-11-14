import { ServiceTable } from '@/modules/services';

import { SERVICES_PAGE_COPY } from '../config/services-page-copy';

export const ServicesPage = () => (
  <>
    <h1 className="text-2xl font-semibold">{SERVICES_PAGE_COPY.title}</h1>
    <ServiceTable />
  </>
);

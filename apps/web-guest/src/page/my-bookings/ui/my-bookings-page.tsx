import { AccountTabs } from '@/widgets/account-tabs';
import { BookingList } from '@/widgets/booking-list';

import { ROUTES } from '@/shared/config';
import { LinkButton } from '@/shared/ui';

import { MY_BOOKINGS_PAGE_COPY } from '../config/my-bookings-page-copy';

export const MyBookingsPage = () => (
  <main className="flex-1 bg-surface-200 pb-section">
    <div className="mx-auto flex max-w-container flex-col gap-lg px-margin-sm pt-md lg:gap-xl lg:px-margin lg:pt-lg">
      <AccountTabs />
      <div className="flex flex-col gap-md lg:flex-row lg:items-center lg:justify-between lg:gap-lg">
        <h1 className="text-headline-md font-medium text-neutral-400 lg:text-headline-lg lg:font-medium">
          {MY_BOOKINGS_PAGE_COPY.title}
        </h1>
        <LinkButton
          href={ROUTES.rooms}
          variant="secondary"
          className="w-full border border-primary-400 lg:w-auto"
        >
          {MY_BOOKINGS_PAGE_COPY.bookRoom}
        </LinkButton>
      </div>
      <BookingList />
    </div>
  </main>
);

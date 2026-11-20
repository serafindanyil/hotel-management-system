import type { ReactNode } from 'react';

import type { BookingView } from '@/entities/booking';

export type BookingDetailsPageProps = { bookingId: string; notFoundView: ReactNode };

export type ManageStayPanelProps = {
  booking: Pick<BookingView, 'id' | 'roomTitle' | 'checkIn' | 'checkOut' | 'freeCancellationUntil'>;
};

export type BookingDetailsErrorProps = { onRetry: () => void };

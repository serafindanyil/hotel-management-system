import type { ReactNode } from 'react';

import type { BookingView } from '@/entities/booking';

export type BookingDetailsPageProps = { bookingId: string; notFoundView: ReactNode };

export type BookingActions = { canExtend: boolean; canCancel: boolean; hasAny: boolean };

export type ManageStayPanelProps = {
  booking: Pick<BookingView, 'id' | 'roomTitle' | 'checkIn' | 'checkOut' | 'freeCancellationUntil'>;
  canCancel: boolean;
  extendAction?: ReactNode;
};

export type BookingDetailsErrorProps = { onRetry: () => void };

import type { BookingView } from '@/entities/booking';

export type CancelFailure =
  | { kind: 'alreadyCancelled' }
  | { kind: 'signIn' }
  | { kind: 'refused'; message: string }
  | { kind: 'retry'; message: string };

export type CancelNotice = { message: string; canRetry: boolean };

export type CancelBookingTarget = Pick<BookingView, 'id' | 'roomTitle' | 'checkIn' | 'checkOut'>;

export type CancelBookingButtonProps = { booking: CancelBookingTarget; signInHref: string };

export type CancelBookingDialogProps = {
  summary: string;
  isOpen: boolean;
  isPending: boolean;
  notice: CancelNotice | null;
  onClose: () => void;
  onConfirm: () => void;
};

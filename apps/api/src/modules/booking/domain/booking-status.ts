export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'CHECKED_IN' | 'CHECKED_OUT' | 'CANCELLED';

export type BookingAction =
  | 'CREATED'
  | 'CONFIRMED'
  | 'CANCELLED'
  | 'EXTENDED'
  | 'CHECKED_IN'
  | 'CHECKED_OUT';

// Who performed an action on a booking.
export type Actor = { userId: string; role: 'GUEST' | 'MANAGER' };

export type HistoryEntry = { action: BookingAction; actor: Actor; at: Date };

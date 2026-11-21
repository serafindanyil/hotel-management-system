// Published once a guest's stay has ended; plain values, so other contexts read it without booking types.
export class GuestCheckedOut {
  constructor(
    readonly guestId: string | null,
    readonly bookingId: string,
    readonly checkIn: string,
    readonly checkOut: string,
    readonly totalMinor: number,
  ) {}
}

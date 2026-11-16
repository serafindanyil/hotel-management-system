import { notFound } from 'next/navigation';

import { getBooking } from '@/entities/booking';
import { BOOKING_DETAILS_METADATA, BookingDetailsPage } from '@/page/booking-details';

export const metadata = BOOKING_DETAILS_METADATA;

const BookingDetailsRoute = async ({ params }: PageProps<'/account/bookings/[bookingId]'>) => {
  const { bookingId } = await params;
  if (!getBooking(bookingId)) notFound();
  return <BookingDetailsPage bookingId={bookingId} />;
};

export default BookingDetailsRoute;

import { BOOKING_DETAILS_METADATA, BookingDetailsPage } from '@/page/booking-details';
import { NotFoundPage } from '@/page/not-found';

export const metadata = BOOKING_DETAILS_METADATA;

const BookingDetailsRoute = async ({ params }: PageProps<'/account/bookings/[bookingId]'>) => {
  const { bookingId } = await params;
  return <BookingDetailsPage bookingId={bookingId} notFoundView={<NotFoundPage />} />;
};

export default BookingDetailsRoute;

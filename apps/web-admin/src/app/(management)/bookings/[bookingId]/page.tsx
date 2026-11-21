import { BookingDetailsPage } from '@/page/booking-details';

const BookingDetailsRoute = async ({ params }: PageProps<'/bookings/[bookingId]'>) => {
  const { bookingId } = await params;
  return <BookingDetailsPage bookingId={bookingId} />;
};

export default BookingDetailsRoute;

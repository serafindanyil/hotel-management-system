import { EditRoomPage } from '@/page/edit-room';

const EditRoomRoute = async ({ params }: PageProps<'/rooms/[roomId]'>) => {
  const { roomId } = await params;
  return <EditRoomPage roomId={roomId} />;
};

export default EditRoomRoute;

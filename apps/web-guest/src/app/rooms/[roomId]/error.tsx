'use client';

import { RoomDetailsError } from '@/page/room-details';

type RoomErrorRouteProps = { error: Error & { digest?: string }; reset: () => void };

const RoomErrorRoute = ({ reset }: RoomErrorRouteProps) => <RoomDetailsError reset={reset} />;

export default RoomErrorRoute;

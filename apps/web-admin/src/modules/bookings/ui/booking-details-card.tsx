import type { BookingDetailsCardProps } from '../types/booking-ui-props';

import { Badge, Card, CardContent, CardHeader, CardTitle } from '@/shared/ui';

export const BookingDetailsCard = ({ booking }: BookingDetailsCardProps) => (
  <Card>
    <CardHeader>
      <CardTitle className="flex items-center gap-3">
        <h2>{booking.title}</h2>
        <Badge variant="secondary">{booking.status}</Badge>
      </CardTitle>
    </CardHeader>
    <CardContent>
      <dl className="grid gap-3 sm:grid-cols-2">
        {booking.facts.map((fact) => (
          <div key={fact.label} className="grid gap-1">
            <dt className="text-sm text-muted-foreground">{fact.label}</dt>
            <dd className="font-medium">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </CardContent>
  </Card>
);

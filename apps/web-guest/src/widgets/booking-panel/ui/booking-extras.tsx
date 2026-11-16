import type { BookingExtrasProps } from '../types/booking-panel-props';

import { BOOKING_PANEL_COPY } from '../config/booking-panel-copy';
import { ExtraOption } from './extra-option';

export const BookingExtras = ({ groups, selectedIds, onToggle }: BookingExtrasProps) => (
  <div className="flex flex-col gap-md border-t border-neutral-100 pt-md">
    <h3 className="text-title-md text-neutral-400">{BOOKING_PANEL_COPY.extrasHeading}</h3>
    {groups.map((group) => (
      <div key={group.key} className="flex flex-col gap-xs">
        <span className="text-label-sm text-neutral-300">{group.label}</span>
        {group.extras.map((extra) => (
          <ExtraOption
            key={extra.id}
            extra={extra}
            isSelected={selectedIds.includes(extra.id)}
            onToggle={() => onToggle(extra.id)}
          />
        ))}
      </div>
    ))}
  </div>
);

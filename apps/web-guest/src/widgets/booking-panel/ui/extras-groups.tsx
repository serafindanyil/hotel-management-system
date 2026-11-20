import type { ExtrasGroupsProps } from '../types/booking-panel-props';

import { ExtraOption } from './extra-option';

export const ExtrasGroups = ({ groups, selectedIds, onToggle }: ExtrasGroupsProps) => (
  <>
    {groups.map((group) => (
      <div key={group.kind} className="flex flex-col gap-xs">
        <span className="text-label-sm text-neutral-300">{group.label}</span>
        {group.services.map((service) => (
          <ExtraOption
            key={service.id}
            service={service}
            isSelected={selectedIds.includes(service.id)}
            onToggle={() => onToggle(service.id)}
          />
        ))}
      </div>
    ))}
  </>
);

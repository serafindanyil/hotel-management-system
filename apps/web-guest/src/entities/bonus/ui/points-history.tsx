import type { PointsHistoryProps } from '../types/bonus-props';

import { formatStayRange } from '@/shared/lib';

import { BONUS_COPY } from '../config/bonus-copy';

export const PointsHistory = ({ entries }: PointsHistoryProps) => (
  <section
    aria-label={BONUS_COPY.historyHeading}
    className="flex flex-col gap-md border border-neutral-100 bg-surface-100 p-lg lg:p-xl"
  >
    <h2 className="text-headline-sm font-medium text-neutral-400">{BONUS_COPY.historyHeading}</h2>
    <table className="w-full border-collapse text-left">
      <thead>
        <tr className="border-b border-neutral-100">
          <th scope="col" className="py-sm pr-md text-body-md font-normal text-neutral-300">
            {BONUS_COPY.stayHeading}
          </th>
          <th scope="col" className="py-sm pl-md text-right text-body-md font-normal text-neutral-300">
            {BONUS_COPY.pointsHeading}
          </th>
        </tr>
      </thead>
      <tbody>
        {entries.map((entry) => (
          <tr key={entry.id} className="border-b border-neutral-100 last:border-b-0">
            <td className="py-md pr-md text-body-md text-neutral-400">
              {formatStayRange(entry.checkIn, entry.checkOut)}
            </td>
            <td className="py-md pl-md text-right font-price text-price-md font-medium tabular-nums text-primary-300">
              {`${BONUS_COPY.pointsSignPrefix}${entry.points}`}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </section>
);

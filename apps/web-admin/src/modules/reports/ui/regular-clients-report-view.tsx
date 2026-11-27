'use client';

import type { ReportViewProps } from '../types/report-ui-props';

import { SectionCard } from '@/shared/ui';

import { REPORTS_COPY } from '../config/reports-copy';
import { useRegularClientsReport } from '../model/use-regular-clients-report';
import { RegularClientsTable } from './regular-clients-table';
import { ReportStatusFrame } from './report-status-frame';

const { regularClients: copy } = REPORTS_COPY;

export const RegularClientsReportView = ({ heading }: ReportViewProps) => {
  const { state, actions } = useRegularClientsReport();

  return (
    <ReportStatusFrame heading={heading} state={state} onRetry={actions.retry}>
      {(clients) => (
        <SectionCard title={copy.tableLabel} description={copy.note}>
          <RegularClientsTable clients={clients} />
        </SectionCard>
      )}
    </ReportStatusFrame>
  );
};

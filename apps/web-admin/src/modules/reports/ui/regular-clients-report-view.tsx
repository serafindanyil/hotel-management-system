'use client';

import { REPORTS_COPY } from '../config/reports-copy';
import { useRegularClientsReport } from '../model/use-regular-clients-report';
import { RegularClientsTable } from './regular-clients-table';
import { ReportStatusFrame } from './report-status-frame';

const { regularClients: copy } = REPORTS_COPY;

export const RegularClientsReportView = () => {
  const { state, actions } = useRegularClientsReport();

  return (
    <ReportStatusFrame state={state} onRetry={actions.retry}>
      {(clients) => (
        <>
          <p className="text-muted-foreground">{copy.note}</p>
          {clients.length === 0 ? (
            <p className="text-muted-foreground">{copy.empty}</p>
          ) : (
            <RegularClientsTable clients={clients} />
          )}
        </>
      )}
    </ReportStatusFrame>
  );
};

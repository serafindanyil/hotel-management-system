'use client';

import type { ServiceEditorState } from '../types/service-types';
import type { ServiceTableProps } from '../types/service-ui-props';

import { Button, Card, CardContent, PageHeader } from '@/shared/ui';

import { SERVICES_COPY } from '../config/service-copy';
import { useServicesTable } from '../model/use-services-table';
import { ServiceFormDialog } from './service-form-dialog';
import { ServiceTableContent } from './service-table-content';

const renderEditor = (editor: ServiceEditorState, onClose: () => void) => {
  if (editor.mode === 'create') return <ServiceFormDialog key="create" onClose={onClose} />;
  if (editor.mode === 'edit') {
    return <ServiceFormDialog key={editor.service.id} service={editor.service} onClose={onClose} />;
  }
  return null;
};

export const ServiceTable = ({ heading }: ServiceTableProps) => {
  const { state, actions } = useServicesTable();

  return (
    <>
      <PageHeader
        {...heading}
        actions={<Button onClick={actions.create}>{SERVICES_COPY.newService}</Button>}
      />
      <Card>
        <CardContent>
          <ServiceTableContent
            status={state.status}
            services={state.services}
            onEdit={actions.edit}
            onRetry={actions.retry}
          />
        </CardContent>
      </Card>
      {renderEditor(state.editor, actions.closeEditor)}
    </>
  );
};

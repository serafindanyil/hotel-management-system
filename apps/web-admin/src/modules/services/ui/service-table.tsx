'use client';

import type { ServiceEditorState } from '../types/service-types';

import { Button } from '@/shared/ui';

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

export const ServiceTable = () => {
  const { state, actions } = useServicesTable();

  return (
    <div className="grid gap-4">
      <div>
        <Button onClick={actions.create}>{SERVICES_COPY.newService}</Button>
      </div>
      <ServiceTableContent
        status={state.status}
        services={state.services}
        onEdit={actions.edit}
        onRetry={actions.retry}
      />
      {renderEditor(state.editor, actions.closeEditor)}
    </div>
  );
};

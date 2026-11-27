import type { ServiceResponse } from '@/shared/types';
import type { ServiceEditorState } from '../types/service-types';

import { useQuery } from '@tanstack/react-query';
import { useCallback, useState } from 'react';

import { adminServicesQueryOptions } from './service-queries';

const CLOSED_EDITOR: ServiceEditorState = { mode: 'closed' };

export const useServicesTable = () => {
  const query = useQuery(adminServicesQueryOptions());
  const [editor, setEditor] = useState<ServiceEditorState>(CLOSED_EDITOR);

  const handleRetry = (): void => {
    void query.refetch();
  };

  const handleCreate = (): void => setEditor({ mode: 'create' });

  const handleEdit = useCallback(
    (service: ServiceResponse): void => setEditor({ mode: 'edit', service }),
    [],
  );

  const handleCloseEditor = (): void => setEditor(CLOSED_EDITOR);

  return {
    state: { status: query.status, services: query.data ?? [], editor },
    actions: {
      retry: handleRetry,
      create: handleCreate,
      edit: handleEdit,
      closeEditor: handleCloseEditor,
    },
  };
};

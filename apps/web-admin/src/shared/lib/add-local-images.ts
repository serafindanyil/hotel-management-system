import type { UploaderItem } from '@/shared/types';

import { validateFiles } from './validate-files';

type AddLocalImagesOptions = {
  files: readonly File[];
  current: readonly UploaderItem[];
  maxImages: number;
  limitMessage: string;
  checkFile: (file: File) => string | undefined;
};

export type AddLocalImagesResult = { items: UploaderItem[]; message?: string };

export const addLocalImages = ({
  files,
  current,
  maxImages,
  limitMessage,
  checkFile,
}: AddLocalImagesOptions): AddLocalImagesResult => {
  const { accepted, message } = validateFiles(files, checkFile);
  const fitting = accepted.slice(0, Math.max(0, maxImages - current.length));
  const added = fitting.map((file): UploaderItem => ({
    kind: 'local',
    id: crypto.randomUUID(),
    file,
  }));
  const isOverLimit = fitting.length < accepted.length;

  return {
    items: [...current, ...added],
    message: message ?? (isOverLimit ? limitMessage : undefined),
  };
};

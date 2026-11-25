import type { ReactNode } from 'react';

export type RemoteImage = { kind: 'remote'; id: string; url: string };

export type LocalImage = { kind: 'local'; id: string; file: File };

export type UploaderItem = RemoteImage | LocalImage;

export type ImagesUploaderCopy = {
  hint: string;
  dropzoneText: string;
  dropzoneAction: string;
  dropzoneSuffix: string;
  move: string;
  remove: string;
  previewError: string;
  limitReached: string;
  remoteLabel: (position: number) => string;
};

export type ImagesUploaderProps = {
  value: UploaderItem[];
  copy: ImagesUploaderCopy;
  acceptAttribute: string;
  maxImages: number;
  checkFile: (file: File) => string | undefined;
  onChange: (next: UploaderItem[]) => void;
  disabled?: boolean;
};

export type UploaderDropzoneProps = {
  copy: Pick<ImagesUploaderCopy, 'dropzoneText' | 'dropzoneAction' | 'dropzoneSuffix'>;
  acceptAttribute: string;
  disabled: boolean;
  onFiles: (files: File[]) => void;
};

export type UploaderImagePreviewProps = {
  item: UploaderItem;
  alt: string;
  errorLabel: string;
};

export type SortableUploaderItemProps = {
  item: UploaderItem;
  position: number;
  copy: ImagesUploaderCopy;
  isDraggable: boolean;
  disabled: boolean;
  onRemove: (id: string) => void;
};

export type DragAndDropCardProps = {
  id: string;
  children: ReactNode;
  moveLabel: string;
  removeLabel: string;
  onRemove: () => void;
  isDraggable?: boolean;
  disabled?: boolean;
};

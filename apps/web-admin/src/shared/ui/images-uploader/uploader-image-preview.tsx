import type { UploaderImagePreviewProps } from '@/shared/types';

import { LocalImagePreview } from './local-image-preview';
import { RemoteImagePreview } from './remote-image-preview';

export const UploaderImagePreview = ({ item, alt, errorLabel }: UploaderImagePreviewProps) =>
  item.kind === 'remote' ? (
    <RemoteImagePreview url={item.url} alt={alt} errorLabel={errorLabel} />
  ) : (
    <LocalImagePreview file={item.file} alt={alt} />
  );

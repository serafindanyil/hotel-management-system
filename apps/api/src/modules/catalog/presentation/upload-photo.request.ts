import { ApiProperty } from '@nestjs/swagger';

// Documents the multipart body; the file itself is read by the upload interceptor.
export class UploadPhotoRequest {
  @ApiProperty({ type: 'string', format: 'binary', description: 'JPEG, PNG or WebP image of at most 5 MB.' })
  file: Uint8Array;
}

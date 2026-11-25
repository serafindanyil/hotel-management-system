import { ApiProperty } from '@nestjs/swagger';
import { ArrayMaxSize, ArrayMinSize, ArrayUnique, IsArray, IsUUID } from 'class-validator';

import { MAX_ROOM_PHOTOS } from '../application/room-vocabulary.js';

export class ReorderPhotosRequest {
  @ApiProperty({
    type: 'string',
    format: 'uuid',
    isArray: true,
    minItems: 1,
    maxItems: MAX_ROOM_PHOTOS,
    uniqueItems: true,
    description: 'Every photo id of the room, in the order to store.',
  })
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(MAX_ROOM_PHOTOS)
  @ArrayUnique()
  @IsUUID('all', { each: true })
  photoIds: string[];
}

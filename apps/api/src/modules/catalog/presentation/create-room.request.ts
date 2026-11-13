import type { Amenity, RoomCategory } from '../application/room-vocabulary.js';

import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayUnique,
  IsArray,
  IsIn,
  IsInt,
  IsString,
  Length,
  Matches,
  Max,
  Min,
} from 'class-validator';

import { AMENITIES, ROOM_CATEGORIES } from '../application/room-vocabulary.js';
import { trim } from './transforms.js';

const MAX_NUMBER_LENGTH = 10;
const MAX_DESCRIPTION_LENGTH = 2000;
const MAX_PRICE_MINOR = 10_000_000;
const MAX_PEOPLE = 10;

export class CreateRoomRequest {
  @ApiProperty({ minLength: 1, maxLength: MAX_NUMBER_LENGTH, pattern: '^[A-Za-z0-9-]+$' })
  @Transform(trim)
  @IsString()
  @Matches(/^[A-Za-z0-9-]{1,10}$/, {
    message: 'number must be 1 to 10 letters, digits or hyphens.',
  })
  number: string;

  @ApiProperty({ enum: ROOM_CATEGORIES })
  @IsIn(ROOM_CATEGORIES)
  category: RoomCategory;

  @ApiProperty({ type: 'integer', minimum: 1, maximum: MAX_PRICE_MINOR, description: 'Kopiykas.' })
  @IsInt()
  @Min(1)
  @Max(MAX_PRICE_MINOR)
  nightlyPriceMinor: number;

  @ApiProperty({ type: 'integer', minimum: 1, maximum: MAX_PEOPLE })
  @IsInt()
  @Min(1)
  @Max(MAX_PEOPLE)
  capacity: number;

  @ApiProperty({ type: 'integer', minimum: 1, maximum: MAX_PEOPLE })
  @IsInt()
  @Min(1)
  @Max(MAX_PEOPLE)
  beds: number;

  @ApiProperty({ enum: AMENITIES, isArray: true })
  @IsArray()
  @IsIn(AMENITIES, { each: true })
  @ArrayUnique()
  @ArrayMaxSize(AMENITIES.length)
  amenities: Amenity[];

  @ApiProperty({ minLength: 1, maxLength: MAX_DESCRIPTION_LENGTH })
  @Transform(trim)
  @IsString()
  @Length(1, MAX_DESCRIPTION_LENGTH)
  description: string;
}

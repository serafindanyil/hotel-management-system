import type { Amenity, RoomCategory } from '../application/room-vocabulary.js';

import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayUnique,
  IsBoolean,
  IsIn,
  IsInt,
  IsOptional,
  Max,
  Min,
} from 'class-validator';

import { AMENITIES, ROOM_CATEGORIES } from '../application/room-vocabulary.js';
import { IsNotAbove } from './is-not-above.js';
import { toBoolean } from './transforms.js';

const MAX_PRICE_MINOR = 10_000_000;
const MAX_GUESTS = 10;

// A repeated parameter arrives as an array, a single one as a string.
const toArray = ({ value }: { value: unknown }): unknown => (Array.isArray(value) ? value : [value]);

export class RoomListQuery {
  @ApiPropertyOptional({ enum: ROOM_CATEGORIES })
  @IsOptional()
  @IsIn(ROOM_CATEGORIES)
  category?: RoomCategory;

  @ApiPropertyOptional({ type: 'integer', minimum: 0, maximum: MAX_PRICE_MINOR })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  @Max(MAX_PRICE_MINOR)
  @IsNotAbove<RoomListQuery>('maxPriceMinor', 'The minimum price must not exceed the maximum.')
  minPriceMinor?: number;

  @ApiPropertyOptional({ type: 'integer', minimum: 0, maximum: MAX_PRICE_MINOR })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  @Max(MAX_PRICE_MINOR)
  maxPriceMinor?: number;

  @ApiPropertyOptional({ type: 'integer', minimum: 1, maximum: MAX_GUESTS })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(MAX_GUESTS)
  guests?: number;

  @ApiPropertyOptional({ enum: AMENITIES, isArray: true, description: 'Repeat the parameter; a room needs every one.' })
  @IsOptional()
  @Transform(toArray)
  @IsIn(AMENITIES, { each: true })
  @ArrayUnique()
  @ArrayMaxSize(AMENITIES.length)
  amenities?: Amenity[];

  @ApiPropertyOptional({ type: 'boolean', description: 'Managers only.' })
  @IsOptional()
  @Transform(toBoolean)
  @IsBoolean()
  includeOffSale?: boolean;
}

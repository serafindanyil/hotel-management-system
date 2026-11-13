import type { PricingUnit, ServiceKind } from '../application/service-vocabulary.js';

import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsIn, IsInt, IsString, Length, Max, Min } from 'class-validator';

import { MAX_SERVICE_NAME_LENGTH, PRICING_UNITS, SERVICE_KINDS } from '../application/service-vocabulary.js';
import { trim } from './transforms.js';

const MAX_PRICE_MINOR = 10_000_000;

export class CreateServiceRequest {
  @ApiProperty({ minLength: 1, maxLength: MAX_SERVICE_NAME_LENGTH })
  @Transform(trim)
  @IsString()
  @Length(1, MAX_SERVICE_NAME_LENGTH)
  name: string;

  @ApiProperty({ enum: SERVICE_KINDS })
  @IsIn(SERVICE_KINDS)
  kind: ServiceKind;

  @ApiProperty({ type: 'integer', minimum: 1, maximum: MAX_PRICE_MINOR, description: 'Kopiykas.' })
  @IsInt()
  @Min(1)
  @Max(MAX_PRICE_MINOR)
  priceMinor: number;

  @ApiProperty({ enum: PRICING_UNITS })
  @IsIn(PRICING_UNITS)
  unit: PricingUnit;
}

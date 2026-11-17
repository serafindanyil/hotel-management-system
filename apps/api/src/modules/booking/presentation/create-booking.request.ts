import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { ArrayMaxSize, IsArray, IsInt, IsUUID, Max, Min, ValidateNested } from 'class-validator';

import { IsQuotedForEachService } from './is-quoted-for-each-service.js';
import { QuoteRequest } from './quote.request.js';

const MAX_MINOR = 2_147_483_647;
const MAX_SERVICES = 10;

export class QuotedServicePriceRequest {
  @ApiProperty({ format: 'uuid' })
  @IsUUID()
  serviceId: string;

  @ApiProperty({ type: 'integer', minimum: 1, maximum: MAX_MINOR, description: 'Kopiykas, as quoted.' })
  @IsInt()
  @Min(1)
  @Max(MAX_MINOR)
  unitPriceMinor: number;
}

// The quote's fields plus the prices the guest saw; the booking is refused when any has changed.
export class CreateBookingRequest extends QuoteRequest {
  @ApiProperty({ type: 'integer', minimum: 1, maximum: MAX_MINOR, description: 'Kopiykas, as quoted.' })
  @IsInt()
  @Min(1)
  @Max(MAX_MINOR)
  quotedNightlyRateMinor: number;

  @ApiProperty({
    type: [QuotedServicePriceRequest],
    maxItems: MAX_SERVICES,
    description: 'One entry for each id of serviceIds, in any order.',
  })
  @IsArray()
  @ArrayMaxSize(MAX_SERVICES)
  @ValidateNested({ each: true })
  @Type(() => QuotedServicePriceRequest)
  @IsQuotedForEachService()
  quotedServicePrices: QuotedServicePriceRequest[];

  @ApiProperty({ type: 'integer', minimum: 1, maximum: MAX_MINOR, description: 'Kopiykas, as quoted.' })
  @IsInt()
  @Min(1)
  @Max(MAX_MINOR)
  quotedTotalMinor: number;
}

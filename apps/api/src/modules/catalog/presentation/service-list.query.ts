import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsBoolean, IsOptional } from 'class-validator';

import { toBoolean } from './transforms.js';

export class ServiceListQuery {
  @ApiPropertyOptional({ type: 'boolean', description: 'Managers only.' })
  @IsOptional()
  @Transform(toBoolean)
  @IsBoolean()
  includeOffSale?: boolean;
}

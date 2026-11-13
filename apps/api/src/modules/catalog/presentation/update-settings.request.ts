import { ApiProperty } from '@nestjs/swagger';
import { IsInt } from 'class-validator';

// Range rules belong to the settings aggregate; the request only checks the type.
export class UpdateSettingsRequest {
  @ApiProperty({ type: 'integer' })
  @IsInt()
  checkInHour: number;

  @ApiProperty({ type: 'integer' })
  @IsInt()
  checkOutHour: number;

  @ApiProperty({ type: 'integer' })
  @IsInt()
  cancellationWindowHours: number;

  @ApiProperty({ type: 'integer' })
  @IsInt()
  bonusRateUah: number;
}

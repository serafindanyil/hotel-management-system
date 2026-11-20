import type { ValidatorConstraintInterface } from 'class-validator';

import { Type } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  Max,
  Min,
  Validate,
  ValidatorConstraint,
} from 'class-validator';

const MIN_PORT = 1;
const MAX_PORT = 65_535;
// A PEM header followed by a full base64 line, with its line breaks escaped or real.
const PRIVATE_KEY_PATTERN = /^-----BEGIN PRIVATE KEY-----(?:\\n|\s)+[A-Za-z0-9+/]{64}/;
const ORIGIN_LIST_PATTERN = /^https?:\/\/[^\s,]+(\s*,\s*https?:\/\/[^\s,]+)*$/;

// Intl.supportedValuesOf lists only canonical ICU names and misses aliases such as Europe/Kyiv,
// so the zone is probed by building a formatter, which throws a RangeError for an unknown name.
const isKnownTimeZone = (value: string): boolean => {
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: value });
    return true;
  } catch {
    return false;
  }
};

@ValidatorConstraint({ name: 'isTimeZoneName', async: false })
class IsTimeZoneName implements ValidatorConstraintInterface {
  validate(value: unknown): boolean {
    return typeof value === 'string' && (value === 'UTC' || isKnownTimeZone(value));
  }

  defaultMessage(): string {
    return 'must be an IANA time zone name such as Europe/Kyiv';
  }
}

export class EnvironmentVariables {
  @IsString()
  @IsNotEmpty()
  DATABASE_URL: string;

  @IsString()
  @IsNotEmpty()
  FIREBASE_PROJECT_ID: string;

  @IsString()
  @IsNotEmpty()
  FIREBASE_CLIENT_EMAIL: string;

  @IsString()
  @Matches(PRIVATE_KEY_PATTERN)
  FIREBASE_PRIVATE_KEY: string;

  @IsString()
  @Matches(ORIGIN_LIST_PATTERN)
  CORS_ORIGINS: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(MIN_PORT)
  @Max(MAX_PORT)
  PORT?: number;

  @IsString()
  @IsNotEmpty()
  R2_ACCOUNT_ID: string;

  @IsString()
  @IsNotEmpty()
  R2_ACCESS_KEY_ID: string;

  @IsString()
  @IsNotEmpty()
  R2_SECRET_ACCESS_KEY: string;

  @IsString()
  @IsNotEmpty()
  R2_BUCKET: string;

  // Where the room photos are served from, without a trailing slash.
  @IsString()
  @Matches(/^https?:\/\/[^\s]+[^\s/]$/)
  PHOTO_PUBLIC_BASE_URL: string;

  // The name the role commands write to the audit log; the OS user name when unset.
  @IsOptional()
  @IsString()
  OPERATOR?: string;

  // The hotel's IANA time zone; Europe/Kyiv when unset.
  @IsOptional()
  @Validate(IsTimeZoneName)
  HOTEL_TIME_ZONE?: string;
}

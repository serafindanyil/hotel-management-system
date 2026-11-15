import type { EnvironmentVariables } from '../../../config/environment-variables.js';

import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DeleteObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3';

import { PhotoStorage } from '../application/ports/photo-storage.js';
import { StorageUnavailableError } from '../domain/errors.js';

import { getErrorClass } from '../../../shared/error-class.js';

const STORAGE_TIMEOUT_MS = 10_000;

@Injectable()
export class R2PhotoStorage implements PhotoStorage {
  private readonly logger = new Logger(R2PhotoStorage.name);
  private readonly client: S3Client;
  private readonly bucket: string;

  constructor(config: ConfigService<EnvironmentVariables, true>) {
    this.bucket = config.get('R2_BUCKET', { infer: true });
    this.client = new S3Client({
      region: 'auto',
      endpoint: `https://${config.get('R2_ACCOUNT_ID', { infer: true })}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId: config.get('R2_ACCESS_KEY_ID', { infer: true }),
        secretAccessKey: config.get('R2_SECRET_ACCESS_KEY', { infer: true }),
      },
      maxAttempts: 1,
    });
  }

  async put(key: string, bytes: Uint8Array, contentType: string): Promise<void> {
    await this.send(
      new PutObjectCommand({
        Bucket: this.bucket,
        Key: key,
        Body: bytes,
        ContentType: contentType,
      }),
    );
  }

  async delete(key: string): Promise<void> {
    await this.send(new DeleteObjectCommand({ Bucket: this.bucket, Key: key }));
  }

  // One attempt, aborted after the bound.
  private async send(command: PutObjectCommand | DeleteObjectCommand): Promise<void> {
    try {
      await this.client.send(command, { abortSignal: AbortSignal.timeout(STORAGE_TIMEOUT_MS) });
    } catch (error) {
      this.logger.warn(`Storage call failed: ${getErrorClass(error)}`);
      throw new StorageUnavailableError();
    }
  }
}

import type { CallHandler, ExecutionContext, NestInterceptor } from '@nestjs/common';
import type { Observable } from 'rxjs';

import { Injectable, PayloadTooLargeException } from '@nestjs/common';
import { catchError, throwError } from 'rxjs';

import { PhotoRuleError } from '../application/room-vocabulary.js';

// Turns the upload parser's size refusal into the catalog's rule error, so it replies 422.
@Injectable()
export class PhotoTooLargeInterceptor implements NestInterceptor {
  intercept(_context: ExecutionContext, next: CallHandler): Observable<unknown> {
    return next.handle().pipe(
      catchError((error: unknown) =>
        throwError(() =>
          error instanceof PayloadTooLargeException ? new PhotoRuleError('A photo must be at most 5 MB.') : error,
        ),
      ),
    );
  }
}

import type { ExecutionContext } from '@nestjs/common';
import type { Role } from '../domain/role.js';
import type { AuthenticatedCaller } from '../domain/verified-identity.js';
import type { AuthenticatedRequest } from './authenticated-request.js';

import { applyDecorators, createParamDecorator, SetMetadata } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiForbiddenResponse,
  ApiServiceUnavailableResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

import { errorReply } from '../../../shared/error-reply.js';

export const IS_PUBLIC_KEY = 'identity:isPublic';
export const ALLOWS_UNSYNCED_KEY = 'identity:allowsUnsynced';
export const ROLES_KEY = 'identity:roles';

// Opens the endpoint to callers without a token.
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);

// Admits a verified caller who has no user record yet.
export const AllowUnsynced = () => SetMetadata(ALLOWS_UNSYNCED_KEY, true);

export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);

// Restricts the endpoint to managers and documents the replies the guards can give.
export const ManagerOnly = () =>
  applyDecorators(
    Roles('MANAGER'),
    ApiBearerAuth(),
    ApiUnauthorizedResponse(errorReply('Missing or invalid token, or the user is not synced.')),
    ApiForbiddenResponse(errorReply('The caller is not a manager.')),
    ApiServiceUnavailableResponse(errorReply('Firebase signing keys are unreachable.')),
  );

export const CurrentIdentity = createParamDecorator(
  (_data: unknown, context: ExecutionContext): AuthenticatedCaller | undefined =>
    context.switchToHttp().getRequest<AuthenticatedRequest>().identity,
);

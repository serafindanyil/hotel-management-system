import type { Request } from 'express';
import type { AuthenticatedCaller } from '../domain/verified-identity.js';

export type AuthenticatedRequest = Request & { identity?: AuthenticatedCaller };

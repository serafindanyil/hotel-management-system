import type { CallerIdentity } from '../../identity/index.js';

import { Controller, Get } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiServiceUnavailableResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

import { CurrentIdentity } from '../../identity/index.js';

import { BonusQueries } from '../application/bonus-queries.js';
import { toBonusResponse } from './bonus-response.mapper.js';
import { BonusResponse } from './bonus.response.js';

import { errorReply } from '../../../shared/error-reply.js';
import { ForbiddenError } from '../../../shared/forbidden-error.js';

@Controller('bonus')
@ApiBearerAuth()
export class BonusController {
  constructor(private readonly queries: BonusQueries) {}

  @Get('me')
  @ApiOkResponse({ type: BonusResponse, description: 'The caller\'s balance and credited stays, newest credit first.' })
  @ApiUnauthorizedResponse(errorReply('Missing or invalid token, or the user is not synced.'))
  @ApiServiceUnavailableResponse(errorReply('Firebase signing keys are unreachable.'))
  async mine(@CurrentIdentity() caller: CallerIdentity | undefined): Promise<BonusResponse> {
    if (caller === undefined || caller.userId === null) throw new ForbiddenError();
    return toBonusResponse(await this.queries.mine({ userId: caller.userId }));
  }
}

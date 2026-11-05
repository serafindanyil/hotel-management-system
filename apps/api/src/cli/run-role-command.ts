import type { INestApplicationContext, Type } from '@nestjs/common';
import type { EnvironmentVariables } from '../config/environment-variables.js';
import type { RoleCommandInput, RoleCommandResult } from '../modules/identity/index.js';

import { userInfo } from 'node:os';

import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';

import { CliModule } from './cli.module.js';

import { DomainError } from '../shared/domain-error.js';
import { getErrorClass } from '../shared/error-class.js';
import { UpstreamUnavailableError } from '../shared/upstream-unavailable-error.js';

const EXIT_OK = 0;
const EXIT_FAILED = 1;
const EXIT_USAGE = 2;
const USAGE = 'Usage: <command> <email>';

interface RoleCommandHandler {
  execute(input: RoleCommandInput): Promise<RoleCommandResult>;
}

// The output names the account by its id and never echoes the email back.
const formatResult = (result: RoleCommandResult): string => {
  const state = result.changed ? 'changed' : 'already set, nothing changed';
  return `Account ${result.accountId}: role ${result.role} (${state}).`;
};

const describeFailure = (error: unknown): string => {
  if (error instanceof UpstreamUnavailableError) return 'Firebase is unreachable. Run the command again.';
  if (error instanceof DomainError) return error.message;
  return `The command failed (${getErrorClass(error)}).`;
};

const operatorOf = (app: INestApplicationContext): string => {
  const config = app.get<ConfigService<EnvironmentVariables, true>>(ConfigService);
  const configured: string | undefined = config.get('OPERATOR', { infer: true });
  return configured?.trim() || userInfo().username;
};

// pnpm forwards the `--` that separates its own options from the script's arguments, so skip it.
const emailArgument = (args: readonly string[]): string | undefined => args.find((arg) => arg !== '--');

// Runs one role command and exits: 0 on success, 1 on a failed change, 2 on a missing email.
export const runRoleCommand = async (
  args: readonly string[],
  handler: Type<RoleCommandHandler>,
): Promise<void> => {
  const email = emailArgument(args);
  if (!email) {
    process.stderr.write(`${USAGE}\n`);
    process.exit(EXIT_USAGE);
  }
  const app = await NestFactory.createApplicationContext(CliModule);
  let exitCode = EXIT_OK;
  try {
    const result = await app.get(handler).execute({ email, operator: operatorOf(app) });
    process.stdout.write(`${formatResult(result)}\n`);
  } catch (error) {
    process.stderr.write(`${describeFailure(error)}\n`);
    exitCode = EXIT_FAILED;
  } finally {
    await app.close().catch((error: unknown) => {
      process.stderr.write(`Closing the command failed (${getErrorClass(error)}).\n`);
      exitCode = EXIT_FAILED;
    });
  }
  // Firebase sockets of an abandoned call can keep the event loop alive, so exit explicitly.
  process.exit(exitCode);
};

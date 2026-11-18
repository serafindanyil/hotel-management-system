import type { ErrorCode } from './error-code.js';

export abstract class DomainError extends Error {
  abstract readonly code: ErrorCode;

  protected constructor(message: string) {
    super(message);
    this.name = new.target.name;
  }

  // Fields a subclass adds to the error reply, next to the code and the message.
  replyFields(): Record<string, unknown> {
    return {};
  }
}

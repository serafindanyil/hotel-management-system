import type { BlockingExtendFailure, ExtendFailure } from '../types/extend-booking';

export const isBlockingFailure = (failure: ExtendFailure): failure is BlockingExtendFailure =>
  failure.kind === 'signIn' || failure.kind === 'closed';

import type { QuoteRequest } from '@/shared/types';

import type { QuoteState } from '../types/booking-panel-view';

import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { isRuleViolatedError, queryKeys } from '@/shared/api';
import { quotesQuote } from '@/shared/types';

import { QUOTE_OPERATION } from '../config/booking-panel-config';

type UseStayQuoteOptions = { request: QuoteRequest; isEnabled: boolean };

export const useStayQuote = ({ request, isEnabled }: UseStayQuoteOptions) => {
  const query = useQuery({
    queryKey: queryKeys.endpoint(QUOTE_OPERATION, request),
    queryFn: ({ signal }) => quotesQuote({ body: request }, { signal }),
    enabled: isEnabled,
    placeholderData: keepPreviousData,
  });
  const quote = isEnabled ? (query.data ?? null) : null;
  const hasRuleError = isEnabled && isRuleViolatedError(query.error);
  const state: QuoteState = {
    quote,
    isLoading: isEnabled && query.isLoading,
    isUpdating: quote !== null && query.isFetching,
    isError: isEnabled && query.isError && !hasRuleError,
    ruleMessage: hasRuleError ? (query.error?.message ?? null) : null,
  };

  const refetchQuote = async () => {
    const result = await query.refetch();
    return result.isError ? undefined : result.data;
  };

  return { state, actions: { refetchQuote, retry: () => void query.refetch() } };
};

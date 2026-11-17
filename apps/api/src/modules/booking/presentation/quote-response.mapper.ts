import type { QuoteView } from '../application/quote-view.js';
import type { QuoteResponse } from './quote.response.js';

import { MoneyResponse } from '../../../infrastructure/http/money.response.js';

export const toQuoteResponse = (quote: QuoteView): QuoteResponse => ({
  ...quote,
  lines: quote.lines.map((line) => ({
    ...line,
    unitPrice: MoneyResponse.from(line.unitPrice),
    amount: MoneyResponse.from(line.amount),
  })),
  total: MoneyResponse.from(quote.total),
});

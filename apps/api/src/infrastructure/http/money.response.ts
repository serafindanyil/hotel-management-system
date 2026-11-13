import type { Currency, Money } from '../../shared/money.js';

// Every amount in a reply: integer kopiykas and the currency.
export class MoneyResponse {
  amountMinor: number;

  currency: Currency;

  static from(money: Money): MoneyResponse {
    return { amountMinor: money.amountMinor, currency: money.currency };
  }
}

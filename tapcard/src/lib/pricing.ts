export const YEARLY_PRICE_USD = 58.2;
export const YEARLY_MONTHLY_EQUIVALENT_USD = 4.85;
export const TRY_MONTH_PRICE_USD = 9.85;

export function formatUsd(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export const pricingCopy = {
  yearlyTitle: "Yearly membership",
  yearlyPrice: formatUsd(YEARLY_PRICE_USD),
  yearlyDetail: `Paid at once. Equals ${formatUsd(YEARLY_MONTHLY_EQUIVALENT_USD)} a month. Renews yearly.`,
  tryMonth: `Try month ${formatUsd(TRY_MONTH_PRICE_USD)}`,
  customization:
    "In-app customization is included. A person-designed card is available as an upsell. The design fee is not set yet.",
  billingOff:
    "Checkout is not switched on. Choose a plan on this page, then create an account. Payment will open after a billing rail is configured.",
} as const;

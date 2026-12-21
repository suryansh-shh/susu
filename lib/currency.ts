import type { CurrencyCode } from "@/types/store";

export interface CurrencyConfig {
  code: CurrencyCode;
  label: string;
  symbol: string;
  rateFromInr: number;
  locale: string;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  INR: {
    code: "INR",
    label: "India (INR ₹)",
    symbol: "Rs.",
    rateFromInr: 1,
    locale: "en-IN",
  },
  USD: {
    code: "USD",
    label: "United States (USD $)",
    symbol: "$",
    rateFromInr: 1 / 84,
    locale: "en-US",
  },
  GBP: {
    code: "GBP",
    label: "United Kingdom (GBP £)",
    symbol: "£",
    rateFromInr: 1 / 106,
    locale: "en-GB",
  },
  EUR: {
    code: "EUR",
    label: "Europe (EUR €)",
    symbol: "€",
    rateFromInr: 1 / 91,
    locale: "de-DE",
  },
};

export const CURRENCY_LIST: CurrencyConfig[] = Object.values(CURRENCIES);

export function formatPrice(amountInr: number, currency: CurrencyCode = "INR"): string {
  const cfg = CURRENCIES[currency] ?? CURRENCIES.INR;
  const converted = amountInr * cfg.rateFromInr;

  if (currency === "INR") {
    const formatted = new Intl.NumberFormat("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(converted);
    return `Rs. ${formatted}`;
  }

  return new Intl.NumberFormat(cfg.locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(converted);
}

'use client';

import React, { createContext, useContext, useState, ReactNode, useMemo } from 'react';

type Currency = {
  code: string;
  symbol: string;
  locale: string;
};

const currencies: { [key: string]: Currency } = {
  USD: { code: 'USD', symbol: '$', locale: 'en-US' },
  EUR: { code: 'EUR', symbol: '€', locale: 'de-DE' },
  GBP: { code: 'GBP', symbol: '£', locale: 'en-GB' },
  JPY: { code: 'JPY', symbol: '¥', locale: 'ja-JP' },
  INR: { code: 'INR', symbol: '₹', locale: 'en-IN' },
};

type CurrencyContextType = {
  currency: Currency;
  setCurrency: (code: string) => void;
  formatCurrency: (amount: number, options?: Intl.NumberFormatOptions) => string;
};

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currencyCode, setCurrencyCode] = useState<string>('INR');

  const setCurrency = (code: string) => {
    if (currencies[code]) {
      setCurrencyCode(code);
    }
  };

  const currency = useMemo(() => currencies[currencyCode], [currencyCode]);

  const formatCurrency = (amount: number, options: Intl.NumberFormatOptions = {}) => {
    return new Intl.NumberFormat(currency.locale, {
      style: 'currency',
      currency: currency.code,
      ...options,
    }).format(amount);
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, formatCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
}

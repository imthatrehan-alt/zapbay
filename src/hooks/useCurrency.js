import { useEffect, useState } from 'react';

// Hardcoded exchange rates (base: USD)
const EXCHANGE_RATES = {
  USD: 1,
  PKR: 280,
  EUR: 0.92,
  GBP: 0.78,
  AED: 3.67,
  SAR: 3.75,
  CAD: 1.36,
  AUD: 1.52,
  JPY: 149,
  CNY: 7.24,
};

const CURRENCY_SYMBOLS = {
  USD: '$',
  PKR: 'Rs.',
  EUR: '€',
  GBP: '£',
  AED: 'د.إ',
  SAR: 'ر.س',
  CAD: 'CA$',
  AUD: 'AU$',
  JPY: '¥',
  CNY: '¥',
};

export function useCurrency() {
  const [currencyCode, setCurrencyCode] = useState('USD');

  useEffect(() => {
    const saved = localStorage.getItem('currency');
    if (saved && EXCHANGE_RATES[saved]) {
      setCurrencyCode(saved);
    } else {
      setCurrencyCode('USD');
    }
  }, []);

  const rate = EXCHANGE_RATES[currencyCode] || 1;
  const symbol = CURRENCY_SYMBOLS[currencyCode] || '$';

  const convert = (amountUSD) => {
    const converted = amountUSD * rate;
    // Format with 2 decimal places
    return `${symbol} ${converted.toFixed(2)}`;
  };

  return { currencyCode, symbol, rate, convert };
}
/**
 * Currency formatting utilities for Iranian Rial
 */

export type CurrencyFormat = 'standard' | 'compact' | 'decimal'

/**
 * Formats a number as Iranian Rial currency
 * @param amount - The numeric amount to format
 * @param format - The format style (standard, compact, or decimal)
 * @param locale - The locale to use for number formatting (defaults to 'fa-IR')
 * @returns Formatted currency string with ریال suffix
 */
export const formatIranianRial = (
  amount: number,
  format: CurrencyFormat = 'standard',
  locale: string = 'fa-IR'
): string => {
  // Handle negative values
  const isNegative = amount < 0
  const absoluteAmount = Math.abs(amount)
  
  let formattedNumber: string
  
  switch (format) {
    case 'compact':
      if (absoluteAmount >= 1_000_000_000) {
        formattedNumber = new Intl.NumberFormat(locale).format(absoluteAmount / 1_000_000_000)
        return `${isNegative ? '-' : ''}${formattedNumber} میلیارد ریال`
      } else if (absoluteAmount >= 1_000_000) {
        formattedNumber = new Intl.NumberFormat(locale).format(absoluteAmount / 1_000_000)
        return `${isNegative ? '-' : ''}${formattedNumber} میلیون ریال`
      } else if (absoluteAmount >= 1_000) {
        formattedNumber = new Intl.NumberFormat(locale).format(absoluteAmount / 1_000)
        return `${isNegative ? '-' : ''}${formattedNumber} هزار ریال`
      }
      break
      
    case 'decimal':
      // For decimal format, show up to 2 decimal places if needed
      formattedNumber = new Intl.NumberFormat(locale, {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
      }).format(amount)
      return `${formattedNumber} ریال`
      
    case 'standard':
    default:
      // Standard format with thousand separators
      formattedNumber = new Intl.NumberFormat(locale).format(amount)
      return `${formattedNumber} ریال`
  }
  
  // Fallback for compact format with small numbers
  formattedNumber = new Intl.NumberFormat(locale).format(amount)
  return `${formattedNumber} ریال`
}

/**
 * Formats a number as Iranian Rial with abbreviated form (R)
 * Useful for space-constrained displays
 */
export const formatIranianRialShort = (
  amount: number,
  format: CurrencyFormat = 'standard',
  locale: string = 'fa-IR'
): string => {
  const formattedNumber = new Intl.NumberFormat(locale).format(amount)
  
  if (format === 'compact') {
    if (amount >= 1_000_000_000) {
      return `${(amount / 1_000_000_000).toFixed(1)}B R`
    } else if (amount >= 1_000_000) {
      return `${(amount / 1_000_000).toFixed(1)}M R`
    } else if (amount >= 1_000) {
      return `${(amount / 1_000).toFixed(1)}K R`
    }
  }
  
  return `${formattedNumber} R`
}

/**
 * Converts a currency value from one unit to another
 * Useful if values are stored in a different unit (e.g., cents to rials)
 */
export const convertCurrency = (
  amount: number,
  fromUnit: 'cents' | 'dollars' | 'rials' = 'dollars',
  toUnit: 'rials' = 'rials',
  exchangeRate: number = 42000 // Default USD to IRR rate
): number => {
  let baseAmount = amount
  
  // Convert to base unit (dollars)
  if (fromUnit === 'cents') {
    baseAmount = amount / 100
  } else if (fromUnit === 'rials') {
    baseAmount = amount / exchangeRate
  }
  
  // Convert to target unit
  if (toUnit === 'rials') {
    return baseAmount * exchangeRate
  }
  
  return baseAmount
}
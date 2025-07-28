/**
 * Utility functions for number localization
 * Converts Western numerals to Persian numerals and handles number formatting
 */

const PERSIAN_NUMBERS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']

/**
 * Converts Western numerals (0-9) to Persian numerals (۰-۹)
 * @param input - String or number to convert
 * @returns Converted string with Persian numerals
 */
export const toPersianNumbers = (input: string | number): string => {
  if (input === null || input === undefined) return ''
  
  return input.toString().replace(/[0-9]/g, (digit) => PERSIAN_NUMBERS[parseInt(digit)])
}

/**
 * Converts Persian numerals (۰-۹) to Western numerals (0-9)
 * @param input - String with Persian numerals
 * @returns Converted string with Western numerals
 */
export const toWesternNumbers = (input: string): string => {
  if (!input) return ''
  
  const persianToWestern: Record<string, string> = {
    '۰': '0',
    '۱': '1',
    '۲': '2',
    '۳': '3',
    '۴': '4',
    '۵': '5',
    '۶': '6',
    '۷': '7',
    '۸': '8',
    '۹': '9'
  }
  
  return input.replace(/[۰-۹]/g, (digit) => persianToWestern[digit] || digit)
}

/**
 * Formats a number according to locale (adds thousand separators, handles decimals)
 * @param value - Number to format
 * @param locale - Locale code ('fa' for Persian, 'en' for English)
 * @param options - Intl.NumberFormat options
 * @returns Formatted number string
 */
export const formatLocalizedNumber = (
  value: number | string,
  locale: string,
  options?: Intl.NumberFormatOptions
): string => {
  const numValue = typeof value === 'string' ? parseFloat(value) : value
  
  if (isNaN(numValue)) return value.toString()
  
  // Use Intl.NumberFormat for proper formatting
  const formatted = new Intl.NumberFormat(locale === 'fa' ? 'fa-IR' : 'en-US', options).format(numValue)
  
  // For Persian locale, ensure Persian numerals are used
  return locale === 'fa' ? toPersianNumbers(formatted) : formatted
}

/**
 * Formats a percentage value according to locale
 * @param value - Percentage value (0-100)
 * @param locale - Locale code
 * @param decimals - Number of decimal places
 * @returns Formatted percentage string
 */
export const formatLocalizedPercentage = (
  value: number,
  locale: string,
  decimals: number = 0
): string => {
  const formatted = formatLocalizedNumber(value, locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  })
  
  // Add percentage sign with proper spacing
  return locale === 'fa' ? `٪${formatted}` : `${formatted}%`
}

/**
 * Formats currency according to locale
 * @param value - Currency value
 * @param locale - Locale code
 * @param currency - Currency code (default: USD)
 * @returns Formatted currency string
 */
export const formatLocalizedCurrency = (
  value: number,
  locale: string,
  currency: string = 'USD'
): string => {
  // Special handling for IRR (Iranian Rial)
  if (currency === 'IRR') {
    const formatted = formatLocalizedNumber(value, locale, {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })
    
    // For Persian locale, add ریال suffix
    if (locale === 'fa' || locale === 'fa-IR') {
      return `${formatted} ریال`
    } else {
      return `${formatted} IRR`
    }
  }
  
  // Use standard Intl formatting for other currencies
  return formatLocalizedNumber(value, locale, {
    style: 'currency',
    currency: currency
  })
}

/**
 * Checks if current locale should use Persian numbers
 * @param locale - Locale code
 * @returns Boolean indicating if Persian numbers should be used
 */
export const shouldUsePersianNumbers = (locale: string): boolean => {
  return locale === 'fa' || locale === 'fa-IR'
}

/**
 * Formats a number in compact notation (e.g., 1K, 1M)
 * @param value - Number to format
 * @param locale - Locale code
 * @param decimals - Number of decimal places
 * @returns Formatted compact number string
 */
export const formatCompactNumber = (
  value: number,
  locale: string,
  decimals: number = 0
): string => {
  const isPersian = locale === 'fa' || locale === 'fa-IR'
  
  // Define suffixes for different magnitudes
  const suffixes = isPersian
    ? [
        { value: 1e12, suffix: ' تریلیون' },
        { value: 1e9, suffix: ' میلیارد' },
        { value: 1e6, suffix: ' میلیون' },
        { value: 1e3, suffix: ' هزار' },
      ]
    : [
        { value: 1e12, suffix: 'T' },
        { value: 1e9, suffix: 'B' },
        { value: 1e6, suffix: 'M' },
        { value: 1e3, suffix: 'K' },
      ]
  
  // Find appropriate suffix
  for (const { value: threshold, suffix } of suffixes) {
    if (Math.abs(value) >= threshold) {
      const formatted = formatLocalizedNumber(
        value / threshold,
        locale,
        {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        }
      )
      return formatted + suffix
    }
  }
  
  // No suffix needed
  return formatLocalizedNumber(value, locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}
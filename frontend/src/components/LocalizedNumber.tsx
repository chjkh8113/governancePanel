import { useTranslation } from 'react-i18next'
import { formatLocalizedNumber, formatLocalizedPercentage, formatLocalizedCurrency, formatCompactNumber } from '../utils/numberLocalization'

interface LocalizedNumberProps {
  value: number | string
  format?: 'number' | 'percentage' | 'currency' | 'compact'
  decimals?: number
  currency?: string
  className?: string
  showSign?: boolean // For showing + or - signs
}

/**
 * Component for displaying localized numbers
 * Automatically converts numbers to Persian numerals when in Persian locale
 */
const LocalizedNumber = ({
  value,
  format = 'number',
  decimals,
  currency = 'IRR',
  className = '',
  showSign = false
}: LocalizedNumberProps) => {
  const { i18n } = useTranslation()
  const locale = i18n.language
  
  // Handle null/undefined values
  if (value === null || value === undefined) return <span className={className}>-</span>
  
  // Convert string to number if needed
  const numValue = typeof value === 'string' ? parseFloat(value) : value
  
  if (isNaN(numValue)) return <span className={className}>{value}</span>
  
  let formattedValue: string
  
  switch (format) {
    case 'percentage':
      formattedValue = formatLocalizedPercentage(numValue, locale, decimals)
      break
    case 'currency':
      formattedValue = formatLocalizedCurrency(numValue, locale, currency)
      break
    case 'compact':
      formattedValue = formatCompactNumber(numValue, locale, decimals ?? 1)
      break
    default: {
      const options: Intl.NumberFormatOptions = {}
      if (decimals !== undefined) {
        options.minimumFractionDigits = decimals
        options.maximumFractionDigits = decimals
      }
      formattedValue = formatLocalizedNumber(numValue, locale, options)
    }
  }
  
  // Add sign if requested and positive
  if (showSign && numValue > 0) {
    formattedValue = `+${formattedValue}`
  }
  
  return <span className={className}>{formattedValue}</span>
}

export default LocalizedNumber
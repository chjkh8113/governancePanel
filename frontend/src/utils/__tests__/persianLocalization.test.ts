import { describe, it, expect } from 'vitest'
import { formatCompactNumber, formatLocalizedCurrency, toPersianNumbers } from '../numberLocalization'
import { formatLocalizedDateTime, formatRelativeTime } from '../dateLocalization'

describe('Persian Localization', () => {
  describe('Number Formatting', () => {
    it('should convert numbers to Persian numerals', () => {
      expect(toPersianNumbers(1234567890)).toBe('۱۲۳۴۵۶۷۸۹۰')
      expect(toPersianNumbers('123.45')).toBe('۱۲۳.۴۵')
    })

    it('should format currency with ریال for Persian', () => {
      expect(formatLocalizedCurrency(1000000, 'fa', 'IRR')).toBe('۱٬۰۰۰٬۰۰۰ ریال')
      expect(formatLocalizedCurrency(1000000, 'en', 'IRR')).toBe('1,000,000 IRR')
    })

    it('should format compact numbers with Persian suffixes', () => {
      expect(formatCompactNumber(1000, 'fa')).toBe('۱ هزار')
      expect(formatCompactNumber(1500000, 'fa', 1)).toBe('۱٫۵ میلیون')
      expect(formatCompactNumber(2500000000, 'fa', 1)).toBe('۲٫۵ میلیارد')
      
      // English compact formatting
      expect(formatCompactNumber(1000, 'en')).toBe('1K')
      expect(formatCompactNumber(1500000, 'en', 1)).toBe('1.5M')
    })
  })

  describe('Date Formatting', () => {
    const testDate = new Date('2024-01-20T10:30:00Z')
    
    it('should format date-time with Persian numerals', () => {
      // Note: The exact output depends on the timezone
      const formatted = formatLocalizedDateTime(testDate, 'fa')
      expect(formatted).toMatch(/۱۴۰۲/)  // Persian year
      expect(formatted).toMatch(/[۰-۹]{2}:[۰-۹]{2}:[۰-۹]{2}/)  // Time in Persian numerals
    })

    it('should format relative time with Persian numerals', () => {
      // This test is tricky as it depends on current time
      // We'll just check that it returns Persian text
      const relativeTime = formatRelativeTime(new Date(Date.now() - 2 * 60 * 60 * 1000), 'fa')
      expect(relativeTime).toMatch(/[۰-۹]/)  // Should contain Persian numerals
    })
  })
})
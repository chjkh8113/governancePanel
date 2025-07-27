import { describe, it, expect } from 'vitest'
import {
  toPersianNumbers,
  toWesternNumbers,
  formatLocalizedNumber,
  formatLocalizedPercentage,
  formatLocalizedCurrency,
  shouldUsePersianNumbers
} from '../numberLocalization'

describe('numberLocalization', () => {
  describe('toPersianNumbers', () => {
    it('should convert Western numerals to Persian numerals', () => {
      expect(toPersianNumbers('123')).toBe('۱۲۳')
      expect(toPersianNumbers('0123456789')).toBe('۰۱۲۳۴۵۶۷۸۹')
      expect(toPersianNumbers(456)).toBe('۴۵۶')
    })

    it('should handle decimal numbers', () => {
      expect(toPersianNumbers('12.34')).toBe('۱۲.۳۴')
      expect(toPersianNumbers(56.78)).toBe('۵۶.۷۸')
    })

    it('should handle empty or null values', () => {
      expect(toPersianNumbers('')).toBe('')
      expect(toPersianNumbers(null as any)).toBe('')
      expect(toPersianNumbers(undefined as any)).toBe('')
    })

    it('should preserve non-numeric characters', () => {
      expect(toPersianNumbers('abc123def')).toBe('abc۱۲۳def')
      expect(toPersianNumbers('$100.50')).toBe('$۱۰۰.۵۰')
    })
  })

  describe('toWesternNumbers', () => {
    it('should convert Persian numerals to Western numerals', () => {
      expect(toWesternNumbers('۱۲۳')).toBe('123')
      expect(toWesternNumbers('۰۱۲۳۴۵۶۷۸۹')).toBe('0123456789')
    })

    it('should handle mixed content', () => {
      expect(toWesternNumbers('abc۱۲۳def')).toBe('abc123def')
      expect(toWesternNumbers('$۱۰۰.۵۰')).toBe('$100.50')
    })

    it('should handle empty values', () => {
      expect(toWesternNumbers('')).toBe('')
    })
  })

  describe('formatLocalizedNumber', () => {
    it('should format numbers for English locale', () => {
      expect(formatLocalizedNumber(1234.56, 'en')).toBe('1,234.56')
      expect(formatLocalizedNumber(1000000, 'en')).toBe('1,000,000')
    })

    it('should format numbers for Persian locale with Persian numerals', () => {
      const result = formatLocalizedNumber(1234.56, 'fa')
      expect(result).toContain('۱')
      expect(result).toContain('۲')
      expect(result).toContain('۳')
      expect(result).toContain('۴')
    })

    it('should handle string inputs', () => {
      expect(formatLocalizedNumber('1234.56', 'en')).toBe('1,234.56')
    })

    it('should handle invalid inputs', () => {
      expect(formatLocalizedNumber('invalid', 'en')).toBe('invalid')
      expect(formatLocalizedNumber(NaN, 'en')).toBe('NaN')
    })

    it('should respect formatting options', () => {
      const options = { minimumFractionDigits: 2, maximumFractionDigits: 2 }
      expect(formatLocalizedNumber(1234, 'en', options)).toBe('1,234.00')
      expect(formatLocalizedNumber(1234.567, 'en', options)).toBe('1,234.57')
    })
  })

  describe('formatLocalizedPercentage', () => {
    it('should format percentages for English locale', () => {
      expect(formatLocalizedPercentage(50, 'en')).toBe('50%')
      expect(formatLocalizedPercentage(50.5, 'en', 1)).toBe('50.5%')
      expect(formatLocalizedPercentage(50.55, 'en', 2)).toBe('50.55%')
    })

    it('should format percentages for Persian locale', () => {
      const result = formatLocalizedPercentage(50, 'fa')
      expect(result).toBe('٪۵۰')
    })

    it('should handle decimal places', () => {
      expect(formatLocalizedPercentage(50.567, 'en', 2)).toBe('50.57%')
      expect(formatLocalizedPercentage(50.1, 'en', 0)).toBe('50%')
    })
  })

  describe('formatLocalizedCurrency', () => {
    it('should format currency for English locale', () => {
      const result = formatLocalizedCurrency(1234.56, 'en', 'USD')
      expect(result).toContain('1,234.56')
      expect(result).toContain('$')
    })

    it('should format currency for Persian locale', () => {
      const result = formatLocalizedCurrency(1234.56, 'fa', 'IRR')
      // IRR doesn't use decimal places, so it rounds to 1235
      expect(result).toContain('۱')
      expect(result).toContain('۲')
      expect(result).toContain('۳')
      expect(result).toContain('۵')
      expect(result).toContain('ریال')
    })

    it('should use default USD currency', () => {
      const result = formatLocalizedCurrency(100, 'en')
      expect(result).toContain('$')
      expect(result).toContain('100')
    })
  })

  describe('shouldUsePersianNumbers', () => {
    it('should return true for Persian locales', () => {
      expect(shouldUsePersianNumbers('fa')).toBe(true)
      expect(shouldUsePersianNumbers('fa-IR')).toBe(true)
    })

    it('should return false for non-Persian locales', () => {
      expect(shouldUsePersianNumbers('en')).toBe(false)
      expect(shouldUsePersianNumbers('en-US')).toBe(false)
      expect(shouldUsePersianNumbers('ar')).toBe(false)
    })
  })
})
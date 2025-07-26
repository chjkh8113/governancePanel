import { describe, it, expect } from 'vitest'
import { formatIranianRial, formatIranianRialShort, convertCurrency } from './currencyFormatter'

describe('currencyFormatter', () => {
  describe('formatIranianRial', () => {
    it('should format standard currency correctly', () => {
      // Test with English locale to get predictable results
      expect(formatIranianRial(1000000, 'standard', 'en-US')).toBe('1,000,000 ریال')
      expect(formatIranianRial(1234567, 'standard', 'en-US')).toBe('1,234,567 ریال')
      expect(formatIranianRial(0, 'standard', 'en-US')).toBe('0 ریال')
    })

    it('should format negative values correctly', () => {
      expect(formatIranianRial(-1000000, 'standard', 'en-US')).toBe('-1,000,000 ریال')
      expect(formatIranianRial(-500, 'standard', 'en-US')).toBe('-500 ریال')
    })

    it('should format compact currency correctly', () => {
      expect(formatIranianRial(1000000000, 'compact', 'en-US')).toBe('1 میلیارد ریال')
      expect(formatIranianRial(2500000000, 'compact', 'en-US')).toBe('2.5 میلیارد ریال')
      expect(formatIranianRial(1000000, 'compact', 'en-US')).toBe('1 میلیون ریال')
      expect(formatIranianRial(1500000, 'compact', 'en-US')).toBe('1.5 میلیون ریال')
      expect(formatIranianRial(1000, 'compact', 'en-US')).toBe('1 هزار ریال')
      expect(formatIranianRial(2500, 'compact', 'en-US')).toBe('2.5 هزار ریال')
      expect(formatIranianRial(999, 'compact', 'en-US')).toBe('999 ریال')
    })

    it('should format decimal currency correctly', () => {
      expect(formatIranianRial(1000.5, 'decimal', 'en-US')).toBe('1,000.5 ریال')
      expect(formatIranianRial(1000.99, 'decimal', 'en-US')).toBe('1,000.99 ریال')
      expect(formatIranianRial(1000, 'decimal', 'en-US')).toBe('1,000 ریال')
    })

    it('should handle different locales', () => {
      // English locale uses comma for thousands
      expect(formatIranianRial(1000000, 'standard', 'en-US')).toBe('1,000,000 ریال')
      
      // Persian locale uses Persian digits
      const persianFormatted = formatIranianRial(1000000, 'standard', 'fa-IR')
      expect(persianFormatted).toContain('ریال')
      // Persian digits: ۰۱۲۳۴۵۶۷۸۹
      expect(persianFormatted).toMatch(/[۰-۹]+/)
    })
  })

  describe('formatIranianRialShort', () => {
    it('should format with abbreviated R suffix', () => {
      expect(formatIranianRialShort(1000000, 'standard', 'en-US')).toBe('1,000,000 R')
      expect(formatIranianRialShort(500, 'standard', 'en-US')).toBe('500 R')
    })

    it('should format compact with English abbreviations', () => {
      expect(formatIranianRialShort(1000000000, 'compact', 'en-US')).toBe('1.0B R')
      expect(formatIranianRialShort(1500000000, 'compact', 'en-US')).toBe('1.5B R')
      expect(formatIranianRialShort(1000000, 'compact', 'en-US')).toBe('1.0M R')
      expect(formatIranianRialShort(1500000, 'compact', 'en-US')).toBe('1.5M R')
      expect(formatIranianRialShort(1000, 'compact', 'en-US')).toBe('1.0K R')
      expect(formatIranianRialShort(999, 'compact', 'en-US')).toBe('999 R')
    })
  })

  describe('convertCurrency', () => {
    it('should convert from dollars to rials', () => {
      expect(convertCurrency(1, 'dollars', 'rials', 42000)).toBe(42000)
      expect(convertCurrency(100, 'dollars', 'rials', 42000)).toBe(4200000)
    })

    it('should convert from cents to rials', () => {
      expect(convertCurrency(100, 'cents', 'rials', 42000)).toBe(42000)
      expect(convertCurrency(1000, 'cents', 'rials', 42000)).toBe(420000)
    })

    it('should convert from rials to rials (no change)', () => {
      expect(convertCurrency(42000, 'rials', 'rials', 42000)).toBe(42000)
    })

    it('should use custom exchange rates', () => {
      expect(convertCurrency(1, 'dollars', 'rials', 50000)).toBe(50000)
      expect(convertCurrency(1, 'dollars', 'rials', 30000)).toBe(30000)
    })
  })
})
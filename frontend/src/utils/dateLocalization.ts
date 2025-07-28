/**
 * Date localization utilities for Persian (Jalali) calendar
 */

import moment from 'moment-jalaali'
import { toPersianNumbers } from './numberLocalization'

// Configure moment-jalaali
moment.loadPersian({ usePersianDigits: false, dialect: 'persian-modern' })

// Jalali month names
const JALALI_MONTHS = {
  short: ['فرو', 'ارد', 'خرد', 'تیر', 'مرد', 'شهر', 'مهر', 'آبا', 'آذر', 'دی', 'بهم', 'اسف'],
  long: ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند']
}

// Gregorian month names (for English)
const GREGORIAN_MONTHS = {
  short: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  long: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
}

/**
 * Formats a date according to locale (Jalali for Persian, Gregorian for English)
 * @param date - Date to format (string, Date object, or timestamp)
 * @param locale - Locale code ('fa' for Persian, 'en' for English)
 * @param format - Format type ('short', 'long', 'numeric')
 * @returns Formatted date string
 */
export const formatLocalizedDate = (
  date: string | Date | number,
  locale: string,
  format: 'short' | 'long' | 'numeric' = 'short'
): string => {
  const momentDate = moment(date)
  
  if (locale === 'fa' || locale === 'fa-IR') {
    // Convert to Jalali
    let formatted: string
    switch (format) {
      case 'numeric':
        formatted = momentDate.format('jYYYY/jMM/jDD')
        break
      case 'long':
        formatted = momentDate.format('jDD jMMMM jYYYY')
        break
      case 'short':
      default:
        formatted = momentDate.format('jYYYY/jM/jD')
    }
    // Convert to Persian numerals
    return toPersianNumbers(formatted)
  } else {
    // Use Gregorian calendar for English
    switch (format) {
      case 'numeric':
        return momentDate.format('YYYY/MM/DD')
      case 'long':
        return momentDate.format('MMMM DD, YYYY')
      case 'short':
      default:
        return momentDate.format('MMM DD, YYYY')
    }
  }
}

/**
 * Gets localized month name
 * @param monthIndex - Month index (0-11 for Gregorian, 0-11 for Jalali)
 * @param locale - Locale code
 * @param format - 'short' or 'long'
 * @returns Localized month name
 */
export const getLocalizedMonthName = (
  monthIndex: number,
  locale: string,
  format: 'short' | 'long' = 'short'
): string => {
  if (locale === 'fa' || locale === 'fa-IR') {
    return JALALI_MONTHS[format][monthIndex]
  } else {
    return GREGORIAN_MONTHS[format][monthIndex]
  }
}

/**
 * Gets localized month names from a date
 * @param date - Date object or string
 * @param locale - Locale code
 * @param format - 'short' or 'long'
 * @returns Localized month name
 */
export const getMonthNameFromDate = (
  date: string | Date | number,
  locale: string,
  format: 'short' | 'long' = 'short'
): string => {
  const momentDate = moment(date)
  
  if (locale === 'fa' || locale === 'fa-IR') {
    const jalaliMonth = momentDate.jMonth()
    return JALALI_MONTHS[format][jalaliMonth]
  } else {
    const gregorianMonth = momentDate.month()
    return GREGORIAN_MONTHS[format][gregorianMonth]
  }
}

/**
 * Formats relative time (e.g., "2 hours ago", "3 days ago")
 * @param date - Date to compare
 * @param locale - Locale code
 * @returns Localized relative time string
 */
export const formatRelativeTime = (
  date: string | Date | number,
  locale: string
): string => {
  const momentDate = moment(date)
  
  if (locale === 'fa' || locale === 'fa-IR') {
    // Set Persian locale for moment
    momentDate.locale('fa')
    const relativeTime = momentDate.fromNow()
    // Convert to Persian numerals
    return toPersianNumbers(relativeTime)
  } else {
    momentDate.locale('en')
    return momentDate.fromNow()
  }
}

/**
 * Gets the current Jalali date components
 * @returns Object with Jalali year, month, and day
 */
export const getCurrentJalaliDate = (): { year: number; month: number; day: number } => {
  const now = moment()
  return {
    year: now.jYear(),
    month: now.jMonth(),
    day: now.jDate()
  }
}

/**
 * Converts a Gregorian date to Jalali
 * @param date - Gregorian date
 * @returns Jalali date components
 */
export const gregorianToJalali = (date: string | Date | number): { year: number; month: number; day: number } => {
  const momentDate = moment(date)
  return {
    year: momentDate.jYear(),
    month: momentDate.jMonth(),
    day: momentDate.jDate()
  }
}

/**
 * Converts a Jalali date to Gregorian
 * @param year - Jalali year
 * @param month - Jalali month (0-11)
 * @param day - Jalali day
 * @returns Gregorian Date object
 */
export const jalaliToGregorian = (year: number, month: number, day: number): Date => {
  return moment(`${year}/${month + 1}/${day}`, 'jYYYY/jM/jD').toDate()
}

/**
 * Formats a date-time according to locale (includes time)
 * @param date - Date to format
 * @param locale - Locale code
 * @param includeSeconds - Whether to include seconds
 * @returns Formatted date-time string
 */
export const formatLocalizedDateTime = (
  date: string | Date | number,
  locale: string,
  includeSeconds = true
): string => {
  const momentDate = moment(date)
  
  if (locale === 'fa' || locale === 'fa-IR') {
    // Format for Persian with Jalali calendar
    const dateFormat = 'jYYYY/jMM/jDD'
    const timeFormat = includeSeconds ? 'HH:mm:ss' : 'HH:mm'
    const formatted = momentDate.format(`${dateFormat} - ${timeFormat}`)
    
    // Convert to Persian numerals
    return toPersianNumbers(formatted)
  } else {
    // Format for English
    const format = includeSeconds 
      ? 'YYYY/MM/DD - HH:mm:ss'
      : 'YYYY/MM/DD - HH:mm'
    return momentDate.format(format)
  }
}
/**
 * Jalali Calendar Utilities and Business Patterns
 * 
 * This file contains utilities for Persian calendar handling and business intelligence
 * specific to Iranian market patterns including Nowruz holidays and seasonal sales peaks.
 */

export interface JalaliBusinessPeriod {
  type: 'nowruz' | 'peak_q2' | 'peak_q4' | 'normal' | 'low'
  description: string
  salesMultiplier: number // Normal period = 1.0, Nowruz < 0.1, Peaks > 1.5
}

export interface JalaliDate {
  year: number
  month: number // 1-12 (Farvardin to Esfand)
  day: number
  monthName: string
  quarter: number
  isHoliday: boolean
}

// Persian month names
export const JALALI_MONTHS = [
  'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
  'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'
] as const

export const JALALI_MONTHS_EN = [
  'Farvardin', 'Ordibehesht', 'Khordad', 'Tir', 'Mordad', 'Shahrivar',
  'Mehr', 'Aban', 'Azar', 'Dey', 'Bahman', 'Esfand'
] as const

/**
 * Converts a Gregorian date to approximate Jalali date
 * Note: This is a simplified conversion for business logic demonstration
 */
export function approximateJalaliDate(gregorianDate: Date): JalaliDate {
  const month = gregorianDate.getMonth() + 1
  const day = gregorianDate.getDate()
  
  // Approximate mapping (simplified for demo purposes)
  let jalaliMonth: number
  const jalaliDay = day
  
  if (month >= 3 && month <= 5) { // Spring -> Q1
    jalaliMonth = month - 2 // Mar=1(Farvardin), Apr=2(Ordibehesht), May=3(Khordad)
  } else if (month >= 6 && month <= 8) { // Summer -> Q2
    jalaliMonth = month - 2 // Jun=4(Tir), Jul=5(Mordad), Aug=6(Shahrivar)
  } else if (month >= 9 && month <= 11) { // Autumn -> Q3
    jalaliMonth = month - 2 // Sep=7(Mehr), Oct=8(Aban), Nov=9(Azar)
  } else { // Winter -> Q4
    jalaliMonth = month >= 12 ? 10 : month + 9 // Dec=10(Dey), Jan=11(Bahman), Feb=12(Esfand)
  }
  
  const jalaliYear = gregorianDate.getFullYear() - 621 // Approximate
  const quarter = Math.ceil(jalaliMonth / 3)
  
  return {
    year: jalaliYear,
    month: jalaliMonth,
    day: jalaliDay,
    monthName: JALALI_MONTHS[jalaliMonth - 1],
    quarter,
    isHoliday: isNowruzPeriod(jalaliMonth, jalaliDay)
  }
}

/**
 * Checks if a given Jalali date falls within Nowruz holiday period
 * (First 15 days of Farvardin)
 */
export function isNowruzPeriod(month: number, day: number): boolean {
  return month === 1 && day <= 15
}

/**
 * Determines business period type based on Jalali date
 */
export function getBusinessPeriod(jalaliDate: JalaliDate): JalaliBusinessPeriod {
  const { month, day, quarter } = jalaliDate
  
  // Nowruz holiday period (first 15 days of Farvardin)
  if (isNowruzPeriod(month, day)) {
    return {
      type: 'nowruz',
      description: 'دوره نوروز - فعالیت تجاری بسیار کم',
      salesMultiplier: 0.05 // 5% of normal activity
    }
  }
  
  // End of Q2 peak (end of Shahrivar - month 6)
  if (month === 6 && day >= 25) {
    return {
      type: 'peak_q2',
      description: 'اوج فروش پایان فصل دوم',
      salesMultiplier: 1.8
    }
  }
  
  // End of Q4 peak (end of Esfand - month 12)
  if (month === 12 && day >= 25) {
    return {
      type: 'peak_q4',
      description: 'اوج فروش پایان سال',
      salesMultiplier: 2.2
    }
  }
  
  // Q2 and Q4 generally higher activity
  if (quarter === 2 || quarter === 4) {
    return {
      type: 'normal',
      description: 'دوره فعالیت معمول',
      salesMultiplier: 1.2
    }
  }
  
  // Default normal period
  return {
    type: 'normal',
    description: 'دوره فعالیت معمول',
    salesMultiplier: 1.0
  }
}

/**
 * Applies Persian business patterns to sales data
 */
export function applyPersianBusinessPatterns(
  baseValue: number, 
  date: Date, 
  includeRandomVariation = true
): number {
  const jalaliDate = approximateJalaliDate(date)
  const businessPeriod = getBusinessPeriod(jalaliDate)
  
  let adjustedValue = baseValue * businessPeriod.salesMultiplier
  
  // Add seasonal patterns for more realism
  if (includeRandomVariation) {
    const seasonalVariation = 1 + (Math.random() - 0.5) * 0.3 // ±15% variation
    adjustedValue *= seasonalVariation
  }
  
  return Math.max(0, Math.round(adjustedValue))
}

/**
 * Gets Persian week order (Saturday to Friday)
 */
export function getPersianWeekDays(): string[] {
  return ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه']
}

/**
 * Gets Persian week order in English
 */
export function getPersianWeekDaysEn(): string[] {
  return ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri']
}

/**
 * Formats Jalali date for display
 */
export function formatJalaliDate(jalaliDate: JalaliDate, locale: 'fa' | 'en' = 'fa'): string {
  const monthName = locale === 'fa' ? jalaliDate.monthName : JALALI_MONTHS_EN[jalaliDate.month - 1]
  return `${jalaliDate.day} ${monthName} ${jalaliDate.year}`
}
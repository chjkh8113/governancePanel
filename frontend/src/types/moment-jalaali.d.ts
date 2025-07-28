declare module 'moment-jalaali' {
  import moment from 'moment'
  
  interface MomentJalaali extends moment.Moment {
    jYear(): number
    jYear(y: number): MomentJalaali
    jMonth(): number
    jMonth(M: number): MomentJalaali
    jDate(): number
    jDate(d: number): MomentJalaali
    jDay(): number
    jDayOfYear(): number
    jWeek(): number
    jWeekYear(): number
    format(format?: string): string
  }
  
  interface MomentJalaaliStatic extends moment.MomentStatic {
    (inp?: moment.MomentInput, format?: moment.MomentFormatSpecification, strict?: boolean): MomentJalaali
    (inp?: moment.MomentInput, format?: moment.MomentFormatSpecification, language?: string, strict?: boolean): MomentJalaali
    loadPersian(options?: { usePersianDigits?: boolean; dialect?: string }): void
  }
  
  const momentJalaali: MomentJalaaliStatic
  
  export = momentJalaali
}
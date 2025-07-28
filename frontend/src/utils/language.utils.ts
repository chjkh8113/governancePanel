import i18n from '../config/i18n.config'
import { formatLocalizedNumber, formatLocalizedCurrency, formatCompactNumber } from './numberLocalization'

export type SupportedLanguage = 'en' | 'fa'

export const languageConfig = {
  primary: 'fa' as SupportedLanguage,
  secondary: 'en' as SupportedLanguage,
  fallback: 'en' as SupportedLanguage,
}

export const languages = {
  en: {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    direction: 'ltr' as const,
  },
  fa: {
    code: 'fa',
    name: 'Persian',
    nativeName: 'فارسی',
    direction: 'rtl' as const,
  },
} as const

export const getCurrentLanguage = (): SupportedLanguage => {
  return (i18n.language as SupportedLanguage) || languageConfig.fallback
}

export const changeLanguage = async (lang: SupportedLanguage): Promise<void> => {
  await i18n.changeLanguage(lang)
}

export const getLanguageDirection = (lang?: SupportedLanguage): 'ltr' | 'rtl' => {
  const currentLang = lang || getCurrentLanguage()
  return languages[currentLang].direction
}

export const isRTL = (lang?: SupportedLanguage): boolean => {
  return getLanguageDirection(lang) === 'rtl'
}

export const formatNumber = (number: number, lang?: SupportedLanguage): string => {
  const currentLang = lang || getCurrentLanguage()
  return formatLocalizedNumber(number, currentLang)
}

export const formatCurrency = (amount: number, lang?: SupportedLanguage): string => {
  const currentLang = lang || getCurrentLanguage()
  return formatLocalizedCurrency(amount, currentLang, 'IRR')
}

export const formatCompact = (number: number, lang?: SupportedLanguage, decimals?: number): string => {
  const currentLang = lang || getCurrentLanguage()
  return formatCompactNumber(number, currentLang, decimals ?? 1)
}
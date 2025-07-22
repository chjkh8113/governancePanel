import { createContext, useState, useEffect, ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { SupportedLanguage, changeLanguage, getLanguageDirection, languageConfig } from '../utils/language.utils'

export interface LanguageContextType {
  currentLanguage: SupportedLanguage
  setLanguage: (language: SupportedLanguage) => Promise<void>
  direction: 'ltr' | 'rtl'
  isRTL: boolean
  toggleDirection: () => void
  setDirection: (direction: 'ltr' | 'rtl') => void
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

interface LanguageProviderProps {
  children: ReactNode
}

export const LanguageProvider = ({ children }: LanguageProviderProps) => {
  const { i18n } = useTranslation()
  const [currentLanguage, setCurrentLanguage] = useState<SupportedLanguage>(languageConfig.primary)
  const [direction, setDirectionState] = useState<'ltr' | 'rtl'>('rtl')

  useEffect(() => {
    // Initialize language and direction based on i18n
    const lang = (i18n.language as SupportedLanguage) || languageConfig.primary
    const dir = getLanguageDirection(lang)
    
    setCurrentLanguage(lang)
    setDirectionState(dir)
  }, [i18n.language])

  const setLanguage = async (language: SupportedLanguage) => {
    try {
      await changeLanguage(language)
      const newDirection = getLanguageDirection(language)
      setCurrentLanguage(language)
      setDirectionState(newDirection)
    } catch (error) {
      console.error('Failed to change language:', error)
    }
  }

  const setDirection = (newDirection: 'ltr' | 'rtl') => {
    setDirectionState(newDirection)
  }

  const toggleDirection = () => {
    setDirectionState(prev => prev === 'ltr' ? 'rtl' : 'ltr')
  }

  const value: LanguageContextType = {
    currentLanguage,
    setLanguage,
    direction,
    isRTL: direction === 'rtl',
    toggleDirection,
    setDirection,
  }

  return (
    <LanguageContext.Provider value={value}>
      <div 
        dir={direction} 
        lang={currentLanguage}
        className={direction === 'rtl' ? 'rtl' : 'ltr'}
      >
        {children}
      </div>
    </LanguageContext.Provider>
  )
}
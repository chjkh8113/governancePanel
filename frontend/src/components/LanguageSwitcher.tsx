import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Languages, ChevronDown } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import { languages } from '../utils/language.utils'

const LanguageSwitcher = () => {
  const { t } = useTranslation()
  const { currentLanguage, setLanguage, direction } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)

  const handleLanguageChange = async (langCode: 'en' | 'fa') => {
    await setLanguage(langCode)
    setIsOpen(false)
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`compact-btn-sm rounded-md hover:text-text-primary hover:bg-bg-secondary focus:outline-none focus:ring-2 focus:ring-blue-500 text-text-secondary flex items-center gap-1`}
        title={t('common.language.switch-language')}
      >
        <Languages className="icon-sm" />
        <span className="hidden sm:block text-xs font-medium">
          {languages[currentLanguage].nativeName}
        </span>
        <ChevronDown className={`icon-xs transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
          />
          <div className={`absolute top-full mt-1 z-20 bg-bg-primary border border-border-primary rounded-md shadow-lg min-w-[140px] ${
            direction === 'rtl' ? 'left-0' : 'right-0'
          }`}>
            {Object.entries(languages).map(([code, lang]) => (
              <button
                key={code}
                onClick={() => handleLanguageChange(code as 'en' | 'fa')}
                className={`w-full text-left compact-btn-sm hover:bg-bg-secondary first:rounded-t-md last:rounded-b-md flex items-center justify-between ${
                  currentLanguage === code ? 'bg-blue-50 text-blue-700' : 'text-text-secondary'
                }`}
              >
                <span className="font-medium">{lang.nativeName}</span>
                <span className="text-xs text-text-tertiary">{lang.name}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default LanguageSwitcher
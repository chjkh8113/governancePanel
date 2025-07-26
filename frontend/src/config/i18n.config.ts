import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

// Import translation files
import enCommon from '../locales/en/common.json'
import faCommon from '../locales/fa/common.json'

// The JSON files have mixed structure - some keys under 'common' and others at root
// We need to merge everything into the common namespace
const resources = {
  en: {
    common: {
      ...enCommon,
      ...enCommon.common
    },
  },
  fa: {
    common: {
      ...faCommon,
      ...faCommon.common
    },
  },
}

// Log when i18n is ready
i18n.on('initialized', (options) => {
  if (process.env.NODE_ENV === 'development') {
    console.log('i18n initialized with modular structure:', {
      lng: options.lng,
      fallbackLng: options.fallbackLng,
      defaultNS: options.defaultNS,
      resources: Object.keys(options.resources || {})
    })
  }
})

i18n.on('loaded', (loaded) => {
  if (process.env.NODE_ENV === 'development') {
    console.log('i18n translations loaded:', loaded)
  }
})

i18n.on('failedLoading', (lng, ns, msg) => {
  console.error(`Failed loading ${lng}/${ns}: ${msg}`)
})

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    defaultNS: 'common',
    lng: 'fa', // Set Persian as default language
    
    // Debug mode - set to false in production
    debug: process.env.NODE_ENV === 'development',
    
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },

    interpolation: {
      escapeValue: false,
    },

    react: {
      useSuspense: false,
    },
    
    // Handle missing translations
    missingKeyHandler: (lng, ns, key, _fallbackValue) => {
      if (process.env.NODE_ENV === 'development') {
        console.warn(`Missing translation: ${lng}/${ns}/${key}`)
      }
    },
    
    // Return empty string instead of the key for missing translations
    returnEmptyString: false,
    
    // Return the key if translation is not found
    returnNull: false,
    
    // Load translations on init
    initImmediate: true,
  })

export default i18n
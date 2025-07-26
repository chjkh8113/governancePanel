import { useTheme } from '../../hooks/useTheme'
import { useLanguage } from '../../hooks/useLanguage'

interface Tab {
  id: string
  label: string
}

interface TabNavigationProps {
  tabs: Tab[]
  activeTab: string
  onTabChange: (tabId: string) => void
}

export const TabNavigation = ({ tabs, activeTab, onTabChange }: TabNavigationProps) => {
  const { theme } = useTheme()
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'

  return (
    <div className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'} ${isRTL ? 'dir-rtl' : ''}`}>
      <nav className="flex space-x-8 overflow-x-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100" style={{ direction: isRTL ? 'rtl' : 'ltr' }}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`
              px-1 py-4 whitespace-nowrap text-sm font-medium border-b-2 transition-colors
              ${activeTab === tab.id
                ? theme === 'dark'
                  ? 'border-blue-500 text-blue-400'
                  : 'border-blue-600 text-blue-600'
                : theme === 'dark'
                  ? 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-300'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }
            `}
          >
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  )
}
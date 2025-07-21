import { Menu, X, User, Bell, Settings } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from './LanguageSwitcher'

interface HeaderProps {
  isSidebarOpen: boolean
  onToggleSidebar: () => void
}

const Header = ({ isSidebarOpen, onToggleSidebar }: HeaderProps) => {
  const { t } = useTranslation()

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 fixed top-0 left-0 right-0 z-50">
      <div className="flex items-center justify-between h-16 px-4">
        <div className="flex items-center gap-4">
          <button
            onClick={onToggleSidebar}
            className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 lg:hidden"
            aria-label={t('common.header.toggle-sidebar')}
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">BM</span>
            </div>
            <h1 className="text-xl font-semibold text-gray-900 hidden sm:block">
              {t('common.header.app-name')}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <button 
            className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            title={t('common.header.notifications')}
          >
            <Bell size={20} />
          </button>
          <button 
            className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            title={t('common.header.user-settings')}
          >
            <Settings size={20} />
          </button>
          <div className="flex items-center gap-2 ml-2 pl-2 border-l border-gray-200">
            <button className="flex items-center gap-2 p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <User size={20} />
              <span className="hidden sm:block text-sm font-medium">{t('common.header.admin')}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
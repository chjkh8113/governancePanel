import { Menu, X, User, Bell, Settings } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import LanguageSwitcher from './LanguageSwitcher'

interface HeaderProps {
  isSidebarOpen: boolean
  onToggleSidebar: () => void
}

const Header = ({ isSidebarOpen, onToggleSidebar }: HeaderProps) => {
  const { t } = useTranslation()

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 fixed top-0 left-0 right-0 z-50 compact-header">
      <div className="flex items-center justify-between h-full px-3">
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            className="compact-btn-sm rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 lg:hidden"
            aria-label={t('common.header.toggle-sidebar')}
          >
            {isSidebarOpen ? <X className="icon-sm" /> : <Menu className="icon-sm" />}
          </button>
          
          <Link 
            to="/home" 
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            title={t('common.header.go-to-home')}
          >
            <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs">BM</span>
            </div>
            <h1 className="compact-header text-base font-semibold text-gray-900 hidden sm:block">
              {t('common.header.app-name')}
            </h1>
          </Link>
        </div>

        <div className="flex items-center gap-1">
          <LanguageSwitcher />
          <button 
            className="compact-btn-sm rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            title={t('common.header.notifications')}
          >
            <Bell className="icon-sm" />
          </button>
          <button 
            className="compact-btn-sm rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            title={t('common.header.user-settings')}
          >
            <Settings className="icon-sm" />
          </button>
          <div className="flex items-center gap-1 ml-2 pl-2 border-l border-gray-200">
            <button className="flex items-center gap-2 compact-btn-sm rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <User className="icon-sm" />
              <span className="hidden sm:block text-xs font-medium">{t('common.header.admin')}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
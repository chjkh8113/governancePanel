import { Menu, X, User, Bell, Settings } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import LanguageSwitcher from './LanguageSwitcher'
import ThemeToggle from './ThemeToggle'

interface HeaderProps {
  isSidebarOpen: boolean
  onToggleSidebar: () => void
}

const Header = ({ isSidebarOpen, onToggleSidebar }: HeaderProps) => {
  const { t } = useTranslation()

  return (
    <header className="bg-bg-primary shadow-sm border-b border-border-primary fixed top-0 left-0 right-0 z-50 compact-header">
      <div className="flex items-center justify-between h-full px-3">
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            className="compact-btn-sm rounded-md text-text-secondary hover:text-text-primary hover:bg-bg-secondary focus:outline-none focus:ring-2 focus:ring-interactive-focus lg:hidden"
            aria-label={t('common.header.toggle-sidebar')}
          >
            {isSidebarOpen ? <X className="icon-sm" /> : <Menu className="icon-sm" />}
          </button>
          
          <Link 
            to="/home" 
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            title={t('common.header.go-to-home')}
          >
            <div className="w-6 h-6 bg-interactive-primary dark:bg-interactive-hover rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs">BM</span>
            </div>
            <h1 className="compact-header text-base font-semibold text-text-primary hidden sm:block">
              {t('common.header.app-name')}
            </h1>
          </Link>
        </div>

        <div className="flex items-center gap-1">
          <LanguageSwitcher />
          <ThemeToggle />
          <button 
            className="compact-btn-sm rounded-md text-text-secondary hover:text-text-primary hover:bg-bg-secondary focus:outline-none focus:ring-2 focus:ring-interactive-focus"
            title={t('common.header.notifications')}
          >
            <Bell className="icon-sm" />
          </button>
          <button 
            className="compact-btn-sm rounded-md text-text-secondary hover:text-text-primary hover:bg-bg-secondary focus:outline-none focus:ring-2 focus:ring-interactive-focus"
            title={t('common.header.user-settings')}
          >
            <Settings className="icon-sm" />
          </button>
          <div className="flex items-center gap-1 ml-2 pl-2 border-l border-border-primary">
            <button className="flex items-center gap-2 compact-btn-sm rounded-md text-text-secondary hover:text-text-primary hover:bg-bg-secondary focus:outline-none focus:ring-2 focus:ring-interactive-focus">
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
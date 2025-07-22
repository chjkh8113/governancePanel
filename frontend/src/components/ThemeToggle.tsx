import { Sun, Moon, Monitor } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../contexts/ThemeContext'

const ThemeToggle = () => {
  const { t } = useTranslation()
  const { theme, setTheme, resolvedTheme } = useTheme()

  const toggleTheme = () => {
    if (theme === 'light') {
      setTheme('dark')
    } else if (theme === 'dark') {
      setTheme('system')
    } else {
      setTheme('light')
    }
  }

  const getIcon = () => {
    if (theme === 'system') {
      return <Monitor className="icon-sm" />
    }
    return resolvedTheme === 'dark' ? <Moon className="icon-sm" /> : <Sun className="icon-sm" />
  }

  const getTitle = () => {
    switch (theme) {
      case 'light':
        return t('common.theme.switch-to-dark')
      case 'dark':
        return t('common.theme.switch-to-system')
      case 'system':
        return t('common.theme.switch-to-light')
      default:
        return t('common.theme.toggle')
    }
  }

  return (
    <button
      onClick={toggleTheme}
      className="compact-btn-sm rounded-md text-text-secondary hover:text-text-primary hover:bg-bg-secondary focus:outline-none focus:ring-2 focus:ring-interactive-focus transition-colors duration-200"
      title={getTitle()}
      aria-label={getTitle()}
    >
      {getIcon()}
    </button>
  )
}

export default ThemeToggle
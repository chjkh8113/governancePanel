import { useState } from 'react'
import { 
  LayoutDashboard, 
  Users, 
  DollarSign, 
  Server, 
  HelpCircle, 
  BarChart3, 
  Shield, 
  Settings,
  ChevronDown,
  ChevronRight
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '../hooks/useLanguage'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

interface MenuItem {
  id: string
  label: string
  icon: React.ReactNode
  href: string
  isActive?: boolean
  submenu?: MenuItem[]
}

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const [expandedItems, setExpandedItems] = useState<string[]>([])
  const { t } = useTranslation()
  const { isRTL } = useLanguage()

  const menuItems: MenuItem[] = [
    {
      id: 'dashboard',
      label: t('common.navigation.dashboard'),
      icon: <LayoutDashboard size={20} />,
      href: '/',
      isActive: true
    },
    {
      id: 'customers',
      label: t('common.navigation.customers'),
      icon: <Users size={20} />,
      href: '/customers'
    },
    {
      id: 'server-management',
      label: t('common.navigation.server-management'),
      icon: <Server size={20} />,
      href: '/server-management'
    },
    {
      id: 'billing-payments',
      label: t('common.navigation.billing-payments'),
      icon: <DollarSign size={20} />,
      href: '/billing-payments'
    },
    {
      id: 'support-tickets',
      label: t('common.navigation.support-tickets'),
      icon: <HelpCircle size={20} />,
      href: '/support-tickets'
    },
    {
      id: 'security-compliance',
      label: t('common.navigation.security-compliance'),
      icon: <Shield size={20} />,
      href: '/security-compliance'
    },
    {
      id: 'reports-analytics',
      label: t('common.navigation.reports-analytics'),
      icon: <BarChart3 size={20} />,
      href: '/reports-analytics'
    },
    {
      id: 'settings',
      label: t('common.navigation.settings'),
      icon: <Settings size={20} />,
      href: '/settings'
    }
  ]

  const toggleExpanded = (itemId: string) => {
    setExpandedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    )
  }

  const renderMenuItem = (item: MenuItem, depth = 0) => {
    const hasSubmenu = item.submenu && item.submenu.length > 0
    const isExpanded = expandedItems.includes(item.id)
    const paddingLeft = depth === 0 ? 'pl-6' : 'pl-10'

    return (
      <div key={item.id}>
        <button
          onClick={() => {
            if (hasSubmenu) {
              toggleExpanded(item.id)
            } else {
              onClose()
            }
          }}
          className={`
            w-full flex items-center gap-3 px-3 py-2.5 text-left transition-colors duration-200
            ${paddingLeft}
            ${item.isActive 
              ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700' 
              : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }
          `}
        >
          <span className={`flex-shrink-0 ${item.isActive ? 'text-blue-700' : 'text-gray-500'}`}>
            {item.icon}
          </span>
          <span className="flex-1 font-medium">{item.label}</span>
          {hasSubmenu && (
            <span className={`flex-shrink-0 ${item.isActive ? 'text-blue-700' : 'text-gray-400'}`}>
              {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            </span>
          )}
        </button>
        
        {hasSubmenu && isExpanded && item.submenu && (
          <div className="bg-gray-25">
            {item.submenu.map(subItem => renderMenuItem(subItem, depth + 1))}
          </div>
        )}
      </div>
    )
  }

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      <aside className={`
        fixed top-16 w-64 bg-white z-50 transition-transform duration-300 ease-in-out overflow-y-auto
        ${isRTL ? 'right-0 border-l' : 'left-0 border-r'} border-gray-200 bottom-0
        ${isOpen 
          ? 'translate-x-0' 
          : isRTL 
            ? 'translate-x-full' 
            : '-translate-x-full'
        }
        lg:translate-x-0 lg:relative lg:z-auto lg:top-0 lg:h-full lg:flex-shrink-0
      `}>
        <nav className="py-4">
          <div className="space-y-1">
            {menuItems.map(item => renderMenuItem(item))}
          </div>
        </nav>
      </aside>
    </>
  )
}

export default Sidebar
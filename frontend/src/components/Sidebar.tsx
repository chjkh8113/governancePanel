import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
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
  ChevronRight,
  Database,
  Lock,
  Receipt,
  FileText,
  MessageCircle,
  Activity,
  Cog,
  TrendingUp,
  Building,
  HardDrive,
  Network,
  Gauge,
  Globe,
  Eye,
  Key,
  UserPlus,
  CreditCard,
  PieChart,
  Mail,
  Smartphone,
  Clock,
  Star,
  Bell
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
  const navigate = useNavigate()

  const menuItems: MenuItem[] = [
    {
      id: 'main-menu',
      label: t('common.navigation.main-menu'),
      icon: <LayoutDashboard className="icon-sm" />,
      href: '/',
      isActive: true,
      submenu: [
        {
          id: 'current-status-historical-reports',
          label: t('common.navigation.main-menu-submenu.current-status'),
          icon: <TrendingUp className="icon-xs" />,
          href: '/main-menu/current-status-historical-reports'
        },
        {
          id: 'total-customers',
          label: t('common.navigation.main-menu-submenu.total-customers'),
          icon: <Users className="icon-xs" />,
          href: '/main-menu/customers'
        },
        {
          id: 'monthly-revenue',
          label: t('common.navigation.main-menu-submenu.monthly-revenue'),
          icon: <DollarSign className="icon-xs" />,
          href: '/main-menu/revenue'
        },
        {
          id: 'active-services',
          label: t('common.navigation.main-menu-submenu.active-services'),
          icon: <Server className="icon-xs" />,
          href: '/main-menu/services'
        },
        {
          id: 'service-sales',
          label: t('common.navigation.main-menu-submenu.service-sales'),
          icon: <PieChart className="icon-xs" />,
          href: '/main-menu/sales'
        },
        {
          id: 'top-customers',
          label: t('common.navigation.main-menu-submenu.top-customers'),
          icon: <Star className="icon-xs" />,
          href: '/main-menu/top-customers'
        },
        {
          id: 'total-revenue',
          label: t('common.navigation.main-menu-submenu.total-revenue'),
          icon: <Receipt className="icon-xs" />,
          href: '/main-menu/total-revenue'
        },
        {
          id: 'total-payments',
          label: t('common.navigation.main-menu-submenu.total-payments'),
          icon: <CreditCard className="icon-xs" />,
          href: '/main-menu/payments'
        },
        {
          id: 'excel-export',
          label: t('common.navigation.main-menu-submenu.excel-export'),
          icon: <FileText className="icon-xs" />,
          href: '/main-menu/export'
        }
      ]
    },
    {
      id: 'infrastructure',
      label: t('common.navigation.infrastructure'),
      icon: <Database className="icon-sm" />,
      href: '/infrastructure',
      submenu: [
        {
          id: 'datacenter-management',
          label: t('common.navigation.infrastructure-submenu.datacenter-management'),
          icon: <Building className="icon-xs" />,
          href: '/infrastructure/datacenters'
        },
        {
          id: 'server-hardware',
          label: t('common.navigation.infrastructure-submenu.server-hardware'),
          icon: <Server className="icon-xs" />,
          href: '/infrastructure/servers'
        },
        {
          id: 'storage-management',
          label: t('common.navigation.infrastructure-submenu.storage-management'),
          icon: <HardDrive className="icon-xs" />,
          href: '/infrastructure/storage'
        },
        {
          id: 'traffic-management',
          label: t('common.navigation.infrastructure-submenu.traffic-management'),
          icon: <Network className="icon-xs" />,
          href: '/infrastructure/traffic'
        },
        {
          id: 'quota-management',
          label: t('common.navigation.infrastructure-submenu.quota-management'),
          icon: <Gauge className="icon-xs" />,
          href: '/infrastructure/quota'
        },
        {
          id: 'ip-management',
          label: t('common.navigation.infrastructure-submenu.ip-management'),
          icon: <Globe className="icon-xs" />,
          href: '/infrastructure/ip'
        },
        {
          id: 'ip-monitoring',
          label: t('common.navigation.infrastructure-submenu.ip-monitoring'),
          icon: <Eye className="icon-xs" />,
          href: '/infrastructure/ip-monitoring'
        },
        {
          id: 'datacenter-resources',
          label: t('common.navigation.infrastructure-submenu.datacenter-resources'),
          icon: <Activity className="icon-xs" />,
          href: '/infrastructure/resources'
        }
      ]
    },
    {
      id: 'security',
      label: t('common.navigation.security'),
      icon: <Shield className="icon-sm" />,
      href: '/security',
      submenu: [
        {
          id: 'panel-security',
          label: t('common.navigation.security-submenu.panel-security'),
          icon: <Lock className="icon-xs" />,
          href: '/security/panel'
        },
        {
          id: 'customer-services-security',
          label: t('common.navigation.security-submenu.customer-services-security'),
          icon: <Users className="icon-xs" />,
          href: '/security/customer-services'
        },
        {
          id: 'api-access',
          label: t('common.navigation.security-submenu.api-access'),
          icon: <Key className="icon-xs" />,
          href: '/security/api'
        },
        {
          id: 'app-access',
          label: t('common.navigation.security-submenu.app-access'),
          icon: <Cog className="icon-xs" />,
          href: '/security/apps'
        },
        {
          id: 'event-management',
          label: t('common.navigation.security-submenu.event-management'),
          icon: <Eye className="icon-xs" />,
          href: '/security/events'
        }
      ]
    },
    {
      id: 'customer-management',
      label: t('common.navigation.customer-management'),
      icon: <Users className="icon-sm" />,
      href: '/customers',
      submenu: [
        {
          id: 'new-customer',
          label: t('common.navigation.customer-management-submenu.new-customer'),
          icon: <UserPlus className="icon-xs" />,
          href: '/customers/new'
        },
        {
          id: 'customer-status',
          label: t('common.navigation.customer-management-submenu.customer-status'),
          icon: <Activity className="icon-xs" />,
          href: '/customers/status'
        },
        {
          id: 'customer-list',
          label: t('common.navigation.customer-management-submenu.customer-list'),
          icon: <Users className="icon-xs" />,
          href: '/customers/list'
        },
        {
          id: 'highest-debt',
          label: t('common.navigation.customer-management-submenu.highest-debt'),
          icon: <TrendingUp className="icon-xs" />,
          href: '/customers/debt'
        },
        {
          id: 'revenue-plans',
          label: t('common.navigation.customer-management-submenu.revenue-plans'),
          icon: <PieChart className="icon-xs" />,
          href: '/customers/plans'
        },
        {
          id: 'contract-management',
          label: t('common.navigation.customer-management-submenu.contract-management'),
          icon: <FileText className="icon-xs" />,
          href: '/customers/contracts'
        },
        {
          id: 'project-management',
          label: t('common.navigation.customer-management-submenu.project-management'),
          icon: <Cog className="icon-xs" />,
          href: '/customers/projects'
        },
        {
          id: 'signup-monitoring',
          label: t('common.navigation.customer-management-submenu.signup-monitoring'),
          icon: <Eye className="icon-xs" />,
          href: '/customers/signups'
        }
      ]
    },
    {
      id: 'finance',
      label: t('common.navigation.finance'),
      icon: <DollarSign className="icon-sm" />,
      href: '/finance',
      submenu: [
        {
          id: 'customer-wallet',
          label: t('common.navigation.finance-submenu.customer-wallet'),
          icon: <CreditCard className="icon-xs" />,
          href: '/finance/wallets'
        },
        {
          id: 'tax-management',
          label: t('common.navigation.finance-submenu.tax-management'),
          icon: <Receipt className="icon-xs" />,
          href: '/finance/tax'
        },
        {
          id: 'tax-reports',
          label: t('common.navigation.finance-submenu.tax-reports'),
          icon: <FileText className="icon-xs" />,
          href: '/finance/tax-reports'
        },
        {
          id: 'payments-invoices',
          label: t('common.navigation.finance-submenu.payments-invoices'),
          icon: <Receipt className="icon-xs" />,
          href: '/finance/payments'
        },
        {
          id: 'official-invoice',
          label: t('common.navigation.finance-submenu.official-invoice'),
          icon: <FileText className="icon-xs" />,
          href: '/finance/official-invoices'
        },
        {
          id: 'plan-revenue',
          label: t('common.navigation.finance-submenu.plan-revenue'),
          icon: <PieChart className="icon-xs" />,
          href: '/finance/plan-revenue'
        },
        {
          id: 'service-sales-timeline',
          label: t('common.navigation.finance-submenu.service-sales-timeline'),
          icon: <BarChart3 className="icon-xs" />,
          href: '/finance/sales-timeline'
        },
        {
          id: 'channel-sales',
          label: t('common.navigation.finance-submenu.channel-sales'),
          icon: <TrendingUp className="icon-xs" />,
          href: '/finance/channel-sales'
        },
        {
          id: 'provincial-sales',
          label: t('common.navigation.finance-submenu.provincial-sales'),
          icon: <Globe className="icon-xs" />,
          href: '/finance/provincial-sales'
        }
      ]
    },
    {
      id: 'reports',
      label: t('common.navigation.reports'),
      icon: <BarChart3 className="icon-sm" />,
      href: '/reports',
      submenu: [
        {
          id: 'organization-reports',
          label: t('common.navigation.reports-submenu.organization-reports'),
          icon: <Building className="icon-xs" />,
          href: '/reports/organizations'
        },
        {
          id: 'tax-reports',
          label: t('common.navigation.reports-submenu.tax-reports'),
          icon: <Receipt className="icon-xs" />,
          href: '/reports/tax'
        },
        {
          id: 'official-invoices',
          label: t('common.navigation.reports-submenu.official-invoices'),
          icon: <FileText className="icon-xs" />,
          href: '/reports/invoices'
        },
        {
          id: 'excel-export',
          label: t('common.navigation.reports-submenu.excel-export'),
          icon: <FileText className="icon-xs" />,
          href: '/reports/export'
        }
      ]
    },
    {
      id: 'support',
      label: t('common.navigation.support'),
      icon: <HelpCircle className="icon-sm" />,
      href: '/support',
      submenu: [
        {
          id: 'ticketing-management',
          label: t('common.navigation.support-submenu.ticketing-management'),
          icon: <MessageCircle className="icon-xs" />,
          href: '/support/tickets'
        },
        {
          id: 'ticket-monitoring',
          label: t('common.navigation.support-submenu.ticket-monitoring'),
          icon: <Eye className="icon-xs" />,
          href: '/support/monitoring'
        },
        {
          id: 'website-notifications',
          label: t('common.navigation.support-submenu.website-notifications'),
          icon: <Bell className="icon-xs" />,
          href: '/support/notifications'
        },
        {
          id: 'email-management',
          label: t('common.navigation.support-submenu.email-management'),
          icon: <Mail className="icon-xs" />,
          href: '/support/email'
        },
        {
          id: 'sms-management',
          label: t('common.navigation.support-submenu.sms-management'),
          icon: <Smartphone className="icon-xs" />,
          href: '/support/sms'
        },
        {
          id: 'noc-shifts',
          label: t('common.navigation.support-submenu.noc-shifts'),
          icon: <Clock className="icon-xs" />,
          href: '/support/noc-shifts'
        }
      ]
    },
    {
      id: 'monitoring',
      label: t('common.navigation.monitoring'),
      icon: <Activity className="icon-sm" />,
      href: '/monitoring',
      submenu: [
        {
          id: 'monitoring',
          label: t('common.navigation.monitoring-submenu.monitoring'),
          icon: <Eye className="icon-xs" />,
          href: '/monitoring/general'
        },
        {
          id: 'sla-monitoring',
          label: t('common.navigation.monitoring-submenu.sla-monitoring'),
          icon: <Gauge className="icon-xs" />,
          href: '/monitoring/sla'
        },
        {
          id: 'signup-monitoring',
          label: t('common.navigation.monitoring-submenu.signup-monitoring'),
          icon: <UserPlus className="icon-xs" />,
          href: '/monitoring/signups'
        },
        {
          id: 'machine-creation',
          label: t('common.navigation.monitoring-submenu.machine-creation'),
          icon: <Server className="icon-xs" />,
          href: '/monitoring/machines'
        }
      ]
    },
    {
      id: 'platform',
      label: t('common.navigation.platform'),
      icon: <Settings className="icon-sm" />,
      href: '/platform',
      submenu: [
        {
          id: 'user-profile',
          label: t('common.navigation.platform-submenu.user-profile'),
          icon: <Users className="icon-xs" />,
          href: '/platform/profile'
        },
        {
          id: 'sales-promotions',
          label: t('common.navigation.platform-submenu.sales-promotions'),
          icon: <TrendingUp className="icon-xs" />,
          href: '/platform/promotions'
        }
      ]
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
    const paddingClass = depth === 0 
      ? (isRTL ? 'pr-4' : 'pl-4') 
      : (isRTL ? 'pr-8' : 'pl-8')

    return (
      <div key={item.id}>
        <button
          onClick={() => {
            if (hasSubmenu) {
              toggleExpanded(item.id)
            } else {
              navigate(item.href)
              onClose()
            }
          }}
          className={`
            w-full flex items-center gap-2 compact-nav-item transition-colors duration-200
            ${paddingClass}
            ${isRTL ? 'text-right' : 'text-left'}
            ${item.isActive 
              ? `bg-bg-accent text-text-accent ${isRTL ? 'border-l-2 border-border-accent' : 'border-r-2 border-border-accent'}` 
              : 'text-text-secondary hover:bg-bg-secondary hover:text-text-primary'
            }
            ${depth > 0 ? 'text-xs' : 'text-sm'}
          `}
        >
          <span className={`flex-shrink-0 compact-nav-icon ${item.isActive ? 'text-text-accent' : 'text-text-tertiary'}`}>
            {item.icon}
          </span>
          <span className="flex-1 font-medium">{item.label}</span>
          {hasSubmenu && (
            <span className={`flex-shrink-0 ${item.isActive ? 'text-text-accent' : 'text-text-tertiary'}`}>
              {isExpanded ? <ChevronDown className="icon-xs" /> : <ChevronRight className="icon-xs" />}
            </span>
          )}
        </button>
        
        {hasSubmenu && isExpanded && item.submenu && (
          <div className="bg-bg-secondary border-t border-border-primary">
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
        fixed bg-bg-primary z-50 transition-transform duration-300 ease-in-out overflow-y-auto compact-sidebar
        ${isRTL ? 'right-0 border-l' : 'left-0 border-r'} border-border-primary bottom-0
        ${isOpen 
          ? 'translate-x-0' 
          : isRTL 
            ? 'translate-x-full' 
            : '-translate-x-full'
        }
        lg:translate-x-0 lg:relative lg:z-auto lg:top-0 lg:h-full lg:flex-shrink-0
      `}>
        <nav className="py-2">
          <div className="space-y-0.5">
            {/* Dashboard Button */}
            <div className="px-2 pb-2">
              <button
                onClick={() => {
                  navigate('/')
                  onClose()
                }}
                className={`
                  w-full flex items-center gap-3 py-3 px-4 transition-all duration-200
                  bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold
                  rounded-lg shadow-md hover:shadow-lg transform hover:scale-[1.02]
                  ${isRTL ? 'text-right flex-row-reverse' : 'text-left'}
                `}
              >
                <span className="flex-shrink-0">
                  <LayoutDashboard className="w-5 h-5" />
                </span>
                <span className="flex-1">{t('common.navigation.dashboard')}</span>
              </button>
            </div>
            
            {/* Menu Items */}
            {menuItems.map(item => renderMenuItem(item))}
          </div>
        </nav>
      </aside>
    </>
  )
}

export default Sidebar
// Force reload

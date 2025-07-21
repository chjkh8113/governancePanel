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

  const menuItems: MenuItem[] = [
    {
      id: 'dashboard',
      label: t('common.navigation.dashboard'),
      icon: <LayoutDashboard size={20} />,
      href: '/',
      isActive: true,
      submenu: [
        {
          id: 'current-status',
          label: t('common.navigation.dashboard-submenu.current-status'),
          icon: <TrendingUp size={16} />,
          href: '/dashboard/status'
        },
        {
          id: 'total-customers',
          label: t('common.navigation.dashboard-submenu.total-customers'),
          icon: <Users size={16} />,
          href: '/dashboard/customers'
        },
        {
          id: 'monthly-revenue',
          label: t('common.navigation.dashboard-submenu.monthly-revenue'),
          icon: <DollarSign size={16} />,
          href: '/dashboard/revenue'
        },
        {
          id: 'active-services',
          label: t('common.navigation.dashboard-submenu.active-services'),
          icon: <Server size={16} />,
          href: '/dashboard/services'
        },
        {
          id: 'service-sales',
          label: t('common.navigation.dashboard-submenu.service-sales'),
          icon: <PieChart size={16} />,
          href: '/dashboard/sales'
        },
        {
          id: 'top-customers',
          label: t('common.navigation.dashboard-submenu.top-customers'),
          icon: <Star size={16} />,
          href: '/dashboard/top-customers'
        },
        {
          id: 'total-revenue',
          label: t('common.navigation.dashboard-submenu.total-revenue'),
          icon: <Receipt size={16} />,
          href: '/dashboard/total-revenue'
        },
        {
          id: 'total-payments',
          label: t('common.navigation.dashboard-submenu.total-payments'),
          icon: <CreditCard size={16} />,
          href: '/dashboard/payments'
        },
        {
          id: 'excel-export',
          label: t('common.navigation.dashboard-submenu.excel-export'),
          icon: <FileText size={16} />,
          href: '/dashboard/export'
        }
      ]
    },
    {
      id: 'infrastructure',
      label: t('common.navigation.infrastructure'),
      icon: <Database size={20} />,
      href: '/infrastructure',
      submenu: [
        {
          id: 'datacenter-management',
          label: t('common.navigation.infrastructure-submenu.datacenter-management'),
          icon: <Building size={16} />,
          href: '/infrastructure/datacenters'
        },
        {
          id: 'server-hardware',
          label: t('common.navigation.infrastructure-submenu.server-hardware'),
          icon: <Server size={16} />,
          href: '/infrastructure/servers'
        },
        {
          id: 'storage-management',
          label: t('common.navigation.infrastructure-submenu.storage-management'),
          icon: <HardDrive size={16} />,
          href: '/infrastructure/storage'
        },
        {
          id: 'traffic-management',
          label: t('common.navigation.infrastructure-submenu.traffic-management'),
          icon: <Network size={16} />,
          href: '/infrastructure/traffic'
        },
        {
          id: 'quota-management',
          label: t('common.navigation.infrastructure-submenu.quota-management'),
          icon: <Gauge size={16} />,
          href: '/infrastructure/quota'
        },
        {
          id: 'ip-management',
          label: t('common.navigation.infrastructure-submenu.ip-management'),
          icon: <Globe size={16} />,
          href: '/infrastructure/ip'
        },
        {
          id: 'ip-monitoring',
          label: t('common.navigation.infrastructure-submenu.ip-monitoring'),
          icon: <Eye size={16} />,
          href: '/infrastructure/ip-monitoring'
        },
        {
          id: 'datacenter-resources',
          label: t('common.navigation.infrastructure-submenu.datacenter-resources'),
          icon: <Activity size={16} />,
          href: '/infrastructure/resources'
        }
      ]
    },
    {
      id: 'security',
      label: t('common.navigation.security'),
      icon: <Shield size={20} />,
      href: '/security',
      submenu: [
        {
          id: 'panel-security',
          label: t('common.navigation.security-submenu.panel-security'),
          icon: <Lock size={16} />,
          href: '/security/panel'
        },
        {
          id: 'customer-services-security',
          label: t('common.navigation.security-submenu.customer-services-security'),
          icon: <Users size={16} />,
          href: '/security/customer-services'
        },
        {
          id: 'api-access',
          label: t('common.navigation.security-submenu.api-access'),
          icon: <Key size={16} />,
          href: '/security/api'
        },
        {
          id: 'app-access',
          label: t('common.navigation.security-submenu.app-access'),
          icon: <Cog size={16} />,
          href: '/security/apps'
        },
        {
          id: 'event-management',
          label: t('common.navigation.security-submenu.event-management'),
          icon: <Eye size={16} />,
          href: '/security/events'
        }
      ]
    },
    {
      id: 'customer-management',
      label: t('common.navigation.customer-management'),
      icon: <Users size={20} />,
      href: '/customers',
      submenu: [
        {
          id: 'new-customer',
          label: t('common.navigation.customer-management-submenu.new-customer'),
          icon: <UserPlus size={16} />,
          href: '/customers/new'
        },
        {
          id: 'customer-status',
          label: t('common.navigation.customer-management-submenu.customer-status'),
          icon: <Activity size={16} />,
          href: '/customers/status'
        },
        {
          id: 'customer-list',
          label: t('common.navigation.customer-management-submenu.customer-list'),
          icon: <Users size={16} />,
          href: '/customers/list'
        },
        {
          id: 'highest-debt',
          label: t('common.navigation.customer-management-submenu.highest-debt'),
          icon: <TrendingUp size={16} />,
          href: '/customers/debt'
        },
        {
          id: 'revenue-plans',
          label: t('common.navigation.customer-management-submenu.revenue-plans'),
          icon: <PieChart size={16} />,
          href: '/customers/plans'
        },
        {
          id: 'contract-management',
          label: t('common.navigation.customer-management-submenu.contract-management'),
          icon: <FileText size={16} />,
          href: '/customers/contracts'
        },
        {
          id: 'project-management',
          label: t('common.navigation.customer-management-submenu.project-management'),
          icon: <Cog size={16} />,
          href: '/customers/projects'
        },
        {
          id: 'signup-monitoring',
          label: t('common.navigation.customer-management-submenu.signup-monitoring'),
          icon: <Eye size={16} />,
          href: '/customers/signups'
        }
      ]
    },
    {
      id: 'finance',
      label: t('common.navigation.finance'),
      icon: <DollarSign size={20} />,
      href: '/finance',
      submenu: [
        {
          id: 'customer-wallet',
          label: t('common.navigation.finance-submenu.customer-wallet'),
          icon: <CreditCard size={16} />,
          href: '/finance/wallets'
        },
        {
          id: 'tax-management',
          label: t('common.navigation.finance-submenu.tax-management'),
          icon: <Receipt size={16} />,
          href: '/finance/tax'
        },
        {
          id: 'tax-reports',
          label: t('common.navigation.finance-submenu.tax-reports'),
          icon: <FileText size={16} />,
          href: '/finance/tax-reports'
        },
        {
          id: 'payments-invoices',
          label: t('common.navigation.finance-submenu.payments-invoices'),
          icon: <Receipt size={16} />,
          href: '/finance/payments'
        },
        {
          id: 'official-invoice',
          label: t('common.navigation.finance-submenu.official-invoice'),
          icon: <FileText size={16} />,
          href: '/finance/official-invoices'
        },
        {
          id: 'plan-revenue',
          label: t('common.navigation.finance-submenu.plan-revenue'),
          icon: <PieChart size={16} />,
          href: '/finance/plan-revenue'
        },
        {
          id: 'service-sales-timeline',
          label: t('common.navigation.finance-submenu.service-sales-timeline'),
          icon: <BarChart3 size={16} />,
          href: '/finance/sales-timeline'
        },
        {
          id: 'channel-sales',
          label: t('common.navigation.finance-submenu.channel-sales'),
          icon: <TrendingUp size={16} />,
          href: '/finance/channel-sales'
        },
        {
          id: 'provincial-sales',
          label: t('common.navigation.finance-submenu.provincial-sales'),
          icon: <Globe size={16} />,
          href: '/finance/provincial-sales'
        }
      ]
    },
    {
      id: 'reports',
      label: t('common.navigation.reports'),
      icon: <BarChart3 size={20} />,
      href: '/reports',
      submenu: [
        {
          id: 'organization-reports',
          label: t('common.navigation.reports-submenu.organization-reports'),
          icon: <Building size={16} />,
          href: '/reports/organizations'
        },
        {
          id: 'tax-reports',
          label: t('common.navigation.reports-submenu.tax-reports'),
          icon: <Receipt size={16} />,
          href: '/reports/tax'
        },
        {
          id: 'official-invoices',
          label: t('common.navigation.reports-submenu.official-invoices'),
          icon: <FileText size={16} />,
          href: '/reports/invoices'
        },
        {
          id: 'excel-export',
          label: t('common.navigation.reports-submenu.excel-export'),
          icon: <FileText size={16} />,
          href: '/reports/export'
        }
      ]
    },
    {
      id: 'support',
      label: t('common.navigation.support'),
      icon: <HelpCircle size={20} />,
      href: '/support',
      submenu: [
        {
          id: 'ticketing-management',
          label: t('common.navigation.support-submenu.ticketing-management'),
          icon: <MessageCircle size={16} />,
          href: '/support/tickets'
        },
        {
          id: 'ticket-monitoring',
          label: t('common.navigation.support-submenu.ticket-monitoring'),
          icon: <Eye size={16} />,
          href: '/support/monitoring'
        },
        {
          id: 'website-notifications',
          label: t('common.navigation.support-submenu.website-notifications'),
          icon: <Bell size={16} />,
          href: '/support/notifications'
        },
        {
          id: 'email-management',
          label: t('common.navigation.support-submenu.email-management'),
          icon: <Mail size={16} />,
          href: '/support/email'
        },
        {
          id: 'sms-management',
          label: t('common.navigation.support-submenu.sms-management'),
          icon: <Smartphone size={16} />,
          href: '/support/sms'
        },
        {
          id: 'noc-shifts',
          label: t('common.navigation.support-submenu.noc-shifts'),
          icon: <Clock size={16} />,
          href: '/support/noc-shifts'
        }
      ]
    },
    {
      id: 'monitoring',
      label: t('common.navigation.monitoring'),
      icon: <Activity size={20} />,
      href: '/monitoring',
      submenu: [
        {
          id: 'monitoring',
          label: t('common.navigation.monitoring-submenu.monitoring'),
          icon: <Eye size={16} />,
          href: '/monitoring/general'
        },
        {
          id: 'sla-monitoring',
          label: t('common.navigation.monitoring-submenu.sla-monitoring'),
          icon: <Gauge size={16} />,
          href: '/monitoring/sla'
        },
        {
          id: 'signup-monitoring',
          label: t('common.navigation.monitoring-submenu.signup-monitoring'),
          icon: <UserPlus size={16} />,
          href: '/monitoring/signups'
        },
        {
          id: 'machine-creation',
          label: t('common.navigation.monitoring-submenu.machine-creation'),
          icon: <Server size={16} />,
          href: '/monitoring/machines'
        }
      ]
    },
    {
      id: 'platform',
      label: t('common.navigation.platform'),
      icon: <Settings size={20} />,
      href: '/platform',
      submenu: [
        {
          id: 'user-profile',
          label: t('common.navigation.platform-submenu.user-profile'),
          icon: <Users size={16} />,
          href: '/platform/profile'
        },
        {
          id: 'sales-promotions',
          label: t('common.navigation.platform-submenu.sales-promotions'),
          icon: <TrendingUp size={16} />,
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
      ? (isRTL ? 'pr-6' : 'pl-6') 
      : (isRTL ? 'pr-12' : 'pl-12')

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
            w-full flex items-center gap-3 px-3 py-2.5 transition-colors duration-200
            ${paddingClass}
            ${isRTL ? 'text-right' : 'text-left'}
            ${item.isActive 
              ? `bg-blue-50 text-blue-700 ${isRTL ? 'border-l-2 border-blue-700' : 'border-r-2 border-blue-700'}` 
              : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }
            ${depth > 0 ? 'text-sm' : ''}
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
          <div className="bg-gray-50 border-t border-gray-100">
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
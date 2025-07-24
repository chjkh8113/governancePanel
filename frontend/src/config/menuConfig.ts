import { MenuConfig } from '../types/menu';
import { 
  LayoutDashboard, 
  Users, 
  DollarSign, 
  Server, 
  HelpCircle, 
  BarChart3, 
  Shield, 
  Settings,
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
} from 'lucide-react';

/**
 * Hierarchical menu configuration using dot notation IDs
 * Pattern: parent.child.subchild
 * Example: main-menu.revenue.total
 */
export const menuConfig: MenuConfig = {
  'main-menu': {
    id: 'main-menu',
    label: 'common.navigation.main-menu',
    icon: 'LayoutDashboard',
    path: '/',
    children: {
      'main-menu.current-status': {
        id: 'main-menu.current-status',
        label: 'common.navigation.main-menu-submenu.current-status',
        icon: 'TrendingUp',
        path: '/main-menu/current-status-historical-reports'
      },
      'main-menu.customers': {
        id: 'main-menu.customers',
        label: 'common.navigation.main-menu-submenu.total-customers',
        icon: 'Users',
        path: '/main-menu/customers'
      },
      'main-menu.revenue': {
        id: 'main-menu.revenue',
        label: 'common.navigation.main-menu-submenu.monthly-revenue',
        icon: 'DollarSign',
        path: '/main-menu/revenue'
      },
      'main-menu.services': {
        id: 'main-menu.services',
        label: 'common.navigation.main-menu-submenu.active-services',
        icon: 'Server',
        path: '/main-menu/services'
      },
      'main-menu.sales': {
        id: 'main-menu.sales',
        label: 'common.navigation.main-menu-submenu.service-sales',
        icon: 'PieChart',
        path: '/main-menu/sales'
      },
      'main-menu.top-customers': {
        id: 'main-menu.top-customers',
        label: 'common.navigation.main-menu-submenu.top-customers',
        icon: 'Star',
        path: '/main-menu/top-customers'
      },
      'main-menu.total-revenue': {
        id: 'main-menu.total-revenue',
        label: 'common.navigation.main-menu-submenu.total-revenue',
        icon: 'Receipt',
        path: '/main-menu/total-revenue'
      },
      'main-menu.payments': {
        id: 'main-menu.payments',
        label: 'common.navigation.main-menu-submenu.total-payments',
        icon: 'CreditCard',
        path: '/main-menu/payments'
      },
      'main-menu.export': {
        id: 'main-menu.export',
        label: 'common.navigation.main-menu-submenu.excel-export',
        icon: 'FileText',
        path: '/main-menu/export'
      }
    }
  },
  'infrastructure': {
    id: 'infrastructure',
    label: 'common.navigation.infrastructure',
    icon: 'Database',
    path: '/infrastructure',
    children: {
      'infrastructure.datacenters': {
        id: 'infrastructure.datacenters',
        label: 'common.navigation.infrastructure-submenu.datacenter-management',
        icon: 'Building',
        path: '/infrastructure/datacenters'
      },
      'infrastructure.servers': {
        id: 'infrastructure.servers',
        label: 'common.navigation.infrastructure-submenu.server-hardware',
        icon: 'Server',
        path: '/infrastructure/servers'
      },
      'infrastructure.storage': {
        id: 'infrastructure.storage',
        label: 'common.navigation.infrastructure-submenu.storage-management',
        icon: 'HardDrive',
        path: '/infrastructure/storage'
      },
      'infrastructure.traffic': {
        id: 'infrastructure.traffic',
        label: 'common.navigation.infrastructure-submenu.traffic-management',
        icon: 'Network',
        path: '/infrastructure/traffic'
      },
      'infrastructure.quota': {
        id: 'infrastructure.quota',
        label: 'common.navigation.infrastructure-submenu.quota-management',
        icon: 'Gauge',
        path: '/infrastructure/quota'
      },
      'infrastructure.ip': {
        id: 'infrastructure.ip',
        label: 'common.navigation.infrastructure-submenu.ip-management',
        icon: 'Globe',
        path: '/infrastructure/ip'
      },
      'infrastructure.ip-monitoring': {
        id: 'infrastructure.ip-monitoring',
        label: 'common.navigation.infrastructure-submenu.ip-monitoring',
        icon: 'Eye',
        path: '/infrastructure/ip-monitoring'
      },
      'infrastructure.resources': {
        id: 'infrastructure.resources',
        label: 'common.navigation.infrastructure-submenu.datacenter-resources',
        icon: 'Activity',
        path: '/infrastructure/resources'
      }
    }
  },
  'security': {
    id: 'security',
    label: 'common.navigation.security',
    icon: 'Shield',
    path: '/security',
    children: {
      'security.panel': {
        id: 'security.panel',
        label: 'common.navigation.security-submenu.panel-security',
        icon: 'Lock',
        path: '/security/panel'
      },
      'security.customer-services': {
        id: 'security.customer-services',
        label: 'common.navigation.security-submenu.customer-services-security',
        icon: 'Users',
        path: '/security/customer-services'
      },
      'security.api': {
        id: 'security.api',
        label: 'common.navigation.security-submenu.api-access',
        icon: 'Key',
        path: '/security/api'
      },
      'security.apps': {
        id: 'security.apps',
        label: 'common.navigation.security-submenu.app-access',
        icon: 'Cog',
        path: '/security/apps'
      },
      'security.events': {
        id: 'security.events',
        label: 'common.navigation.security-submenu.event-management',
        icon: 'Eye',
        path: '/security/events'
      }
    }
  },
  'customer-management': {
    id: 'customer-management',
    label: 'common.navigation.customer-management',
    icon: 'Users',
    path: '/customers',
    children: {
      'customer-management.new': {
        id: 'customer-management.new',
        label: 'common.navigation.customer-management-submenu.new-customer',
        icon: 'UserPlus',
        path: '/customers/new'
      },
      'customer-management.status': {
        id: 'customer-management.status',
        label: 'common.navigation.customer-management-submenu.customer-status',
        icon: 'Activity',
        path: '/customers/status'
      },
      'customer-management.list': {
        id: 'customer-management.list',
        label: 'common.navigation.customer-management-submenu.customer-list',
        icon: 'Users',
        path: '/customers/list'
      },
      'customer-management.debt': {
        id: 'customer-management.debt',
        label: 'common.navigation.customer-management-submenu.highest-debt',
        icon: 'TrendingUp',
        path: '/customers/debt'
      },
      'customer-management.plans': {
        id: 'customer-management.plans',
        label: 'common.navigation.customer-management-submenu.revenue-plans',
        icon: 'PieChart',
        path: '/customers/plans'
      },
      'customer-management.contracts': {
        id: 'customer-management.contracts',
        label: 'common.navigation.customer-management-submenu.contract-management',
        icon: 'FileText',
        path: '/customers/contracts'
      },
      'customer-management.projects': {
        id: 'customer-management.projects',
        label: 'common.navigation.customer-management-submenu.project-management',
        icon: 'Cog',
        path: '/customers/projects'
      },
      'customer-management.signups': {
        id: 'customer-management.signups',
        label: 'common.navigation.customer-management-submenu.signup-monitoring',
        icon: 'Eye',
        path: '/customers/signups'
      }
    }
  },
  'finance': {
    id: 'finance',
    label: 'common.navigation.finance',
    icon: 'DollarSign',
    path: '/finance',
    children: {
      'finance.wallets': {
        id: 'finance.wallets',
        label: 'common.navigation.finance-submenu.customer-wallet',
        icon: 'CreditCard',
        path: '/finance/wallets'
      },
      'finance.tax': {
        id: 'finance.tax',
        label: 'common.navigation.finance-submenu.tax-management',
        icon: 'Receipt',
        path: '/finance/tax'
      },
      'finance.tax-reports': {
        id: 'finance.tax-reports',
        label: 'common.navigation.finance-submenu.tax-reports',
        icon: 'FileText',
        path: '/finance/tax-reports'
      },
      'finance.payments': {
        id: 'finance.payments',
        label: 'common.navigation.finance-submenu.payments-invoices',
        icon: 'Receipt',
        path: '/finance/payments'
      },
      'finance.official-invoices': {
        id: 'finance.official-invoices',
        label: 'common.navigation.finance-submenu.official-invoice',
        icon: 'FileText',
        path: '/finance/official-invoices'
      },
      'finance.plan-revenue': {
        id: 'finance.plan-revenue',
        label: 'common.navigation.finance-submenu.plan-revenue',
        icon: 'PieChart',
        path: '/finance/plan-revenue'
      },
      'finance.sales-timeline': {
        id: 'finance.sales-timeline',
        label: 'common.navigation.finance-submenu.service-sales-timeline',
        icon: 'BarChart3',
        path: '/finance/sales-timeline'
      },
      'finance.channel-sales': {
        id: 'finance.channel-sales',
        label: 'common.navigation.finance-submenu.channel-sales',
        icon: 'TrendingUp',
        path: '/finance/channel-sales'
      },
      'finance.provincial-sales': {
        id: 'finance.provincial-sales',
        label: 'common.navigation.finance-submenu.provincial-sales',
        icon: 'Globe',
        path: '/finance/provincial-sales'
      }
    }
  },
  'reports': {
    id: 'reports',
    label: 'common.navigation.reports',
    icon: 'BarChart3',
    path: '/reports',
    children: {
      'reports.organizations': {
        id: 'reports.organizations',
        label: 'common.navigation.reports-submenu.organization-reports',
        icon: 'Building',
        path: '/reports/organizations'
      },
      'reports.tax': {
        id: 'reports.tax',
        label: 'common.navigation.reports-submenu.tax-reports',
        icon: 'Receipt',
        path: '/reports/tax'
      },
      'reports.invoices': {
        id: 'reports.invoices',
        label: 'common.navigation.reports-submenu.official-invoices',
        icon: 'FileText',
        path: '/reports/invoices'
      },
      'reports.export': {
        id: 'reports.export',
        label: 'common.navigation.reports-submenu.excel-export',
        icon: 'FileText',
        path: '/reports/export'
      }
    }
  },
  'support': {
    id: 'support',
    label: 'common.navigation.support',
    icon: 'HelpCircle',
    path: '/support',
    children: {
      'support.tickets': {
        id: 'support.tickets',
        label: 'common.navigation.support-submenu.ticketing-management',
        icon: 'MessageCircle',
        path: '/support/tickets'
      },
      'support.monitoring': {
        id: 'support.monitoring',
        label: 'common.navigation.support-submenu.ticket-monitoring',
        icon: 'Eye',
        path: '/support/monitoring'
      },
      'support.notifications': {
        id: 'support.notifications',
        label: 'common.navigation.support-submenu.website-notifications',
        icon: 'Bell',
        path: '/support/notifications'
      },
      'support.email': {
        id: 'support.email',
        label: 'common.navigation.support-submenu.email-management',
        icon: 'Mail',
        path: '/support/email'
      },
      'support.sms': {
        id: 'support.sms',
        label: 'common.navigation.support-submenu.sms-management',
        icon: 'Smartphone',
        path: '/support/sms'
      },
      'support.noc-shifts': {
        id: 'support.noc-shifts',
        label: 'common.navigation.support-submenu.noc-shifts',
        icon: 'Clock',
        path: '/support/noc-shifts'
      }
    }
  },
  'monitoring': {
    id: 'monitoring',
    label: 'common.navigation.monitoring',
    icon: 'Activity',
    path: '/monitoring',
    children: {
      'monitoring.general': {
        id: 'monitoring.general',
        label: 'common.navigation.monitoring-submenu.monitoring',
        icon: 'Eye',
        path: '/monitoring/general'
      },
      'monitoring.sla': {
        id: 'monitoring.sla',
        label: 'common.navigation.monitoring-submenu.sla-monitoring',
        icon: 'Gauge',
        path: '/monitoring/sla'
      },
      'monitoring.signups': {
        id: 'monitoring.signups',
        label: 'common.navigation.monitoring-submenu.signup-monitoring',
        icon: 'UserPlus',
        path: '/monitoring/signups'
      },
      'monitoring.machines': {
        id: 'monitoring.machines',
        label: 'common.navigation.monitoring-submenu.machine-creation',
        icon: 'Server',
        path: '/monitoring/machines'
      }
    }
  },
  'platform': {
    id: 'platform',
    label: 'common.navigation.platform',
    icon: 'Settings',
    path: '/platform',
    children: {
      'platform.profile': {
        id: 'platform.profile',
        label: 'common.navigation.platform-submenu.user-profile',
        icon: 'Users',
        path: '/platform/profile'
      },
      'platform.promotions': {
        id: 'platform.promotions',
        label: 'common.navigation.platform-submenu.sales-promotions',
        icon: 'TrendingUp',
        path: '/platform/promotions'
      }
    }
  }
};
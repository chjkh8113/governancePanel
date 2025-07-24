import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Server, Activity, AlertCircle, CheckCircle, PauseCircle, Settings, TrendingUp } from 'lucide-react'

interface Service {
  id: string
  name: string
  type: 'vps' | 'storage' | 'networking' | 'backup' | 'managed'
  status: 'active' | 'suspended' | 'pending' | 'terminated'
  customer: string
  monthlyRevenue: number
  startDate: string
  resourceUsage: {
    current: number
    limit: number
    unit: string
  }
  performance: {
    uptime: number
    responseTime: number
    errorRate: number
  }
}

const ServicesPage = () => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'active' | 'suspended' | 'pending' | 'terminated'>('all')
  const [selectedType, setSelectedType] = useState<'all' | 'vps' | 'storage' | 'networking' | 'backup' | 'managed'>('all')

  // Mock data for services
  const services: Service[] = [
    {
      id: 'SRV001',
      name: 'Premium VPS Server',
      type: 'vps',
      status: 'active',
      customer: 'TechCorp Solutions',
      monthlyRevenue: 599,
      startDate: '2023-01-15',
      resourceUsage: { current: 75, limit: 100, unit: 'GB' },
      performance: { uptime: 99.9, responseTime: 42, errorRate: 0.1 }
    },
    {
      id: 'SRV002',
      name: 'Enterprise Storage',
      type: 'storage',
      status: 'active',
      customer: 'Global Finance Inc',
      monthlyRevenue: 299,
      startDate: '2023-03-20',
      resourceUsage: { current: 450, limit: 500, unit: 'GB' },
      performance: { uptime: 99.95, responseTime: 28, errorRate: 0.05 }
    },
    {
      id: 'SRV003',
      name: 'Backup Service Pro',
      type: 'backup',
      status: 'suspended',
      customer: 'Healthcare Plus',
      monthlyRevenue: 199,
      startDate: '2023-06-10',
      resourceUsage: { current: 200, limit: 250, unit: 'GB' },
      performance: { uptime: 0, responseTime: 0, errorRate: 0 }
    },
    {
      id: 'SRV004',
      name: 'Managed Hosting',
      type: 'managed',
      status: 'active',
      customer: 'Retail Giants Co',
      monthlyRevenue: 899,
      startDate: '2022-11-05',
      resourceUsage: { current: 80, limit: 100, unit: '%' },
      performance: { uptime: 99.99, responseTime: 35, errorRate: 0.01 }
    },
    {
      id: 'SRV005',
      name: 'Network Load Balancer',
      type: 'networking',
      status: 'pending',
      customer: 'StartupXYZ',
      monthlyRevenue: 399,
      startDate: '2024-01-20',
      resourceUsage: { current: 0, limit: 1000, unit: 'req/s' },
      performance: { uptime: 0, responseTime: 0, errorRate: 0 }
    }
  ]

  const filteredServices = services.filter(service => {
    if (selectedStatus !== 'all' && service.status !== selectedStatus) return false
    if (selectedType !== 'all' && service.type !== selectedType) return false
    return true
  })

  const totalActiveServices = services.filter(s => s.status === 'active').length
  const totalRevenue = services.filter(s => s.status === 'active').reduce((sum, s) => sum + s.monthlyRevenue, 0)
  const averageUptime = services.filter(s => s.status === 'active' && s.performance.uptime > 0)
    .reduce((sum, s, _, arr) => sum + s.performance.uptime / arr.length, 0)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getStatusIcon = (status: Service['status']) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="text-green-600" size={16} />
      case 'suspended':
        return <PauseCircle className="text-orange-600" size={16} />
      case 'pending':
        return <Activity className="text-blue-600" size={16} />
      case 'terminated':
        return <AlertCircle className="text-red-600" size={16} />
    }
  }

  const getStatusColor = (status: Service['status']) => {
    switch (status) {
      case 'active':
        return 'text-green-600 bg-green-50'
      case 'suspended':
        return 'text-orange-600 bg-orange-50'
      case 'pending':
        return 'text-blue-600 bg-blue-50'
      case 'terminated':
        return 'text-red-600 bg-red-50'
    }
  }

  const getTypeIcon = (type: Service['type']) => {
    switch (type) {
      case 'vps':
        return <Server size={16} />
      case 'storage':
        return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      case 'networking':
        return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
        </svg>
      case 'backup':
        return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
      case 'managed':
        return <Settings size={16} />
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Server className="text-blue-600" size={28} aria-hidden="true" />
            {t('common.navigation.main-menu-submenu.active-services')}
          </h1>
          <p className="text-gray-600 mt-1">
            Manage and monitor all active services
          </p>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Total Active Services</p>
              <p className="text-2xl font-bold text-text-primary mt-1">{totalActiveServices}</p>
              <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                <TrendingUp size={16} />
                +5% from last month
              </p>
            </div>
            <CheckCircle className="text-green-600" size={40} />
          </div>
        </div>

        <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Monthly Revenue</p>
              <p className="text-2xl font-bold text-text-primary mt-1">{formatCurrency(totalRevenue)}</p>
              <p className="text-sm text-text-tertiary mt-2">From active services</p>
            </div>
            <svg className="text-blue-600 w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>

        <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Average Uptime</p>
              <p className="text-2xl font-bold text-text-primary mt-1">{averageUptime.toFixed(2)}%</p>
              <p className="text-sm text-text-tertiary mt-2">Last 30 days</p>
            </div>
            <Activity className="text-purple-600" size={40} />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <label htmlFor="status-filter" className="text-sm font-medium text-text-primary">
              Status:
            </label>
            <select
              id="status-filter"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value as 'all' | 'active' | 'suspended' | 'pending' | 'terminated')}
              className="px-3 py-1.5 text-sm border border-border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-interactive-focus bg-bg-primary text-text-primary"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="suspended">Suspended</option>
              <option value="pending">Pending</option>
              <option value="terminated">Terminated</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="type-filter" className="text-sm font-medium text-text-primary">
              Type:
            </label>
            <select
              id="type-filter"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value as 'all' | 'vps' | 'storage' | 'networking' | 'backup' | 'managed')}
              className="px-3 py-1.5 text-sm border border-border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-interactive-focus bg-bg-primary text-text-primary"
            >
              <option value="all">All Types</option>
              <option value="vps">VPS</option>
              <option value="storage">Storage</option>
              <option value="networking">Networking</option>
              <option value="backup">Backup</option>
              <option value="managed">Managed</option>
            </select>
          </div>

          <div className="ml-auto text-sm text-gray-600">
            Showing {filteredServices.length} of {services.length} services
          </div>
        </div>
      </div>

      {/* Services Table */}
      <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-bg-secondary border-b border-border-primary">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Service
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Usage
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Performance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Revenue
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-bg-primary divide-y divide-border-primary">
              {filteredServices.map((service) => (
                <tr key={service.id} className="hover:bg-bg-secondary">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-text-primary">{service.name}</div>
                      <div className="text-sm text-text-tertiary">{service.id}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{service.customer}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2 text-sm text-gray-900">
                      {getTypeIcon(service.type)}
                      <span className="capitalize">{service.type}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(service.status)}`}>
                      {getStatusIcon(service.status)}
                      <span className="capitalize">{service.status}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">
                      <div className="text-gray-900">
                        {service.resourceUsage.current}/{service.resourceUsage.limit} {service.resourceUsage.unit}
                      </div>
                      <div className="w-24 bg-gray-200 rounded-full h-1.5 mt-1">
                        <div 
                          className={`h-1.5 rounded-full ${
                            (service.resourceUsage.current / service.resourceUsage.limit) > 0.8 
                              ? 'bg-red-600' 
                              : 'bg-green-600'
                          }`}
                          style={{ width: `${(service.resourceUsage.current / service.resourceUsage.limit) * 100}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {service.status === 'active' ? (
                      <div className="text-sm">
                        <div className="text-gray-900">{service.performance.uptime}% uptime</div>
                        <div className="text-gray-500">{service.performance.responseTime}ms response</div>
                      </div>
                    ) : (
                      <span className="text-sm text-gray-400">N/A</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {formatCurrency(service.monthlyRevenue)}/mo
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-blue-600 hover:text-blue-900 mr-3">
                      Manage
                    </button>
                    <button className="text-gray-600 hover:text-gray-900">
                      Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default ServicesPage
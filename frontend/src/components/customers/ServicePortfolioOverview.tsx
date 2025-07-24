import { useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { 
  Package,
  Server,
  Database,
  Network,
  HardDrive,
  Shield,
  AlertCircle,
  CheckCircle,
  PauseCircle,
  Clock,
  Zap
} from 'lucide-react'
import { Customer, CustomerService } from '../../services/mockTopCustomersData'

interface ServicePortfolioOverviewProps {
  customers: Customer[]
  services: Record<string, CustomerService[]>
  isLoading: boolean
}

type ViewMode = 'grid' | 'list' | 'performance' | 'utilization'
type ServiceTypeFilter = 'all' | CustomerService['serviceType']

const ServicePortfolioOverview = ({ 
  customers, 
  services,
  isLoading 
}: ServicePortfolioOverviewProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null)
  const [serviceTypeFilter, setServiceTypeFilter] = useState<ServiceTypeFilter>('all')
  const [showOnlyActive, setShowOnlyActive] = useState(false)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatPercentage = (value: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }).format(value) + '%'
  }


  // Get service icon and color
  const getServiceIcon = (type: CustomerService['serviceType']) => {
    switch (type) {
      case 'vps':
        return { icon: Server, color: 'text-blue-600 bg-blue-50' }
      case 'storage':
        return { icon: Database, color: 'text-green-600 bg-green-50' }
      case 'networking':
        return { icon: Network, color: 'text-purple-600 bg-purple-50' }
      case 'backup':
        return { icon: HardDrive, color: 'text-orange-600 bg-orange-50' }
      case 'managed':
        return { icon: Shield, color: 'text-indigo-600 bg-indigo-50' }
      default:
        return { icon: Package, color: 'text-gray-600 bg-gray-50' }
    }
  }

  // Get status icon and color
  const getStatusIcon = (status: CustomerService['status']) => {
    switch (status) {
      case 'active':
        return { icon: CheckCircle, color: 'text-green-600' }
      case 'suspended':
        return { icon: PauseCircle, color: 'text-red-600' }
      case 'pending':
        return { icon: Clock, color: 'text-amber-600' }
      default:
        return { icon: AlertCircle, color: 'text-gray-600' }
    }
  }

  // Get growth potential color
  const getGrowthPotentialColor = (potential: CustomerService['growthPotential']) => {
    switch (potential) {
      case 'high':
        return 'text-green-600 bg-green-50 border-green-200'
      case 'medium':
        return 'text-blue-600 bg-blue-50 border-blue-200'
      case 'low':
        return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }

  // Filter and prepare services data
  const filteredServices = useMemo(() => {
    let allServices: Array<{ customer: Customer, service: CustomerService }> = []
    
    // Collect all services with customer info
    customers.forEach(customer => {
      const customerServices = services[customer.id] || []
      customerServices.forEach(service => {
        allServices.push({ customer, service })
      })
    })

    // Apply filters
    if (selectedCustomer) {
      allServices = allServices.filter(item => item.customer.id === selectedCustomer)
    }

    if (serviceTypeFilter !== 'all') {
      allServices = allServices.filter(item => item.service.serviceType === serviceTypeFilter)
    }

    if (showOnlyActive) {
      allServices = allServices.filter(item => item.service.status === 'active')
    }

    return allServices
  }, [customers, services, selectedCustomer, serviceTypeFilter, showOnlyActive])

  // Calculate service statistics
  const serviceStats = useMemo(() => {
    const stats = {
      byType: {
        vps: { count: 0, revenue: 0, avgUtilization: 0 },
        storage: { count: 0, revenue: 0, avgUtilization: 0 },
        networking: { count: 0, revenue: 0, avgUtilization: 0 },
        backup: { count: 0, revenue: 0, avgUtilization: 0 },
        managed: { count: 0, revenue: 0, avgUtilization: 0 }
      },
      byStatus: {
        active: 0,
        suspended: 0,
        pending: 0
      },
      totalRevenue: 0,
      avgPerformanceScore: 0,
      highGrowthCount: 0
    }

    filteredServices.forEach(({ service }) => {
      // Count by type
      stats.byType[service.serviceType].count++
      stats.byType[service.serviceType].revenue += service.monthlyRevenue
      stats.byType[service.serviceType].avgUtilization += 
        (service.resourceUsage.current / service.resourceUsage.limit) * 100

      // Count by status
      stats.byStatus[service.status]++

      // Total revenue
      stats.totalRevenue += service.monthlyRevenue

      // Performance score
      stats.avgPerformanceScore += service.performanceScore

      // Growth potential
      if (service.growthPotential === 'high') {
        stats.highGrowthCount++
      }
    })

    // Calculate averages
    if (filteredServices.length > 0) {
      stats.avgPerformanceScore /= filteredServices.length
      Object.keys(stats.byType).forEach(type => {
        const serviceType = type as CustomerService['serviceType']
        if (stats.byType[serviceType].count > 0) {
          stats.byType[serviceType].avgUtilization /= stats.byType[serviceType].count
        }
      })
    }

    return stats
  }, [filteredServices])

  // Render service grid view
  const renderGridView = () => {
    const serviceTypes: CustomerService['serviceType'][] = ['vps', 'storage', 'networking', 'backup', 'managed']
    
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {serviceTypes.map(type => {
          const { icon: Icon, color } = getServiceIcon(type)
          const typeStats = serviceStats.byType[type]
          const typeServices = filteredServices.filter(({ service }) => service.serviceType === type)
          
          return (
            <div key={type} className={`rounded-lg border p-4 ${color.replace('text-', 'border-')}`}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">
                      {t(`topCustomers.services.${type}`)}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {typeStats.count} {t('topCustomers.portfolio.services')}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold text-gray-900">
                    {formatCurrency(typeStats.revenue)}
                  </p>
                  <p className="text-xs text-gray-600">{t('topCustomers.portfolio.monthly')}</p>
                </div>
              </div>

              {/* Utilization Bar */}
              <div className="mb-4">
                <div className="flex justify-between mb-1">
                  <span className="text-xs text-gray-600">{t('topCustomers.portfolio.avgUtilization')}</span>
                  <span className="text-xs font-medium">{formatPercentage(typeStats.avgUtilization)}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-500 ${
                      typeStats.avgUtilization > 80 ? 'bg-red-500' :
                      typeStats.avgUtilization > 60 ? 'bg-amber-500' :
                      'bg-green-500'
                    }`}
                    style={{ width: `${typeStats.avgUtilization}%` }}
                  />
                </div>
              </div>

              {/* Top Services */}
              <div className="space-y-2">
                <p className="text-xs font-medium text-gray-700 mb-2">
                  {t('topCustomers.portfolio.topServices')}
                </p>
                {typeServices.slice(0, 3).map(({ customer, service }) => (
                  <div key={service.serviceId} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <img
                        src={customer.logo}
                        alt={customer.name}
                        className="w-4 h-4 rounded"
                      />
                      <span className="text-gray-700 truncate max-w-[120px]">
                        {customer.name}
                      </span>
                    </div>
                    <span className="font-medium text-gray-900">
                      {formatCurrency(service.monthlyRevenue)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    )
  }

  // Render service list view
  const renderListView = () => {
    return (
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-700">
                {t('topCustomers.portfolio.customer')}
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-700">
                {t('topCustomers.portfolio.service')}
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-700">
                {t('topCustomers.portfolio.type')}
              </th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-700">
                {t('topCustomers.portfolio.status')}
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-700">
                {t('topCustomers.portfolio.usage')}
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-700">
                {t('topCustomers.portfolio.revenue')}
              </th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-700">
                {t('topCustomers.portfolio.performance')}
              </th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-700">
                {t('topCustomers.portfolio.growth')}
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredServices.map(({ customer, service }) => {
              const { icon: ServiceIcon, color: serviceColor } = getServiceIcon(service.serviceType)
              const { icon: StatusIcon, color: statusColor } = getStatusIcon(service.status)
              const utilizationPercentage = (service.resourceUsage.current / service.resourceUsage.limit) * 100
              
              return (
                <tr key={service.serviceId} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <img
                        src={customer.logo}
                        alt={customer.name}
                        className="w-6 h-6 rounded"
                      />
                      <span className="text-sm text-gray-900">{customer.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-gray-900">{service.serviceName}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className={`w-6 h-6 rounded flex items-center justify-center ${serviceColor}`}>
                        <ServiceIcon size={14} />
                      </div>
                      <span className="text-sm text-gray-700">
                        {t(`topCustomers.services.${service.serviceType}`)}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <StatusIcon className={statusColor} size={16} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">
                          {service.resourceUsage.current}/{service.resourceUsage.limit}
                        </p>
                        <p className="text-xs text-gray-600">{service.resourceUsage.unit}</p>
                      </div>
                      <div className="w-16">
                        <div className="w-full bg-gray-200 rounded-full h-1.5">
                          <div 
                            className={`h-1.5 rounded-full ${
                              utilizationPercentage > 80 ? 'bg-red-500' :
                              utilizationPercentage > 60 ? 'bg-amber-500' :
                              'bg-green-500'
                            }`}
                            style={{ width: `${utilizationPercentage}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="text-sm font-semibold text-gray-900">
                      {formatCurrency(service.monthlyRevenue)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`text-sm font-medium ${
                      service.performanceScore >= 90 ? 'text-green-600' :
                      service.performanceScore >= 70 ? 'text-blue-600' :
                      'text-amber-600'
                    }`}>
                      {service.performanceScore.toFixed(0)}%
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`text-xs px-2 py-1 rounded-full border ${getGrowthPotentialColor(service.growthPotential)}`}>
                      {t(`topCustomers.portfolio.growth.${service.growthPotential}`)}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    )
  }

  // Render performance view
  const renderPerformanceView = () => {
    // Group services by performance score ranges
    const performanceGroups = {
      excellent: filteredServices.filter(({ service }) => service.performanceScore >= 90),
      good: filteredServices.filter(({ service }) => service.performanceScore >= 70 && service.performanceScore < 90),
      fair: filteredServices.filter(({ service }) => service.performanceScore >= 50 && service.performanceScore < 70),
      poor: filteredServices.filter(({ service }) => service.performanceScore < 50)
    }

    return (
      <div className="space-y-6">
        {/* Performance Distribution */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <Zap className="text-green-600" size={24} />
              <span className="text-2xl font-bold text-green-900">
                {performanceGroups.excellent.length}
              </span>
            </div>
            <p className="text-sm text-green-700">{t('topCustomers.portfolio.performance.excellent')}</p>
            <p className="text-xs text-green-600 mt-1">90%+</p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <CheckCircle className="text-blue-600" size={24} />
              <span className="text-2xl font-bold text-blue-900">
                {performanceGroups.good.length}
              </span>
            </div>
            <p className="text-sm text-blue-700">{t('topCustomers.portfolio.performance.good')}</p>
            <p className="text-xs text-blue-600 mt-1">70-89%</p>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <AlertCircle className="text-amber-600" size={24} />
              <span className="text-2xl font-bold text-amber-900">
                {performanceGroups.fair.length}
              </span>
            </div>
            <p className="text-sm text-amber-700">{t('topCustomers.portfolio.performance.fair')}</p>
            <p className="text-xs text-amber-600 mt-1">50-69%</p>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <AlertCircle className="text-red-600" size={24} />
              <span className="text-2xl font-bold text-red-900">
                {performanceGroups.poor.length}
              </span>
            </div>
            <p className="text-sm text-red-700">{t('topCustomers.portfolio.performance.poor')}</p>
            <p className="text-xs text-red-600 mt-1">&lt;50%</p>
          </div>
        </div>

        {/* Top Performing Services */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {t('topCustomers.portfolio.topPerforming')}
          </h3>
          <div className="space-y-3">
            {filteredServices
              .sort((a, b) => b.service.performanceScore - a.service.performanceScore)
              .slice(0, 5)
              .map(({ customer, service }) => (
                <div key={service.serviceId} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={customer.logo}
                      alt={customer.name}
                      className="w-8 h-8 rounded"
                    />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{service.serviceName}</p>
                      <p className="text-xs text-gray-600">{customer.name}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900">
                        {service.performanceScore.toFixed(0)}%
                      </p>
                      <p className="text-xs text-gray-600">{t('topCustomers.portfolio.score')}</p>
                    </div>
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full"
                        style={{ width: `${service.performanceScore}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    )
  }

  // Render utilization view
  const renderUtilizationView = () => {
    const utilizationRanges = {
      critical: filteredServices.filter(({ service }) => 
        (service.resourceUsage.current / service.resourceUsage.limit) * 100 > 80
      ),
      high: filteredServices.filter(({ service }) => {
        const util = (service.resourceUsage.current / service.resourceUsage.limit) * 100
        return util > 60 && util <= 80
      }),
      medium: filteredServices.filter(({ service }) => {
        const util = (service.resourceUsage.current / service.resourceUsage.limit) * 100
        return util > 40 && util <= 60
      }),
      low: filteredServices.filter(({ service }) => 
        (service.resourceUsage.current / service.resourceUsage.limit) * 100 <= 40
      )
    }

    return (
      <div className="space-y-6">
        {/* Utilization Alerts */}
        {utilizationRanges.critical.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <AlertCircle className="text-red-600" size={24} />
              <div>
                <p className="font-medium text-red-900">
                  {t('topCustomers.portfolio.criticalUtilization', { count: utilizationRanges.critical.length })}
                </p>
                <p className="text-sm text-red-700 mt-1">
                  {t('topCustomers.portfolio.upgradeRecommended')}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Utilization by Service Type */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {t('topCustomers.portfolio.utilizationByType')}
          </h3>
          <div className="space-y-4">
            {Object.entries(serviceStats.byType).map(([type, stats]) => {
              const { icon: Icon, color } = getServiceIcon(type as CustomerService['serviceType'])
              
              return (
                <div key={type} className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}>
                    <Icon size={20} />
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-900">
                        {t(`topCustomers.services.${type}`)}
                      </span>
                      <span className="text-sm text-gray-600">
                        {formatPercentage(stats.avgUtilization)}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className={`h-3 rounded-full transition-all duration-500 ${
                          stats.avgUtilization > 80 ? 'bg-red-500' :
                          stats.avgUtilization > 60 ? 'bg-amber-500' :
                          'bg-green-500'
                        }`}
                        style={{ width: `${stats.avgUtilization}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">{stats.count}</p>
                    <p className="text-xs text-gray-600">{t('topCustomers.portfolio.services')}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* High Utilization Services */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {t('topCustomers.portfolio.highUtilizationServices')}
          </h3>
          <div className="space-y-3">
            {[...utilizationRanges.critical, ...utilizationRanges.high]
              .slice(0, 10)
              .map(({ customer, service }) => {
                const utilization = (service.resourceUsage.current / service.resourceUsage.limit) * 100
                
                return (
                  <div key={service.serviceId} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={customer.logo}
                        alt={customer.name}
                        className="w-8 h-8 rounded"
                      />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{service.serviceName}</p>
                        <p className="text-xs text-gray-600">
                          {customer.name} • {t(`topCustomers.services.${service.serviceType}`)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">
                          {service.resourceUsage.current}/{service.resourceUsage.limit} {service.resourceUsage.unit}
                        </p>
                        <p className={`text-xs font-medium ${
                          utilization > 80 ? 'text-red-600' :
                          utilization > 60 ? 'text-amber-600' :
                          'text-green-600'
                        }`}>
                          {formatPercentage(utilization)}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
          </div>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="animate-pulse" data-testid="loading-skeleton">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-6"></div>
          <div className="h-96 bg-gray-200 rounded"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Package className="text-blue-600" size={20} />
          {t('topCustomers.portfolio.title')}
        </h2>
        
        <div className="flex items-center gap-4">
          {/* Customer Selector */}
          <select
            value={selectedCustomer || ''}
            onChange={(e) => setSelectedCustomer(e.target.value || null)}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">{t('topCustomers.portfolio.allCustomers')}</option>
            {customers.map(customer => (
              <option key={customer.id} value={customer.id}>
                {customer.name}
              </option>
            ))}
          </select>
          
          {/* Service Type Filter */}
          <select
            value={serviceTypeFilter}
            onChange={(e) => setServiceTypeFilter(e.target.value as ServiceTypeFilter)}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">{t('topCustomers.portfolio.allTypes')}</option>
            <option value="vps">{t('topCustomers.services.vps')}</option>
            <option value="storage">{t('topCustomers.services.storage')}</option>
            <option value="networking">{t('topCustomers.services.networking')}</option>
            <option value="backup">{t('topCustomers.services.backup')}</option>
            <option value="managed">{t('topCustomers.services.managed')}</option>
          </select>
          
          {/* Active Only Toggle */}
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showOnlyActive}
              onChange={(e) => setShowOnlyActive(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">{t('topCustomers.portfolio.activeOnly')}</span>
          </label>
          
          {/* View Mode Selector */}
          <select
            value={viewMode}
            onChange={(e) => setViewMode(e.target.value as ViewMode)}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="grid">{t('topCustomers.portfolio.gridView')}</option>
            <option value="list">{t('topCustomers.portfolio.listView')}</option>
            <option value="performance">{t('topCustomers.portfolio.performanceView')}</option>
            <option value="utilization">{t('topCustomers.portfolio.utilizationView')}</option>
          </select>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <div className="text-center">
          <p className="text-sm text-gray-600">{t('topCustomers.portfolio.totalServices')}</p>
          <p className="text-2xl font-bold text-gray-900">{filteredServices.length}</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-600">{t('topCustomers.portfolio.activeServices')}</p>
          <p className="text-2xl font-bold text-green-600">{serviceStats.byStatus.active}</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-600">{t('topCustomers.portfolio.totalRevenue')}</p>
          <p className="text-2xl font-bold text-gray-900">
            {formatCurrency(serviceStats.totalRevenue)}
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-600">{t('topCustomers.portfolio.avgPerformance')}</p>
          <p className="text-2xl font-bold text-blue-600">
            {serviceStats.avgPerformanceScore.toFixed(0)}%
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-600">{t('topCustomers.portfolio.highGrowth')}</p>
          <p className="text-2xl font-bold text-green-600">{serviceStats.highGrowthCount}</p>
        </div>
      </div>

      {/* View Content */}
      {viewMode === 'grid' && renderGridView()}
      {viewMode === 'list' && renderListView()}
      {viewMode === 'performance' && renderPerformanceView()}
      {viewMode === 'utilization' && renderUtilizationView()}
    </div>
  )
}

export default ServicePortfolioOverview
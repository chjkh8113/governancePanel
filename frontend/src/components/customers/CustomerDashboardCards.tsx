import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { 
  Phone, 
  Mail, 
  Eye, 
  TrendingUp, 
  TrendingDown, 
  Clock,
  Shield,
  Briefcase,
  Calendar
} from 'lucide-react'
import { Customer, CustomerMetrics, CustomerHealth } from '../../services/mockTopCustomersData'
import { dataAttrs } from '../../utils/dataAttributes'

interface CustomerDashboardCardsProps {
  customers: Customer[]
  metrics: CustomerMetrics[]
  health: CustomerHealth[]
  isLoading: boolean
  displayCount?: number
}

type SortOption = 'revenue' | 'services' | 'tenure' | 'health'

const CustomerDashboardCards = ({ 
  customers, 
  metrics, 
  health,
  isLoading,
  displayCount = 10
}: CustomerDashboardCardsProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'
  const [sortBy, setSortBy] = useState<SortOption>('revenue')
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)
  const [cardsToShow, setCardsToShow] = useState(displayCount)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
      notation: 'compact'
    }).format(amount)
  }

  const formatTenure = (months: number) => {
    const years = Math.floor(months / 12)
    const remainingMonths = months % 12
    
    if (years > 0 && remainingMonths > 0) {
      return t('topCustomers.cards.tenureFormat', { years, months: remainingMonths })
    } else if (years > 0) {
      return t('topCustomers.cards.tenureYears', { years })
    } else {
      return t('topCustomers.cards.tenureMonths', { months })
    }
  }

  const getHealthColor = (score: number) => {
    if (score >= 85) return 'text-green-600 bg-green-50 border-green-200'
    if (score >= 70) return 'text-blue-600 bg-blue-50 border-blue-200'
    if (score >= 50) return 'text-amber-600 bg-amber-50 border-amber-200'
    return 'text-red-600 bg-red-50 border-red-200'
  }

  const getHealthIcon = (category: CustomerHealth['scoreCategory']) => {
    switch (category) {
      case 'excellent':
        return <Shield className="text-green-600" size={16} />
      case 'good':
        return <Shield className="text-blue-600" size={16} />
      case 'warning':
        return <Shield className="text-amber-600" size={16} />
      case 'critical':
        return <Shield className="text-red-600" size={16} />
    }
  }

  const getContractStatusColor = (status: Customer['contractStatus']) => {
    switch (status) {
      case 'active':
        return 'text-green-600 bg-green-50'
      case 'expiring':
        return 'text-amber-600 bg-amber-50'
      case 'renewal':
        return 'text-blue-600 bg-blue-50'
    }
  }

  // Combine and sort data
  const combinedData = customers.map(customer => {
    const metric = metrics.find(m => m.customerId === customer.id)
    const customerHealth = health.find(h => h.customerId === customer.id)
    
    return {
      customer,
      metric,
      health: customerHealth,
      // Calculate active services count (would come from services data in real implementation)
      activeServices: 3 + Math.floor(Math.random() * 5)
    }
  })

  // Sort based on selected option
  const sortedData = [...combinedData].sort((a, b) => {
    switch (sortBy) {
      case 'revenue':
        return (b.metric?.monthlyRecurringRevenue || 0) - (a.metric?.monthlyRecurringRevenue || 0)
      case 'services':
        return b.activeServices - a.activeServices
      case 'tenure':
        return b.customer.accountAge - a.customer.accountAge
      case 'health':
        return (b.health?.overallScore || 0) - (a.health?.overallScore || 0)
      default:
        return 0
    }
  })

  const displayData = sortedData.slice(0, cardsToShow)

  if (isLoading) {
    return (
      <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
        <div className="animate-pulse" data-testid="loading-spinner">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-64 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6" {...dataAttrs({ component: 'customer-dashboard-cards', section: 'customer-cards' })}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-text-primary flex items-center gap-2">
          <Briefcase className="text-blue-600" size={20} />
          {t('topCustomers.cards.title')}
        </h2>
        
        {/* Sort Options */}
        <div className="flex items-center gap-2">
          <label className="text-sm text-text-secondary">{t('topCustomers.cards.sortBy')}:</label>
          <select
            {...dataAttrs({ element: 'sort-select', field: 'customer-sort' })}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="px-3 py-1 text-sm border border-border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-interactive-focus bg-bg-primary text-text-primary"
          >
            <option value="revenue">{t('topCustomers.cards.sortRevenue')}</option>
            <option value="services">{t('topCustomers.cards.sortServices')}</option>
            <option value="tenure">{t('topCustomers.cards.sortTenure')}</option>
            <option value="health">{t('topCustomers.cards.sortHealth')}</option>
          </select>
        </div>
      </div>

      {/* Customer Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4" {...dataAttrs({ list: 'customer-cards' })}>
        {displayData.map(({ customer, metric, health: customerHealth }, index) => (
          <div
            {...dataAttrs({ 
              listId: index.toString(), 
              component: 'customer-card',
              customerId: customer.id,
              state: hoveredCard === customer.id ? 'hovered' : 'default'
            })}
            key={customer.id}
            className="bg-bg-primary border border-border-primary rounded-lg p-4 hover:shadow-lg transition-all cursor-pointer"
            data-testid="customer-card"
            onMouseEnter={() => setHoveredCard(customer.id)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            {/* Customer Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <img
                  src={customer.logo}
                  alt={customer.name}
                  className="w-12 h-12 rounded-lg object-cover"
                  loading="lazy"
                />
                <div>
                  <h3 className="text-sm font-semibold text-text-primary line-clamp-1" {...dataAttrs({ element: 'customer-name' })}>
                    {customer.name}
                  </h3>
                  <p className="text-xs text-text-secondary">
                    {t(`topCustomers.segments.${customer.segment}`)}
                  </p>
                </div>
              </div>
              
              {/* Health Score */}
              {customerHealth && (
                <div className={`px-2 py-1 rounded-full ${getHealthColor(customerHealth.overallScore)}`}>
                  <div className="flex items-center gap-1">
                    {getHealthIcon(customerHealth.scoreCategory)}
                    <span className="text-xs font-medium">
                      {customerHealth.overallScore.toFixed(0)}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Revenue and Metrics */}
            <div className="space-y-2 mb-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-text-secondary">{t('topCustomers.cards.revenue')}:</span>
                <div className="flex items-center gap-1">
                  <span className="text-sm font-semibold text-text-primary">
                    {metric ? formatCurrency(metric.monthlyRecurringRevenue) : '-'}
                  </span>
                  {metric && metric.growthRate3Months !== 0 && (
                    metric.growthRate3Months > 0 ? (
                      <TrendingUp className="text-green-600" size={12} />
                    ) : (
                      <TrendingDown className="text-red-600" size={12} />
                    )
                  )}
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-xs text-text-secondary">{t('topCustomers.cards.services')}:</span>
                <span className="text-sm font-medium text-text-primary">
                  {3 + Math.floor(Math.random() * 5)}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-xs text-text-secondary">{t('topCustomers.cards.tenure')}:</span>
                <div className="flex items-center gap-1">
                  <Clock size={12} className="text-text-tertiary" />
                  <span className="text-sm text-text-primary">
                    {formatTenure(customer.accountAge)}
                  </span>
                </div>
              </div>
            </div>

            {/* Contract Status */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-text-secondary">{t('topCustomers.cards.contract')}:</span>
              <span className={`text-xs px-2 py-1 rounded-full ${getContractStatusColor(customer.contractStatus)}`}>
                {t(`topCustomers.contractStatus.${customer.contractStatus}`)}
              </span>
            </div>

            {/* Contact Info (shown on hover) */}
            {hoveredCard === customer.id && (
              <div className="border-t border-border-primary pt-3 mt-3 space-y-2">
                <div className="text-xs text-text-secondary">
                  <p className="font-medium text-text-primary">{customer.primaryContact.name}</p>
                  <p>{customer.primaryContact.position}</p>
                </div>
                
                {/* Quick Actions */}
                <div className="flex items-center gap-2">
                  <button
                    {...dataAttrs({ element: 'call-button', action: 'call-customer' })}
                    onClick={(e) => {
                      e.stopPropagation()
                      window.location.href = `tel:${customer.primaryContact.phone}`
                    }}
                    className="flex-1 px-2 py-1 text-xs bg-green-50 text-green-600 rounded hover:bg-green-100 flex items-center justify-center gap-1"
                  >
                    <Phone size={12} />
                    {t('topCustomers.cards.call')}
                  </button>
                  <button
                    {...dataAttrs({ element: 'email-button', action: 'email-customer' })}
                    onClick={(e) => {
                      e.stopPropagation()
                      window.location.href = `mailto:${customer.primaryContact.email}`
                    }}
                    className="flex-1 px-2 py-1 text-xs bg-blue-50 text-blue-600 rounded hover:bg-blue-100 flex items-center justify-center gap-1"
                  >
                    <Mail size={12} />
                    {t('topCustomers.cards.email')}
                  </button>
                  <button
                    {...dataAttrs({ element: 'view-button', action: 'view-details' })}
                    onClick={(e) => {
                      e.stopPropagation()
                      console.log('View details:', customer.id)
                    }}
                    className="flex-1 px-2 py-1 text-xs bg-bg-secondary text-text-secondary rounded hover:bg-bg-tertiary flex items-center justify-center gap-1"
                    aria-label={`View details for ${customer.name}`}
                  >
                    <Eye size={12} />
                    {t('topCustomers.cards.view')}
                  </button>
                </div>
              </div>
            )}

            {/* Contract End Date (if expiring) */}
            {customer.contractStatus === 'expiring' && (
              <div className="mt-3 p-2 bg-amber-50 rounded text-xs text-amber-700 flex items-center gap-1">
                <Calendar size={12} />
                {t('topCustomers.cards.expiresOn', { 
                  date: new Date(customer.contractEndDate).toLocaleDateString(isRTL ? 'fa-IR' : 'en-US')
                })}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Load More */}
      {cardsToShow < sortedData.length && (
        <div className="mt-6 text-center">
          <button
            onClick={() => setCardsToShow(prev => Math.min(prev + displayCount, sortedData.length))}
            className="px-6 py-2 text-sm bg-interactive-primary text-white rounded-lg hover:bg-interactive-hover"
          >
            {t('topCustomers.cards.loadMore', { 
              showing: cardsToShow, 
              total: sortedData.length 
            })}
          </button>
        </div>
      )}

      {/* Summary Stats */}
      <div className="mt-6 pt-6 border-t border-border-primary grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center">
          <p className="text-2xl font-bold text-text-primary">
            {sortedData.filter(d => d.health?.scoreCategory === 'excellent').length}
          </p>
          <p className="text-sm text-text-secondary">{t('topCustomers.cards.excellentHealth')}</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-amber-600">
            {sortedData.filter(d => d.customer.contractStatus === 'expiring').length}
          </p>
          <p className="text-sm text-text-secondary">{t('topCustomers.cards.expiringContracts')}</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-green-600">
            {sortedData.filter(d => (d.metric?.growthRate3Months || 0) > 10).length}
          </p>
          <p className="text-sm text-text-secondary">{t('topCustomers.cards.highGrowth')}</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-blue-600">
            {formatCurrency(sortedData.reduce((sum, d) => sum + (d.metric?.monthlyRecurringRevenue || 0), 0))}
          </p>
          <p className="text-sm text-text-secondary">{t('topCustomers.cards.totalRevenue')}</p>
        </div>
      </div>
    </div>
  )
}

export default CustomerDashboardCards
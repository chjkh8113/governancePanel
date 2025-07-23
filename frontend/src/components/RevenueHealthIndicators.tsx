import { useTranslation } from 'react-i18next'
import { Activity, Clock, Percent, DollarSign, TrendingUp, Globe } from 'lucide-react'
import { HealthIndicators } from '../services/mockRevenueData'

interface RevenueHealthIndicatorsProps {
  healthIndicators: HealthIndicators
  isLoading: boolean
}

interface MetricCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon: React.ElementType
  color: string
  trend?: number
  status?: 'good' | 'warning' | 'critical'
}

const MetricCard = ({ title, value, subtitle, icon: Icon, color, trend, status }: MetricCardProps) => {
  const statusColors = {
    good: 'bg-green-50 border-green-200',
    warning: 'bg-yellow-50 border-yellow-200',
    critical: 'bg-red-50 border-red-200'
  }

  const statusTextColors = {
    good: 'text-green-700',
    warning: 'text-yellow-700',
    critical: 'text-red-700'
  }

  return (
    <div className={`p-4 rounded-lg border ${status ? statusColors[status] : 'bg-gray-50 border-gray-200'}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <p className={`text-2xl font-bold ${status ? statusTextColors[status] : 'text-gray-900'}`}>
            {value}
          </p>
          {subtitle && (
            <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
          )}
          {trend !== undefined && (
            <div className={`flex items-center gap-1 mt-2 text-sm ${
              trend > 0 ? 'text-green-600' : trend < 0 ? 'text-red-600' : 'text-gray-500'
            }`}>
              <TrendingUp size={14} className={trend < 0 ? 'rotate-180' : ''} />
              <span>{Math.abs(trend)}%</span>
            </div>
          )}
        </div>
        <div className={`p-2 rounded-lg bg-white`}>
          <Icon size={20} className={color} />
        </div>
      </div>
    </div>
  )
}

const RevenueHealthIndicators = ({ healthIndicators, isLoading }: RevenueHealthIndicatorsProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'

  const formatPercentage = (value: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'percent',
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }).format(value / 100)
  }

  const formatDays = (value: number) => {
    const formatted = new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }).format(value)
    return `${formatted} ${t('revenue.health.days')}`
  }

  const getEfficiencyStatus = (value: number) => {
    if (value >= 95) return 'good'
    if (value >= 85) return 'warning'
    return 'critical'
  }

  const getPaymentStatus = (value: number) => {
    if (value >= 80) return 'good'
    if (value >= 65) return 'warning'
    return 'critical'
  }

  const getDaysStatus = (value: number) => {
    if (value <= 10) return 'good'
    if (value <= 20) return 'warning'
    return 'critical'
  }

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-24 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const metrics = [
    {
      title: t('revenue.health.collectionEfficiency'),
      value: formatPercentage(healthIndicators.collectionEfficiency),
      subtitle: t('revenue.health.invoicedVsCollected'),
      icon: Percent,
      color: 'text-blue-600',
      trend: 2.3,
      status: getEfficiencyStatus(healthIndicators.collectionEfficiency) as 'good' | 'warning' | 'critical'
    },
    {
      title: t('revenue.health.onTimePayments'),
      value: formatPercentage(healthIndicators.onTimePaymentRate),
      icon: Clock,
      color: 'text-green-600',
      trend: -1.5,
      status: getPaymentStatus(healthIndicators.onTimePaymentRate) as 'good' | 'warning' | 'critical'
    },
    {
      title: t('revenue.health.avgDaysToPayment'),
      value: formatDays(healthIndicators.avgDaysToPayment),
      icon: Activity,
      color: 'text-indigo-600',
      trend: -5.2,
      status: getDaysStatus(healthIndicators.avgDaysToPayment) as 'good' | 'warning' | 'critical'
    },
    {
      title: t('revenue.health.mrrQuality'),
      value: formatPercentage(healthIndicators.mrrQualityScore),
      subtitle: t('revenue.health.recurringStability'),
      icon: TrendingUp,
      color: 'text-purple-600',
      trend: 3.7,
      status: getEfficiencyStatus(healthIndicators.mrrQualityScore) as 'good' | 'warning' | 'critical'
    }
  ]

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Activity className="text-blue-600" size={20} />
        {t('revenue.health.title')}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {metrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Currency Breakdown */}
      <div className="border-t border-gray-200 pt-4">
        <div className="flex items-center gap-2 mb-3">
          <Globe className="text-gray-600" size={16} />
          <span className="text-sm font-medium text-gray-700">
            {t('revenue.health.currencyBreakdown')}
          </span>
        </div>
        
        <div className="space-y-2">
          {Object.entries(healthIndicators.currencyBreakdown).map(([currency, percentage]) => (
            <div key={currency} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-600">{currency}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-sm text-gray-700 w-12 text-right">
                  {formatPercentage(percentage)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Refunds Impact */}
      <div className="mt-4 p-3 bg-orange-50 rounded-lg border border-orange-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <DollarSign className="text-orange-600" size={16} />
            <span className="text-sm font-medium text-orange-700">
              {t('revenue.health.refundsImpact')}
            </span>
          </div>
          <span className="text-sm font-semibold text-orange-700">
            {formatPercentage(Math.abs(healthIndicators.refundsImpact))}
          </span>
        </div>
      </div>
    </div>
  )
}

export default RevenueHealthIndicators
import { useTranslation } from 'react-i18next'
import { Activity, Clock, Percent, DollarSign, TrendingUp, Globe } from 'lucide-react'
import { HealthIndicators } from '../services/mockRevenueData'
import { toPersianNumbers } from '../utils/numberLocalization'
import { useLanguage } from '../hooks/useLanguage'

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
  const { isRTL } = useLanguage()
  const statusColors = {
    good: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800',
    warning: 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800',
    critical: 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
  }

  const statusTextColors = {
    good: 'text-green-700 dark:text-green-400',
    warning: 'text-yellow-700 dark:text-yellow-400',
    critical: 'text-red-700 dark:text-red-400'
  }

  return (
    <div className={`p-4 rounded-lg border ${status ? statusColors[status] : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700'}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-text-secondary mb-1">{title}</p>
          <p className={`text-2xl font-bold ${status ? statusTextColors[status] : 'text-text-primary'}`}>
            {value}
          </p>
          {subtitle && (
            <p className="text-xs text-text-tertiary mt-1">{subtitle}</p>
          )}
          {trend !== undefined && (
            <div className={`flex items-center gap-1 mt-2 text-sm ${
              trend > 0 ? 'text-green-600 dark:text-green-400' : trend < 0 ? 'text-red-600 dark:text-red-400' : 'text-gray-500 dark:text-gray-400'
            }`}>
              <TrendingUp size={14} className={trend < 0 ? 'rotate-180' : ''} />
              <span>{isRTL ? `٪${toPersianNumbers(Math.abs(trend).toString())}` : `${Math.abs(trend)}%`}</span>
            </div>
          )}
        </div>
        <div className={`p-2 rounded-lg bg-white dark:bg-gray-700`}>
          <Icon size={20} className={color} />
        </div>
      </div>
    </div>
  )
}

const RevenueHealthIndicators = ({ healthIndicators, isLoading }: RevenueHealthIndicatorsProps) => {
  const { t } = useTranslation()
  const { isRTL } = useLanguage()

  const formatPercentage = (value: number) => {
    const formatted = value.toFixed(1)
    return isRTL ? `٪${toPersianNumbers(formatted)}` : `${formatted}%`
  }

  const formatDays = (value: number) => {
    const formatted = value.toFixed(1)
    const localizedNumber = isRTL ? toPersianNumbers(formatted) : formatted
    return `${localizedNumber} ${t('revenue.health.days')}`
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
      <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-bg-secondary rounded w-1/2 mb-4"></div>
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-24 bg-bg-secondary rounded"></div>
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
      color: 'text-blue-600 dark:text-blue-400',
      trend: 2.3,
      status: getEfficiencyStatus(healthIndicators.collectionEfficiency) as 'good' | 'warning' | 'critical'
    },
    {
      title: t('revenue.health.onTimePayments'),
      value: formatPercentage(healthIndicators.onTimePaymentRate),
      icon: Clock,
      color: 'text-green-600 dark:text-green-400',
      trend: -1.5,
      status: getPaymentStatus(healthIndicators.onTimePaymentRate) as 'good' | 'warning' | 'critical'
    },
    {
      title: t('revenue.health.avgDaysToPayment'),
      value: formatDays(healthIndicators.avgDaysToPayment),
      icon: Activity,
      color: 'text-indigo-600 dark:text-indigo-400',
      trend: -5.2,
      status: getDaysStatus(healthIndicators.avgDaysToPayment) as 'good' | 'warning' | 'critical'
    },
    {
      title: t('revenue.health.mrrQuality'),
      value: formatPercentage(healthIndicators.mrrQualityScore),
      subtitle: t('revenue.health.recurringStability'),
      icon: TrendingUp,
      color: 'text-purple-600 dark:text-purple-400',
      trend: 3.7,
      status: getEfficiencyStatus(healthIndicators.mrrQualityScore) as 'good' | 'warning' | 'critical'
    }
  ]

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-text-primary">
        <Activity className="text-blue-600 dark:text-blue-400" size={20} />
        {t('revenue.health.title')}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {metrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Currency Breakdown */}
      <div className="border-t border-border-primary pt-4">
        <div className="flex items-center gap-2 mb-3">
          <Globe className="text-gray-600 dark:text-gray-400" size={16} />
          <span className="text-sm font-medium text-text-secondary">
            {t('revenue.health.currencyBreakdown')}
          </span>
        </div>
        
        <div className="space-y-2">
          {Object.entries(healthIndicators.currencyBreakdown).map(([currency, percentage]) => (
            <div key={currency} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-text-secondary">{currency}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-blue-600 dark:bg-blue-400 h-2 rounded-full"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-sm text-text-secondary w-12 text-right">
                  {formatPercentage(percentage)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Refunds Impact */}
      <div className="mt-4 p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <DollarSign className="text-orange-600 dark:text-orange-400" size={16} />
            <span className="text-sm font-medium text-orange-700 dark:text-orange-400">
              {t('revenue.health.refundsImpact')}
            </span>
          </div>
          <span className="text-sm font-semibold text-orange-700 dark:text-orange-400">
            {formatPercentage(Math.abs(healthIndicators.refundsImpact))}
          </span>
        </div>
      </div>
    </div>
  )
}

export default RevenueHealthIndicators
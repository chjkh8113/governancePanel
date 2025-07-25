import { useTranslation } from 'react-i18next'
import { TrendingUp, TrendingDown, Target, DollarSign } from 'lucide-react'
import { RevenueSummary } from '../../services/mockTotalRevenueData'

interface RevenueSummaryDashboardProps {
  data: RevenueSummary
  isLoading: boolean
}

const RevenueSummaryDashboard = ({ data, isLoading }: RevenueSummaryDashboardProps) => {
  const { t } = useTranslation()

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: data?.currency || 'IRR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatPercentage = (value: number) => {
    return `${value >= 0 ? '+' : ''}${value.toFixed(1)}%`
  }

  const getGaugeColor = (percentage: number) => {
    if (percentage >= 100) return 'text-green-600 dark:text-green-400'
    if (percentage >= 80) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-red-600 dark:text-red-400'
  }

  if (!data) {
    return (
      <div className="bg-bg-secondary p-6 rounded-lg border border-border-primary">
        <p className="text-text-secondary text-center">{t('common.noData')}</p>
      </div>
    )
  }

  const metrics = [
    {
      title: t('revenue.summary.totalRevenue'),
      value: formatCurrency(data.totalRevenue),
      comparison: formatPercentage(data.growth),
      comparisonLabel: t('revenue.summary.vsPrevious'),
      icon: DollarSign,
      trend: data.growth >= 0 ? 'up' : 'down'
    },
    {
      title: t('revenue.summary.budget'),
      value: formatCurrency(data.budgetRevenue),
      comparison: formatPercentage(data.achievement - 100),
      comparisonLabel: t('revenue.summary.achievement'),
      icon: Target,
      trend: data.achievement >= 100 ? 'up' : 'down'
    }
  ]

  const gauges = [
    {
      title: t('revenue.summary.achievement'),
      percentage: data.achievement,
      label: t('revenue.summary.ofTarget')
    },
    {
      title: t('revenue.summary.forecast'),
      percentage: (data.totalRevenue / data.forecastRevenue) * 100,
      label: t('revenue.summary.ofForecast')
    }
  ]

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-bg-secondary p-6 rounded-lg animate-pulse">
              <div className="h-4 bg-bg-tertiary rounded w-1/2 mb-4"></div>
              <div className="h-8 bg-bg-tertiary rounded mb-2"></div>
              <div className="h-4 bg-bg-tertiary rounded w-3/4"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-text-primary">
        {t('revenue.summary.title')}
      </h2>

      {/* Main Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {metrics.map((metric, index) => (
          <div
            key={index}
            className="bg-bg-secondary p-6 rounded-lg border border-border-primary"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <metric.icon className="w-5 h-5 text-text-secondary" />
                  <h3 className="text-sm font-medium text-text-secondary">
                    {metric.title}
                  </h3>
                </div>
                <p className="text-2xl font-bold text-text-primary mb-1">
                  {metric.value}
                </p>
                <div className="flex items-center gap-2">
                  {metric.trend === 'up' ? (
                    <TrendingUp className="w-4 h-4 text-green-600 dark:text-green-400" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-600 dark:text-red-400" />
                  )}
                  <span
                    className={`text-sm font-medium ${
                      metric.trend === 'up'
                        ? 'text-green-600 dark:text-green-400'
                        : 'text-red-600 dark:text-red-400'
                    }`}
                  >
                    {metric.comparison}
                  </span>
                  <span className="text-sm text-text-secondary">
                    {metric.comparisonLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Achievement Gauges */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {gauges.map((gauge, index) => (
          <div
            key={index}
            className="bg-bg-secondary p-6 rounded-lg border border-border-primary"
          >
            <h3 className="text-sm font-medium text-text-secondary mb-4">
              {gauge.title}
            </h3>
            <div className="relative">
              <div className="flex items-baseline gap-2 mb-4">
                <span
                  className={`text-3xl font-bold ${getGaugeColor(gauge.percentage)}`}
                >
                  {gauge.percentage.toFixed(1)}%
                </span>
                <span className="text-sm text-text-secondary">{gauge.label}</span>
              </div>
              
              {/* Progress Bar */}
              <div className="relative h-8 bg-bg-tertiary rounded-full overflow-hidden">
                <div
                  className={`absolute inset-y-0 left-0 ${
                    gauge.percentage >= 100
                      ? 'bg-green-500 dark:bg-green-600'
                      : gauge.percentage >= 80
                      ? 'bg-yellow-500 dark:bg-yellow-600'
                      : 'bg-red-500 dark:bg-red-600'
                  } transition-all duration-500`}
                  style={{ width: `${Math.min(gauge.percentage, 100)}%` }}
                />
                
                {/* Gauge Markers */}
                <div className="absolute inset-0 flex items-center">
                  <div className="relative w-full">
                    <div className="absolute left-1/4 h-6 w-px bg-border-primary" />
                    <div className="absolute left-1/2 h-6 w-px bg-border-primary" />
                    <div className="absolute left-3/4 h-6 w-px bg-border-primary" />
                  </div>
                </div>
              </div>
              
              {/* Scale Labels */}
              <div className="flex justify-between mt-2 text-xs text-text-secondary">
                <span>0%</span>
                <span>25%</span>
                <span>50%</span>
                <span>75%</span>
                <span>100%</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Comparison Details */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-bg-secondary p-4 rounded-lg border border-border-primary">
          <h4 className="text-sm font-medium text-text-secondary mb-2">
            {t('revenue.summary.previousPeriod')}
          </h4>
          <p className="text-lg font-semibold text-text-primary">
            {formatCurrency(data.previousRevenue)}
          </p>
        </div>
        <div className="bg-bg-secondary p-4 rounded-lg border border-border-primary">
          <h4 className="text-sm font-medium text-text-secondary mb-2">
            {t('revenue.summary.budget')}
          </h4>
          <p className="text-lg font-semibold text-text-primary">
            {formatCurrency(data.budgetRevenue)}
          </p>
        </div>
        <div className="bg-bg-secondary p-4 rounded-lg border border-border-primary">
          <h4 className="text-sm font-medium text-text-secondary mb-2">
            {t('revenue.summary.forecast')}
          </h4>
          <p className="text-lg font-semibold text-text-primary">
            {formatCurrency(data.forecastRevenue)}
          </p>
        </div>
      </div>
    </div>
  )
}

export default RevenueSummaryDashboard
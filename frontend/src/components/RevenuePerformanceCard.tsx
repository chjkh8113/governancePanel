import { TrendingUp, TrendingDown, Target, Calendar, DollarSign } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { RevenueMetrics } from '../services/mockRevenueData'

interface RevenuePerformanceCardProps {
  metrics: RevenueMetrics;
  isLoading: boolean;
}

const RevenuePerformanceCard = ({ metrics, isLoading }: RevenuePerformanceCardProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'

  const formatCurrency = (value: number) => {
    if (isRTL) {
      return new Intl.NumberFormat('fa-IR', {
        style: 'decimal',
        maximumFractionDigits: 0
      }).format(value) + ' ریال'
    }
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'IRR',
      maximumFractionDigits: 0
    }).format(value)
  }

  const formatPercentage = (value: number) => {
    const formatted = new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'percent',
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }).format(value / 100)
    return formatted
  }

  if (isLoading) {
    return (
      <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-bg-secondary rounded w-1/4 mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[...Array(5)].map((_, i) => (
              <div key={i}>
                <div className="h-4 bg-bg-secondary rounded w-3/4 mb-2"></div>
                <div className="h-8 bg-bg-secondary rounded w-full mb-2"></div>
                <div className="h-3 bg-bg-secondary rounded w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const performanceData = [
    {
      label: t('revenue.performance.mtdRevenue'),
      value: formatCurrency(metrics.mtdRevenue),
      change: metrics.changeFromLastMonth,
      icon: DollarSign,
      color: 'blue'
    },
    {
      label: t('revenue.performance.targetAchieved'),
      value: formatPercentage(metrics.targetAchievement),
      subtitle: `${formatCurrency(metrics.monthlyTarget)} ${t('revenue.performance.monthlyTarget')}`,
      icon: Target,
      color: metrics.targetAchievement >= 100 ? 'green' : metrics.targetAchievement >= 80 ? 'yellow' : 'red'
    },
    {
      label: t('revenue.performance.dailyRunRate'),
      value: formatCurrency(metrics.dailyRunRate),
      subtitle: t('revenue.performance.changeFromLastMonth'),
      change: 12.5, // Mock daily run rate change
      icon: Calendar,
      color: 'indigo'
    },
    {
      label: t('revenue.performance.projectedMonthEnd'),
      value: formatCurrency(metrics.projectedMonthEnd),
      subtitle: metrics.projectedMonthEnd >= metrics.monthlyTarget 
        ? '✓ ' + t('revenue.performance.onTrack')
        : '⚠ ' + t('revenue.performance.belowTarget'),
      icon: TrendingUp,
      color: metrics.projectedMonthEnd >= metrics.monthlyTarget ? 'green' : 'orange'
    },
    {
      label: t('revenue.performance.changeFromLastMonth'),
      value: `${metrics.changeFromLastMonth > 0 ? '+' : ''}${formatPercentage(metrics.changeFromLastMonth)}`,
      icon: metrics.changeFromLastMonth > 0 ? TrendingUp : TrendingDown,
      color: metrics.changeFromLastMonth > 0 ? 'green' : 'red'
    }
  ]

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
      <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
        <DollarSign className="text-interactive-primary" size={20} />
        {t('revenue.performance.title')}
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {performanceData.map((item, index) => {
          const Icon = item.icon
          const colorClasses = {
            blue: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20',
            green: 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20',
            yellow: 'text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-900/20',
            red: 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20',
            indigo: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20',
            orange: 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20'
          }
          
          return (
            <div key={index} className="space-y-2">
              <div className="flex items-center gap-2">
                <div className={`p-2 rounded-lg ${colorClasses[item.color as keyof typeof colorClasses]}`}>
                  <Icon size={16} />
                </div>
                <span className="text-sm text-text-secondary">{item.label}</span>
              </div>
              
              <div className="space-y-1">
                <div className="text-2xl font-bold text-text-primary">{item.value}</div>
                
                {item.subtitle && (
                  <div className="text-xs text-text-tertiary">{item.subtitle}</div>
                )}
                
                {item.change !== undefined && (
                  <div className={`flex items-center gap-1 text-sm ${
                    item.change > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                  }`}>
                    {item.change > 0 ? (
                      <TrendingUp size={14} />
                    ) : (
                      <TrendingDown size={14} />
                    )}
                    <span>{Math.abs(item.change)}%</span>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
      
      {/* Progress Bar */}
      <div className="mt-6 space-y-2">
        <div className="flex justify-between text-sm text-text-secondary">
          <span>{t('revenue.performance.monthProgress')}</span>
          <span>{formatPercentage(metrics.targetAchievement)}</span>
        </div>
        <div className="w-full bg-bg-secondary rounded-full h-3 overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              metrics.targetAchievement >= 100 ? 'bg-green-500 dark:bg-green-400' :
              metrics.targetAchievement >= 80 ? 'bg-yellow-500 dark:bg-yellow-400' :
              'bg-red-500 dark:bg-red-400'
            }`}
            style={{ width: `${Math.min(metrics.targetAchievement, 100)}%` }}
          />
        </div>
      </div>
    </div>
  )
}

export default RevenuePerformanceCard
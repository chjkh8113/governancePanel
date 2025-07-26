import { useTranslation } from 'react-i18next'
import { Server, TrendingUp, TrendingDown, Activity, AlertCircle } from 'lucide-react'
import { useEffect, useState } from 'react'

interface ActiveServicesSummaryProps {
  data: {
    total: number
    monthlyChange: number
    monthlyChangePercentage: number
    status: {
      running: number
      provisioning: number
      suspended: number
      total: number
    }
    capacityUtilization: number
  }
  isLoading: boolean
}

const ActiveServicesSummary = ({ data, isLoading }: ActiveServicesSummaryProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'
  const [displayCount, setDisplayCount] = useState(0)

  // Animate counter
  useEffect(() => {
    if (!isLoading && data.total > 0) {
      const duration = 1500 // 1.5 seconds
      const steps = 60
      const increment = data.total / steps
      let current = 0
      
      const timer = setInterval(() => {
        current += increment
        if (current >= data.total) {
          setDisplayCount(data.total)
          clearInterval(timer)
        } else {
          setDisplayCount(Math.floor(current))
        }
      }, duration / steps)
      
      return () => clearInterval(timer)
    }
  }, [data.total, isLoading])

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US').format(num)
  }

  const getCapacityColor = (percentage: number) => {
    if (percentage >= 90) return 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20'
    if (percentage >= 80) return 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20'
    if (percentage >= 70) return 'text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-900/20'
    return 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20'
  }

  const getCapacityBgColor = (percentage: number) => {
    if (percentage >= 90) return 'bg-red-500 dark:bg-red-400'
    if (percentage >= 80) return 'bg-orange-500 dark:bg-orange-400'
    if (percentage >= 70) return 'bg-yellow-500 dark:bg-yellow-400'
    return 'bg-green-500 dark:bg-green-400'
  }

  if (isLoading) {
    return (
      <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-bg-tertiary rounded w-1/3 mb-4"></div>
          <div className="h-12 bg-bg-tertiary rounded w-1/2 mb-4"></div>
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-4 bg-bg-tertiary rounded w-full"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-text-primary flex items-center gap-2">
            <Server className="text-blue-600 dark:text-blue-400" size={20} />
            {t('services.summary.title')}
          </h2>
          <p className="text-sm text-text-tertiary mt-1">{t('services.summary.subtitle')}</p>
        </div>
        
        {/* Capacity Alert */}
        {data.capacityUtilization > 80 && (
          <div className={`px-3 py-1 rounded-full flex items-center gap-1 ${getCapacityColor(data.capacityUtilization)}`}>
            <AlertCircle size={16} />
            <span className="text-sm font-medium">
              {formatNumber(data.capacityUtilization)}% {t('services.summary.capacity')}
            </span>
          </div>
        )}
      </div>

      {/* Main Counter */}
      <div className="mb-6">
        <div className="text-4xl font-bold text-text-primary mb-2">
          {formatNumber(displayCount)}
        </div>
        <div className="flex items-center gap-2 text-sm">
          {data.monthlyChange > 0 ? (
            <TrendingUp className="text-green-600 dark:text-green-400" size={16} />
          ) : (
            <TrendingDown className="text-red-600 dark:text-red-400" size={16} />
          )}
          <span className={`font-medium ${data.monthlyChange > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
            {data.monthlyChange > 0 ? '+' : ''}{formatNumber(data.monthlyChange)} {t('services.summary.services')}
          </span>
          <span className="text-text-tertiary">
            ({data.monthlyChangePercentage > 0 ? '+' : ''}{data.monthlyChangePercentage.toFixed(1)}%)
          </span>
        </div>
      </div>

      {/* Status Indicators */}
      <div className="space-y-3 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 dark:bg-green-400 rounded-full"></div>
            <span className="text-sm text-text-secondary">{t('services.summary.running')}</span>
          </div>
          <span className="text-sm font-medium text-text-primary">{formatNumber(data.status.running)}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-yellow-500 dark:bg-yellow-400 rounded-full"></div>
            <span className="text-sm text-text-secondary">{t('services.summary.provisioning')}</span>
          </div>
          <span className="text-sm font-medium text-text-primary">{formatNumber(data.status.provisioning)}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-orange-500 dark:bg-orange-400 rounded-full"></div>
            <span className="text-sm text-text-secondary">{t('services.summary.suspended')}</span>
          </div>
          <span className="text-sm font-medium text-text-primary">{formatNumber(data.status.suspended)}</span>
        </div>
      </div>

      {/* Capacity Utilization */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-text-secondary">
            {t('services.summary.capacityUtilization')}
          </span>
          <span className="text-sm font-semibold text-text-primary">
            {formatNumber(data.capacityUtilization)}%
          </span>
        </div>
        <div className="w-full bg-bg-tertiary rounded-full h-3 overflow-hidden">
          <div
            className={`h-full transition-all duration-1000 ${getCapacityBgColor(data.capacityUtilization)}`}
            style={{ width: `${data.capacityUtilization}%` }}
          />
        </div>
        {data.capacityUtilization > 90 && (
          <p className="text-xs text-red-600 dark:text-red-400 mt-1 flex items-center gap-1">
            <AlertCircle size={12} />
            {t('services.summary.capacityWarning')}
          </p>
        )}
      </div>

      {/* Real-time indicator */}
      <div className="mt-4 flex items-center justify-center">
        <div className="flex items-center gap-2 text-xs text-text-tertiary">
          <Activity className="animate-pulse" size={12} />
          {t('services.summary.realTime')}
        </div>
      </div>
    </div>
  )
}

export default ActiveServicesSummary
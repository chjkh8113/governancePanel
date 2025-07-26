import { useTranslation } from 'react-i18next'
import { ArrowUpRight, ArrowDownRight, TrendingUp, TrendingDown, Activity, Users, AlertTriangle } from 'lucide-react'
import { ServiceLifecycle, ServiceAgeDistribution } from '../services/mockServicesData'

interface ServiceLifecycleAnalyticsProps {
  lifecycle: ServiceLifecycle
  ageDistribution: ServiceAgeDistribution
  isLoading: boolean
}

const ServiceLifecycleAnalytics = ({ lifecycle, ageDistribution, isLoading }: ServiceLifecycleAnalyticsProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US').format(Math.abs(num))
  }

  const formatPercentage = (num: number, total: number) => {
    const percentage = (num / total) * 100
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'percent',
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }).format(percentage / 100)
  }

  const totalServices = ageDistribution.new + ageDistribution.shortTerm + 
                       ageDistribution.mediumTerm + ageDistribution.longTerm

  const getChurnRisk = (ageCategory: string) => {
    switch (ageCategory) {
      case 'new': return { level: 'high', color: 'text-red-600 dark:text-red-400', bgColor: 'bg-red-50 dark:bg-red-900/20' }
      case 'shortTerm': return { level: 'medium', color: 'text-orange-600 dark:text-orange-400', bgColor: 'bg-orange-50 dark:bg-orange-900/20' }
      case 'mediumTerm': return { level: 'low', color: 'text-yellow-600 dark:text-yellow-400', bgColor: 'bg-yellow-50 dark:bg-yellow-900/20' }
      case 'longTerm': return { level: 'very-low', color: 'text-green-600 dark:text-green-400', bgColor: 'bg-green-50 dark:bg-green-900/20' }
      default: return { level: 'unknown', color: 'text-gray-600 dark:text-gray-400', bgColor: 'bg-gray-50 dark:bg-gray-800' }
    }
  }

  if (isLoading) {
    return (
      <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-bg-secondary rounded w-1/2 mb-4"></div>
          <div className="space-y-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-20 bg-bg-secondary rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
      <h2 className="text-lg font-semibold mb-6 flex items-center gap-2 text-text-primary">
        <Activity className="text-blue-600 dark:text-blue-400" size={20} />
        {t('services.lifecycle.title')}
      </h2>

      {/* Monthly Service Movements */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-text-secondary mb-3">
          {t('services.lifecycle.monthlyMovements')}
        </h3>
        
        <div className="space-y-3">
          {/* New Provisions */}
          <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <div className="flex items-center gap-2">
              <ArrowUpRight className="text-green-600 dark:text-green-400" size={16} />
              <span className="text-sm font-medium text-text-secondary">
                {t('services.lifecycle.newProvisions')}
              </span>
            </div>
            <span className="text-sm font-semibold text-green-600 dark:text-green-400">
              +{formatNumber(lifecycle.newProvisions)}
            </span>
          </div>

          {/* Upgrades */}
          <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <div className="flex items-center gap-2">
              <TrendingUp className="text-blue-600 dark:text-blue-400" size={16} />
              <span className="text-sm font-medium text-text-secondary">
                {t('services.lifecycle.upgrades')}
              </span>
            </div>
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
              +{formatNumber(lifecycle.upgrades)}
            </span>
          </div>

          {/* Downgrades */}
          <div className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
            <div className="flex items-center gap-2">
              <TrendingDown className="text-orange-600 dark:text-orange-400" size={16} />
              <span className="text-sm font-medium text-text-secondary">
                {t('services.lifecycle.downgrades')}
              </span>
            </div>
            <span className="text-sm font-semibold text-orange-600 dark:text-orange-400">
              -{formatNumber(lifecycle.downgrades)}
            </span>
          </div>

          {/* Cancellations */}
          <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
            <div className="flex items-center gap-2">
              <ArrowDownRight className="text-red-600 dark:text-red-400" size={16} />
              <span className="text-sm font-medium text-text-secondary">
                {t('services.lifecycle.cancellations')}
              </span>
            </div>
            <span className="text-sm font-semibold text-red-600 dark:text-red-400">
              -{formatNumber(lifecycle.cancellations)}
            </span>
          </div>
        </div>

        {/* Net Change */}
        <div className={`mt-3 p-3 rounded-lg flex items-center justify-between ${
          lifecycle.netChange > 0 ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'
        }`}>
          <span className="text-sm font-semibold text-text-secondary">
            {t('services.lifecycle.netChange')}
          </span>
          <span className={`text-lg font-bold ${
            lifecycle.netChange > 0 ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'
          }`}>
            {lifecycle.netChange > 0 ? '+' : ''}{formatNumber(lifecycle.netChange)}
          </span>
        </div>
      </div>

      {/* Service Age Distribution */}
      <div>
        <h3 className="text-sm font-medium text-text-secondary mb-3 flex items-center gap-2">
          <Users size={16} />
          {t('services.lifecycle.ageDistribution')}
        </h3>

        <div className="space-y-3">
          {/* New (0-30 days) */}
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-text-secondary">{t('services.lifecycle.age.new')}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{formatNumber(ageDistribution.new)}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${getChurnRisk('new').bgColor} ${getChurnRisk('new').color}`}>
                    <AlertTriangle size={10} className="inline mr-1" />
                    {t(`services.lifecycle.risk.${getChurnRisk('new').level}`)}
                  </span>
                </div>
              </div>
              <div className="w-full bg-bg-secondary rounded-full h-2">
                <div 
                  className="bg-red-500 dark:bg-red-400 h-2 rounded-full transition-all duration-500"
                  style={{ width: formatPercentage(ageDistribution.new, totalServices) }}
                />
              </div>
            </div>
          </div>

          {/* Short Term (1-6 months) */}
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-text-secondary">{t('services.lifecycle.age.shortTerm')}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{formatNumber(ageDistribution.shortTerm)}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${getChurnRisk('shortTerm').bgColor} ${getChurnRisk('shortTerm').color}`}>
                    {t(`services.lifecycle.risk.${getChurnRisk('shortTerm').level}`)}
                  </span>
                </div>
              </div>
              <div className="w-full bg-bg-secondary rounded-full h-2">
                <div 
                  className="bg-orange-500 dark:bg-orange-400 h-2 rounded-full transition-all duration-500"
                  style={{ width: formatPercentage(ageDistribution.shortTerm, totalServices) }}
                />
              </div>
            </div>
          </div>

          {/* Medium Term (6-12 months) */}
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-text-secondary">{t('services.lifecycle.age.mediumTerm')}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{formatNumber(ageDistribution.mediumTerm)}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${getChurnRisk('mediumTerm').bgColor} ${getChurnRisk('mediumTerm').color}`}>
                    {t(`services.lifecycle.risk.${getChurnRisk('mediumTerm').level}`)}
                  </span>
                </div>
              </div>
              <div className="w-full bg-bg-secondary rounded-full h-2">
                <div 
                  className="bg-yellow-500 dark:bg-yellow-400 h-2 rounded-full transition-all duration-500"
                  style={{ width: formatPercentage(ageDistribution.mediumTerm, totalServices) }}
                />
              </div>
            </div>
          </div>

          {/* Long Term (1+ years) */}
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-text-secondary">{t('services.lifecycle.age.longTerm')}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{formatNumber(ageDistribution.longTerm)}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${getChurnRisk('longTerm').bgColor} ${getChurnRisk('longTerm').color}`}>
                    {t(`services.lifecycle.risk.${getChurnRisk('longTerm').level}`)}
                  </span>
                </div>
              </div>
              <div className="w-full bg-bg-secondary rounded-full h-2">
                <div 
                  className="bg-green-500 dark:bg-green-400 h-2 rounded-full transition-all duration-500"
                  style={{ width: formatPercentage(ageDistribution.longTerm, totalServices) }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ServiceLifecycleAnalytics
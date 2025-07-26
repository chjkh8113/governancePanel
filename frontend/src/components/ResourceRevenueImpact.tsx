import { useTranslation } from 'react-i18next'
import { DollarSign, Server, TrendingUp, Database, Cpu, HardDrive, Activity } from 'lucide-react'
import { ResourceMetrics, FinancialMetrics } from '../services/mockServicesData'

interface ResourceRevenueImpactProps {
  resources: ResourceMetrics
  financial: FinancialMetrics
  isLoading: boolean
}

const ResourceRevenueImpact = ({ resources, financial, isLoading }: ResourceRevenueImpactProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US').format(num)
  }

  const formatPercentage = (num: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'percent',
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }).format(num / 100)
  }

  const getUtilizationColor = (utilization: number) => {
    if (utilization >= 90) return 'text-red-600 bg-red-50'
    if (utilization >= 75) return 'text-orange-600 bg-orange-50'
    if (utilization >= 50) return 'text-yellow-600 bg-yellow-50'
    return 'text-green-600 bg-green-50'
  }

  const getUtilizationBarColor = (utilization: number) => {
    if (utilization >= 90) return 'bg-red-500'
    if (utilization >= 75) return 'bg-orange-500'
    if (utilization >= 50) return 'bg-yellow-500'
    return 'bg-green-500'
  }

  if (isLoading) {
    return (
      <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-6"></div>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-24 bg-gray-200 rounded"></div>
              ))}
            </div>
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-32 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
      <h2 className="text-lg font-semibold mb-6 flex items-center gap-2 text-text-primary">
        <Database className="text-blue-600" size={20} />
        {t('services.impact.title')}
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Resource Utilization */}
        <div>
          <h3 className="text-md font-medium text-text-secondary mb-4 flex items-center gap-2">
            <Server size={16} />
            {t('services.impact.resourceUtilization')}
          </h3>

          <div className="space-y-4">
            {/* CPU Utilization */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Cpu className="text-blue-600" size={16} />
                  <span className="text-sm font-medium">{t('services.impact.cpu')}</span>
                </div>
                <span className={`text-sm font-semibold px-2 py-1 rounded ${getUtilizationColor(resources.cpu.utilization)}`}>
                  {formatPercentage(resources.cpu.utilization)}
                </span>
              </div>
              <div className="w-full bg-bg-secondary rounded-full h-2 mb-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-500 ${getUtilizationBarColor(resources.cpu.utilization)}`}
                  style={{ width: `${resources.cpu.utilization}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-text-secondary">
                <span>{formatNumber(resources.cpu.used)} {t('services.impact.cores')}</span>
                <span>{formatNumber(resources.cpu.total)} {t('services.impact.total')}</span>
              </div>
            </div>

            {/* Memory Utilization */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Activity className="text-green-600 dark:text-green-400" size={16} />
                  <span className="text-sm font-medium text-text-primary">{t('services.impact.memory')}</span>
                </div>
                <span className={`text-sm font-semibold px-2 py-1 rounded ${getUtilizationColor(resources.memory.utilization)}`}>
                  {formatPercentage(resources.memory.utilization)}
                </span>
              </div>
              <div className="w-full bg-bg-secondary rounded-full h-2 mb-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-500 ${getUtilizationBarColor(resources.memory.utilization)}`}
                  style={{ width: `${resources.memory.utilization}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-text-secondary">
                <span>{formatNumber(resources.memory.used)} GB</span>
                <span>{formatNumber(resources.memory.total)} GB</span>
              </div>
            </div>

            {/* Storage Utilization */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <HardDrive className="text-purple-600 dark:text-purple-400" size={16} />
                  <span className="text-sm font-medium text-text-primary">{t('services.impact.storage')}</span>
                </div>
                <span className={`text-sm font-semibold px-2 py-1 rounded ${getUtilizationColor(resources.storage.utilization)}`}>
                  {formatPercentage(resources.storage.utilization)}
                </span>
              </div>
              <div className="w-full bg-bg-secondary rounded-full h-2 mb-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-500 ${getUtilizationBarColor(resources.storage.utilization)}`}
                  style={{ width: `${resources.storage.utilization}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-text-secondary">
                <span>{formatNumber(resources.storage.used)} TB</span>
                <span>{formatNumber(resources.storage.total)} TB</span>
              </div>
            </div>

            {/* Bandwidth Utilization */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Activity className="text-orange-600" size={16} />
                  <span className="text-sm font-medium">{t('services.impact.bandwidth')}</span>
                </div>
                <span className={`text-sm font-semibold px-2 py-1 rounded ${getUtilizationColor(resources.bandwidth.utilization)}`}>
                  {formatPercentage(resources.bandwidth.utilization)}
                </span>
              </div>
              <div className="w-full bg-bg-secondary rounded-full h-2 mb-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-500 ${getUtilizationBarColor(resources.bandwidth.utilization)}`}
                  style={{ width: `${resources.bandwidth.utilization}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-text-secondary">
                <span>{formatNumber(resources.bandwidth.used)} Gbps</span>
                <span>{formatNumber(resources.bandwidth.total)} Gbps</span>
              </div>
            </div>
          </div>
        </div>

        {/* Financial Impact */}
        <div>
          <h3 className="text-md font-medium text-text-secondary mb-4 flex items-center gap-2">
            <DollarSign size={16} />
            {t('services.impact.financialImpact')}
          </h3>

          <div className="space-y-4">
            {/* Monthly Revenue */}
            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-text-secondary">
                  {t('services.impact.monthlyRevenue')}
                </span>
                <TrendingUp className="text-green-600 dark:text-green-400" size={16} />
              </div>
              <p className="text-2xl font-bold text-text-primary mb-1">
                {formatCurrency(financial.monthlyRevenue)}
              </p>
              <div className="flex items-center justify-between text-xs">
                <span className="text-text-secondary">{t('services.impact.perService')}</span>
                <span className="text-green-600 dark:text-green-400 font-medium">
                  {formatCurrency(financial.averageRevenuePerService)}
                </span>
              </div>
            </div>

            {/* Revenue by Type */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
              <p className="text-sm font-medium text-text-secondary mb-3">
                {t('services.impact.revenueByType')}
              </p>
              <div className="space-y-2">
                {Object.entries(financial.revenueByType).map(([type, amount]) => (
                  <div key={type} className="flex items-center justify-between">
                    <span className="text-xs text-text-secondary">
                      {t(`services.distribution.types.${type}`)}
                    </span>
                    <span className="text-sm font-medium text-text-primary">
                      {formatCurrency(amount)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Growth Metrics */}
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
              <p className="text-sm font-medium text-text-secondary mb-3">
                {t('services.impact.growthMetrics')}
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-text-secondary">{t('services.impact.monthlyGrowth')}</p>
                  <p className={`text-lg font-bold ${financial.monthlyGrowth > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    {financial.monthlyGrowth > 0 ? '+' : ''}{formatPercentage(financial.monthlyGrowth)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-text-secondary">{t('services.impact.churnImpact')}</p>
                  <p className="text-lg font-bold text-red-600 dark:text-red-400">
                    -{formatCurrency(financial.churnImpact)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Resource Warnings */}
      {(resources.cpu.utilization > 80 || resources.memory.utilization > 80 || 
        resources.storage.utilization > 80 || resources.bandwidth.utilization > 80) && (
        <div className="mt-6 p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
          <p className="text-sm text-orange-700 dark:text-orange-300 flex items-center gap-2">
            <Activity className="text-orange-600" size={16} />
            {t('services.impact.capacityWarning')}
          </p>
        </div>
      )}
    </div>
  )
}

export default ResourceRevenueImpact
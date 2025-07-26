import { useTranslation } from 'react-i18next'
import { 
  DollarSign, 
  TrendingUp, 
  Users, 
  AlertTriangle, 
  Target,
  Percent,
  ShieldCheck,
  Zap
} from 'lucide-react'
import { QualityMetrics } from '../../services/mockSalesData'

interface RevenueQualityMetricsProps {
  metrics: QualityMetrics
  isLoading: boolean
}

const RevenueQualityMetrics = ({ metrics, isLoading }: RevenueQualityMetricsProps) => {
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

  const formatPercentage = (percentage: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }).format(percentage) + '%'
  }

  const formatMultiplier = (value: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }).format(value) + 'x'
  }

  if (isLoading) {
    return (
      <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-bg-tertiary rounded w-1/2 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="h-32 bg-bg-tertiary rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const metricsConfig = [
    {
      label: t('sales.quality.revenuePerService'),
      value: formatCurrency(metrics.revenuePerService),
      icon: DollarSign,
      color: 'blue',
      bgColor: 'bg-interactive-primary/5',
      textColor: 'text-interactive-primary',
      borderColor: 'border-interactive-primary/20',
      description: t('sales.quality.revenuePerServiceDesc')
    },
    {
      label: t('sales.quality.grossMargin'),
      value: formatPercentage(metrics.grossMargin),
      icon: Percent,
      color: 'green',
      bgColor: 'bg-status-success/5',
      textColor: 'text-status-success',
      borderColor: 'border-status-success/20',
      description: t('sales.quality.grossMarginDesc'),
      isGood: metrics.grossMargin > 40
    },
    {
      label: t('sales.quality.customerAcquisitionCost'),
      value: formatCurrency(metrics.customerAcquisitionCost),
      icon: Users,
      color: 'purple',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600',
      borderColor: 'border-purple-200',
      description: t('sales.quality.cacDesc')
    },
    {
      label: t('sales.quality.lifetimeValue'),
      value: formatCurrency(metrics.lifetimeValue),
      icon: TrendingUp,
      color: 'emerald',
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-600',
      borderColor: 'border-emerald-200',
      description: t('sales.quality.ltvDesc'),
      ratio: `LTV:CAC = ${(metrics.lifetimeValue / metrics.customerAcquisitionCost).toFixed(1)}:1`
    },
    {
      label: t('sales.quality.priceElasticity'),
      value: metrics.priceElasticity.toFixed(1),
      icon: Zap,
      color: 'amber',
      bgColor: 'bg-amber-50',
      textColor: 'text-amber-600',
      borderColor: 'border-amber-200',
      description: t('sales.quality.priceElasticityDesc'),
      isNeutral: Math.abs(metrics.priceElasticity) < 1
    },
    {
      label: t('sales.quality.discountImpact'),
      value: formatCurrency(Math.abs(metrics.discountImpact)),
      icon: AlertTriangle,
      color: 'red',
      bgColor: 'bg-red-50',
      textColor: 'text-red-600',
      borderColor: 'border-red-200',
      description: t('sales.quality.discountImpactDesc'),
      isNegative: true
    },
    {
      label: t('sales.quality.upsellOpportunities'),
      value: formatCurrency(metrics.upsellOpportunities),
      icon: Target,
      color: 'indigo',
      bgColor: 'bg-indigo-50',
      textColor: 'text-indigo-600',
      borderColor: 'border-indigo-200',
      description: t('sales.quality.upsellDesc')
    },
    {
      label: t('sales.quality.revenueAtRisk'),
      value: formatCurrency(metrics.revenueAtRisk),
      icon: ShieldCheck,
      color: 'orange',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-600',
      borderColor: 'border-orange-200',
      description: t('sales.quality.revenueAtRiskDesc'),
      isWarning: metrics.revenueAtRisk > 100000
    },
    {
      label: t('sales.quality.retentionROI'),
      value: formatMultiplier(metrics.retentionROI),
      icon: TrendingUp,
      color: 'teal',
      bgColor: 'bg-teal-50',
      textColor: 'text-teal-600',
      borderColor: 'border-teal-200',
      description: t('sales.quality.retentionROIDesc'),
      isExcellent: metrics.retentionROI > 3
    }
  ]

  // Calculate overall health score
  const healthScore = Math.round(
    ((metrics.grossMargin / 50) * 20) +
    ((metrics.lifetimeValue / metrics.customerAcquisitionCost / 5) * 30) +
    ((1 - metrics.predictedChurn / 10) * 20) +
    ((metrics.retentionROI / 5) * 30)
  )

  const getHealthColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getHealthLabel = (score: number) => {
    if (score >= 80) return t('sales.quality.excellent')
    if (score >= 60) return t('sales.quality.good')
    if (score >= 40) return t('sales.quality.needsImprovement')
    return t('sales.quality.critical')
  }

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-text-primary flex items-center gap-2">
          <ShieldCheck className="text-interactive-primary" size={20} />
          {t('sales.quality.title')}
        </h2>
        
        {/* Overall Health Score */}
        <div className="flex items-center gap-3">
          <span className="text-sm text-text-secondary">{t('sales.quality.healthScore')}:</span>
          <div className="flex items-center gap-2">
            <div className="relative w-16 h-16">
              <svg className="w-16 h-16 transform -rotate-90">
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  stroke="#e5e7eb"
                  strokeWidth="8"
                  fill="none"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  stroke={healthScore >= 80 ? '#10b981' : healthScore >= 60 ? '#f59e0b' : '#ef4444'}
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${(healthScore / 100) * 176} 176`}
                  strokeLinecap="round"
                />
              </svg>
              <span className={`absolute inset-0 flex items-center justify-center text-lg font-bold ${getHealthColor(healthScore)}`}>
                {healthScore}
              </span>
            </div>
            <span className={`text-sm font-medium ${getHealthColor(healthScore)}`}>
              {getHealthLabel(healthScore)}
            </span>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {metricsConfig.map((metric, index) => {
          const Icon = metric.icon
          return (
            <div
              key={index}
              className={`p-4 rounded-lg border ${metric.borderColor} ${metric.bgColor} transition-all hover:shadow-md`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Icon className={metric.textColor} size={20} />
                  <h3 className="text-sm font-medium text-text-primary">
                    {metric.label}
                  </h3>
                </div>
                {metric.isGood && (
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                    {t('sales.quality.good')}
                  </span>
                )}
                {metric.isWarning && (
                  <span className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded-full">
                    {t('sales.quality.warning')}
                  </span>
                )}
                {metric.isNegative && (
                  <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full">
                    {t('sales.quality.loss')}
                  </span>
                )}
                {metric.isExcellent && (
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                    {t('sales.quality.excellent')}
                  </span>
                )}
              </div>
              
              <p className={`text-2xl font-bold ${metric.textColor} mb-2`}>
                {metric.value}
              </p>
              
              {metric.ratio && (
                <p className="text-xs text-text-secondary mb-2">{metric.ratio}</p>
              )}
              
              <p className="text-xs text-text-secondary">
                {metric.description}
              </p>
            </div>
          )
        })}
      </div>

      {/* Key Insights */}
      <div className="border-t border-border-primary pt-6">
        <h3 className="text-sm font-medium text-text-primary mb-4">
          {t('sales.quality.keyInsights')}
        </h3>
        
        <div className="space-y-3">
          {/* LTV:CAC Ratio Analysis */}
          {metrics.lifetimeValue / metrics.customerAcquisitionCost > 3 && (
            <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
              <TrendingUp className="text-green-600 mt-0.5" size={16} />
              <div>
                <p className="text-sm font-medium text-green-900">
                  {t('sales.quality.strongUnitEconomics')}
                </p>
                <p className="text-xs text-green-700 mt-1">
                  {t('sales.quality.ltvCacRatio', { 
                    ratio: (metrics.lifetimeValue / metrics.customerAcquisitionCost).toFixed(1) 
                  })}
                </p>
              </div>
            </div>
          )}
          
          {/* Churn Risk Alert */}
          {metrics.predictedChurn > 5 && (
            <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg">
              <AlertTriangle className="text-amber-600 mt-0.5" size={16} />
              <div>
                <p className="text-sm font-medium text-amber-900">
                  {t('sales.quality.churnRisk')}
                </p>
                <p className="text-xs text-amber-700 mt-1">
                  {t('sales.quality.predictedChurn', { 
                    percentage: formatPercentage(metrics.predictedChurn),
                    revenue: formatCurrency(metrics.revenueAtRisk)
                  })}
                </p>
              </div>
            </div>
          )}
          
          {/* Discount Impact */}
          {Math.abs(metrics.discountImpact) > 50000 && (
            <div className="flex items-start gap-3 p-3 bg-red-50 rounded-lg">
              <AlertTriangle className="text-red-600 mt-0.5" size={16} />
              <div>
                <p className="text-sm font-medium text-red-900">
                  {t('sales.quality.highDiscountImpact')}
                </p>
                <p className="text-xs text-red-700 mt-1">
                  {t('sales.quality.discountLoss', { 
                    amount: formatCurrency(Math.abs(metrics.discountImpact))
                  })}
                </p>
              </div>
            </div>
          )}
          
          {/* Upsell Opportunity */}
          {metrics.upsellOpportunities > 200000 && (
            <div className="flex items-start gap-3 p-3 bg-interactive-primary/10 rounded-lg">
              <Target className="text-interactive-primary mt-0.5" size={16} />
              <div>
                <p className="text-sm font-medium text-interactive-primary">
                  {t('sales.quality.significantUpsell')}
                </p>
                <p className="text-xs text-interactive-primary mt-1">
                  {t('sales.quality.upsellPotential', { 
                    amount: formatCurrency(metrics.upsellOpportunities)
                  })}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default RevenueQualityMetrics
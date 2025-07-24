import { useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { 
  Heart,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Shield,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Activity,
  Info
} from 'lucide-react'
import { Customer, CustomerHealth } from '../../services/mockTopCustomersData'

interface CustomerHealthMonitoringProps {
  customers: Customer[]
  health: CustomerHealth[]
  isLoading: boolean
}

type ViewMode = 'overview' | 'detailed' | 'risks' | 'predictions'
type HealthFilter = 'all' | 'excellent' | 'good' | 'warning' | 'critical'

const CustomerHealthMonitoring = ({ 
  customers, 
  health,
  isLoading 
}: CustomerHealthMonitoringProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'
  const [viewMode, setViewMode] = useState<ViewMode>('overview')
  const [healthFilter, setHealthFilter] = useState<HealthFilter>('all')
  const [expandedCustomer, setExpandedCustomer] = useState<string | null>(null)

  const formatPercentage = (value: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value) + '%'
  }


  // Filter health data
  const filteredHealth = useMemo(() => {
    if (healthFilter === 'all') return health
    return health.filter(h => h.scoreCategory === healthFilter)
  }, [health, healthFilter])

  // Calculate health statistics
  const healthStats = useMemo(() => {
    const stats = {
      excellent: health.filter(h => h.scoreCategory === 'excellent').length,
      good: health.filter(h => h.scoreCategory === 'good').length,
      warning: health.filter(h => h.scoreCategory === 'warning').length,
      critical: health.filter(h => h.scoreCategory === 'critical').length,
      avgScore: health.reduce((sum, h) => sum + h.overallScore, 0) / health.length,
      atRisk: health.filter(h => (h.churnPredictionScore ?? 0) > 50).length,
      trending: {
        improving: Math.floor(health.length * 0.3),
        declining: Math.floor(health.length * 0.2),
        stable: Math.floor(health.length * 0.5)
      }
    }
    return stats
  }, [health])

  // Get health color
  const getHealthColor = (score: number) => {
    if (score >= 85) return 'text-green-600'
    if (score >= 70) return 'text-blue-600'
    if (score >= 50) return 'text-amber-600'
    return 'text-red-600'
  }

  const getHealthBgColor = (score: number) => {
    if (score >= 85) return 'bg-green-50 border-green-200'
    if (score >= 70) return 'bg-blue-50 border-blue-200'
    if (score >= 50) return 'bg-amber-50 border-amber-200'
    return 'bg-red-50 border-red-200'
  }

  const getCategoryIcon = (category: CustomerHealth['scoreCategory']) => {
    switch (category) {
      case 'excellent':
        return <CheckCircle className="text-green-600" size={20} />
      case 'good':
        return <Shield className="text-blue-600" size={20} />
      case 'warning':
        return <AlertTriangle className="text-amber-600" size={20} />
      case 'critical':
        return <AlertCircle className="text-red-600" size={20} />
    }
  }

  // Render health score gauge
  const renderHealthGauge = (score: number, size: 'small' | 'large' = 'small') => {
    const radius = size === 'large' ? 60 : 30
    const strokeWidth = size === 'large' ? 8 : 4
    const normalizedRadius = radius - strokeWidth * 2
    const circumference = normalizedRadius * 2 * Math.PI
    const strokeDashoffset = circumference - (score / 100) * circumference

    return (
      <svg
        width={radius * 2}
        height={radius * 2}
        className="transform -rotate-90"
      >
        <circle
          stroke="#e5e7eb"
          fill="transparent"
          strokeWidth={strokeWidth}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <circle
          stroke={score >= 85 ? '#10b981' : score >= 70 ? '#3b82f6' : score >= 50 ? '#f59e0b' : '#ef4444'}
          fill="transparent"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference + ' ' + circumference}
          style={{ strokeDashoffset }}
          strokeLinecap="round"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          className="transition-all duration-500"
        />
        <text
          x="50%"
          y="50%"
          dominantBaseline="middle"
          textAnchor="middle"
          className={`${size === 'large' ? 'text-2xl' : 'text-sm'} font-bold fill-gray-900`}
          transform={`rotate(90 ${radius} ${radius})`}
        >
          {score.toFixed(0)}
        </text>
      </svg>
    )
  }

  // Render overview cards
  const renderOverviewCards = () => {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-green-50 border border-green-200 rounded-lg p-4" role="article">
          <div className="flex items-center justify-between mb-2">
            <CheckCircle className="text-green-600" size={24} />
            <span className="text-2xl font-bold text-green-900">{healthStats.excellent}</span>
          </div>
          <p className="text-sm text-green-700">{t('topCustomers.health.excellent')}</p>
          <p className="text-xs text-green-600 mt-1">
            {formatPercentage((healthStats.excellent / health.length) * 100)} {t('topCustomers.health.ofTotal')}
          </p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4" role="article">
          <div className="flex items-center justify-between mb-2">
            <Shield className="text-blue-600" size={24} />
            <span className="text-2xl font-bold text-blue-900">{healthStats.good}</span>
          </div>
          <p className="text-sm text-blue-700">{t('topCustomers.health.good')}</p>
          <p className="text-xs text-blue-600 mt-1">
            {formatPercentage((healthStats.good / health.length) * 100)} {t('topCustomers.health.ofTotal')}
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4" role="article">
          <div className="flex items-center justify-between mb-2">
            <AlertTriangle className="text-amber-600" size={24} />
            <span className="text-2xl font-bold text-amber-900">{healthStats.warning}</span>
          </div>
          <p className="text-sm text-amber-700">{t('topCustomers.health.warning')}</p>
          <p className="text-xs text-amber-600 mt-1">
            {formatPercentage((healthStats.warning / health.length) * 100)} {t('topCustomers.health.ofTotal')}
          </p>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-lg p-4" role="article">
          <div className="flex items-center justify-between mb-2">
            <AlertCircle className="text-red-600" size={24} />
            <span className="text-2xl font-bold text-red-900">{healthStats.critical}</span>
          </div>
          <p className="text-sm text-red-700">{t('topCustomers.health.critical')}</p>
          <p className="text-xs text-red-600 mt-1">
            {formatPercentage((healthStats.critical / health.length) * 100)} {t('topCustomers.health.ofTotal')}
          </p>
        </div>
      </div>
    )
  }

  // Render detailed health view
  const renderDetailedView = () => {
    return (
      <div className="space-y-4">
        {filteredHealth.map((customerHealth) => {
          const customer = customers.find(c => c.id === customerHealth.customerId)
          const isExpanded = expandedCustomer === customerHealth.customerId
          
          return (
            <div key={customerHealth.customerId} className={`border rounded-lg p-4 ${getHealthBgColor(customerHealth.overallScore)}`}>
              <div 
                className="flex items-center justify-between cursor-pointer"
                onClick={() => setExpandedCustomer(isExpanded ? null : customerHealth.customerId)}
              >
                <div className="flex items-center gap-4">
                  {customer && (
                    <img
                      src={customer.logo}
                      alt={customer.name}
                      className="w-10 h-10 rounded-lg"
                    />
                  )}
                  <div>
                    <h4 className="font-medium text-gray-900">{customer?.name || 'Unknown'}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      {getCategoryIcon(customerHealth.scoreCategory)}
                      <span className="text-sm text-gray-600">
                        {t(`topCustomers.health.${customerHealth.scoreCategory}`)}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  {renderHealthGauge(customerHealth.overallScore)}
                  <div className="text-right">
                    <p className="text-sm text-gray-600">{t('topCustomers.health.churnRisk')}</p>
                    <p className={`text-lg font-semibold ${(customerHealth.churnPredictionScore ?? 0) > 50 ? 'text-red-600' : 'text-green-600'}`}>
                      {formatPercentage(customerHealth.churnPredictionScore ?? 0)}
                    </p>
                  </div>
                </div>
              </div>
              
              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Component Scores */}
                    <div>
                      <h5 className="text-sm font-medium text-gray-900 mb-3">{t('topCustomers.health.componentScores')}</h5>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">{t('topCustomers.health.paymentHistory')}</span>
                          <div className="flex items-center gap-2">
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-green-500 h-2 rounded-full transition-all duration-500"
                                style={{ width: `${customerHealth.components?.paymentHistory ?? 0}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium w-12 text-right">
                              {formatPercentage(customerHealth.components?.paymentHistory ?? 0)}
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">{t('topCustomers.health.serviceUtilization')}</span>
                          <div className="flex items-center gap-2">
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                                style={{ width: `${customerHealth.components?.serviceUtilization ?? 0}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium w-12 text-right">
                              {formatPercentage(customerHealth.components?.serviceUtilization ?? 0)}
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">{t('topCustomers.health.supportSatisfaction')}</span>
                          <div className="flex items-center gap-2">
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-purple-500 h-2 rounded-full transition-all duration-500"
                                style={{ width: `${customerHealth.components?.supportSatisfaction ?? 0}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium w-12 text-right">
                              {formatPercentage(customerHealth.components?.supportSatisfaction ?? 0)}
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">{t('topCustomers.health.portalEngagement')}</span>
                          <div className="flex items-center gap-2">
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-orange-500 h-2 rounded-full transition-all duration-500"
                                style={{ width: `${customerHealth.components?.portalEngagement ?? 0}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium w-12 text-right">
                              {formatPercentage(customerHealth.components?.portalEngagement ?? 0)}
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">{t('topCustomers.health.renewalProbability')}</span>
                          <div className="flex items-center gap-2">
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-indigo-500 h-2 rounded-full transition-all duration-500"
                                style={{ width: `${customerHealth.components?.contractRenewalProbability ?? 0}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium w-12 text-right">
                              {formatPercentage(customerHealth.components?.contractRenewalProbability ?? 0)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Risk Indicators & Alerts */}
                    <div>
                      <h5 className="text-sm font-medium text-gray-900 mb-3">{t('topCustomers.health.riskIndicators')}</h5>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          {customerHealth.riskIndicators?.hasLatePayments ? (
                            <XCircle className="text-red-600" size={16} />
                          ) : (
                            <CheckCircle className="text-green-600" size={16} />
                          )}
                          <span className="text-sm text-gray-700">{t('topCustomers.health.latePayments')}</span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {customerHealth.riskIndicators?.decreasedUsage ? (
                            <XCircle className="text-red-600" size={16} />
                          ) : (
                            <CheckCircle className="text-green-600" size={16} />
                          )}
                          <span className="text-sm text-gray-700">{t('topCustomers.health.decreasedUsage')}</span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {customerHealth.riskIndicators?.highSupportTickets ? (
                            <XCircle className="text-red-600" size={16} />
                          ) : (
                            <CheckCircle className="text-green-600" size={16} />
                          )}
                          <span className="text-sm text-gray-700">{t('topCustomers.health.highSupportTickets')}</span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {customerHealth.riskIndicators?.lowEngagement ? (
                            <XCircle className="text-red-600" size={16} />
                          ) : (
                            <CheckCircle className="text-green-600" size={16} />
                          )}
                          <span className="text-sm text-gray-700">{t('topCustomers.health.lowEngagement')}</span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {customerHealth.riskIndicators?.contractExpiringSoon ? (
                            <XCircle className="text-red-600" size={16} />
                          ) : (
                            <CheckCircle className="text-green-600" size={16} />
                          )}
                          <span className="text-sm text-gray-700">{t('topCustomers.health.contractExpiring')}</span>
                        </div>
                      </div>
                      
                      {customerHealth.alerts.length > 0 && (
                        <div className="mt-4">
                          <h5 className="text-sm font-medium text-gray-900 mb-2">{t('topCustomers.health.alerts')}</h5>
                          <div className="space-y-1">
                            {customerHealth.alerts.map((alert, index) => (
                              <div key={index} className="flex items-start gap-2 text-sm text-red-600">
                                <AlertCircle size={14} className="mt-0.5" />
                                <span>{alert}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    )
  }

  // Render risk view
  const renderRiskView = () => {
    const atRiskCustomers = health.filter(h => (h.churnPredictionScore ?? 0) > 50).sort((a, b) => (b.churnPredictionScore ?? 0) - (a.churnPredictionScore ?? 0))
    
    return (
      <div className="space-y-4">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <div className="flex items-center gap-3">
            <AlertTriangle className="text-red-600" size={24} />
            <div>
              <p className="font-medium text-red-900">
                {t('topCustomers.health.atRiskCustomers', { count: atRiskCustomers.length })}
              </p>
              <p className="text-sm text-red-700 mt-1">
                {t('topCustomers.health.immediateAttention')}
              </p>
            </div>
          </div>
        </div>
        
        {atRiskCustomers.map((customerHealth) => {
          const customer = customers.find(c => c.id === customerHealth.customerId)
          const riskFactors = Object.entries(customerHealth.riskIndicators ?? {}).filter(([_, value]) => value).length
          
          return (
            <div key={customerHealth.customerId} className="border border-red-200 rounded-lg p-4 bg-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {customer && (
                    <img
                      src={customer.logo}
                      alt={customer.name}
                      className="w-10 h-10 rounded-lg"
                    />
                  )}
                  <div>
                    <h4 className="font-medium text-gray-900">{customer?.name || 'Unknown'}</h4>
                    <p className="text-sm text-gray-600">
                      {t('topCustomers.health.riskFactors', { count: riskFactors })}
                    </p>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-sm text-gray-600">{t('topCustomers.health.churnProbability')}</p>
                  <p className="text-2xl font-bold text-red-600">
                    {formatPercentage(customerHealth.churnPredictionScore ?? 0)}
                  </p>
                </div>
              </div>
              
              <div className="mt-4 grid grid-cols-2 md:grid-cols-5 gap-2">
                {Object.entries(customerHealth.riskIndicators ?? {}).map(([indicator, hasRisk]) => (
                  <div 
                    key={indicator}
                    className={`px-3 py-2 rounded-lg text-xs font-medium ${
                      hasRisk ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {t(`topCustomers.health.${indicator}`)}
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    )
  }

  // Render predictions view
  const renderPredictionsView = () => {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Churn Prediction Distribution */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
            <Activity className="text-blue-600" size={20} />
            {t('topCustomers.health.churnDistribution')}
          </h3>
          
          <div className="space-y-3">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-600">{t('topCustomers.health.veryLow')} (0-20%)</span>
                <span className="text-sm font-medium">{health.filter(h => (h.churnPredictionScore ?? 0) <= 20).length}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div 
                  className="bg-green-500 h-4 rounded-full"
                  style={{ width: `${(health.filter(h => (h.churnPredictionScore ?? 0) <= 20).length / health.length) * 100}%` }}
                />
              </div>
            </div>
            
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-600">{t('topCustomers.health.low')} (21-40%)</span>
                <span className="text-sm font-medium">{health.filter(h => (h.churnPredictionScore ?? 0) > 20 && (h.churnPredictionScore ?? 0) <= 40).length}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div 
                  className="bg-blue-500 h-4 rounded-full"
                  style={{ width: `${(health.filter(h => (h.churnPredictionScore ?? 0) > 20 && (h.churnPredictionScore ?? 0) <= 40).length / health.length) * 100}%` }}
                />
              </div>
            </div>
            
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-600">{t('topCustomers.health.medium')} (41-60%)</span>
                <span className="text-sm font-medium">{health.filter(h => (h.churnPredictionScore ?? 0) > 40 && (h.churnPredictionScore ?? 0) <= 60).length}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div 
                  className="bg-amber-500 h-4 rounded-full"
                  style={{ width: `${(health.filter(h => (h.churnPredictionScore ?? 0) > 40 && (h.churnPredictionScore ?? 0) <= 60).length / health.length) * 100}%` }}
                />
              </div>
            </div>
            
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-600">{t('topCustomers.health.high')} (61-80%)</span>
                <span className="text-sm font-medium">{health.filter(h => (h.churnPredictionScore ?? 0) > 60 && (h.churnPredictionScore ?? 0) <= 80).length}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div 
                  className="bg-orange-500 h-4 rounded-full"
                  style={{ width: `${(health.filter(h => (h.churnPredictionScore ?? 0) > 60 && (h.churnPredictionScore ?? 0) <= 80).length / health.length) * 100}%` }}
                />
              </div>
            </div>
            
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-600">{t('topCustomers.health.veryHigh')} (81-100%)</span>
                <span className="text-sm font-medium">{health.filter(h => (h.churnPredictionScore ?? 0) > 80).length}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div 
                  className="bg-red-500 h-4 rounded-full"
                  style={{ width: `${(health.filter(h => (h.churnPredictionScore ?? 0) > 80).length / health.length) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Trend Analysis */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp className="text-blue-600" size={20} />
            {t('topCustomers.health.trendAnalysis')}
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center gap-3">
                <TrendingUp className="text-green-600" size={20} />
                <div>
                  <p className="font-medium text-green-900">{t('topCustomers.health.improving')}</p>
                  <p className="text-sm text-green-700">{t('topCustomers.health.positiveIndicators')}</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-green-900">{healthStats.trending.improving}</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Activity className="text-gray-600" size={20} />
                <div>
                  <p className="font-medium text-gray-900">{t('topCustomers.health.stable')}</p>
                  <p className="text-sm text-gray-700">{t('topCustomers.health.noSignificantChange')}</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-gray-900">{healthStats.trending.stable}</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
              <div className="flex items-center gap-3">
                <TrendingDown className="text-red-600" size={20} />
                <div>
                  <p className="font-medium text-red-900">{t('topCustomers.health.declining')}</p>
                  <p className="text-sm text-red-700">{t('topCustomers.health.negativeIndicators')}</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-red-900">{healthStats.trending.declining}</span>
            </div>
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
          <Heart className="text-blue-600" size={20} />
          {t('topCustomers.health.title')}
        </h2>
        
        <div className="flex items-center gap-4">
          {/* View Mode Selector */}
          <select
            value={viewMode}
            onChange={(e) => setViewMode(e.target.value as ViewMode)}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="overview">{t('topCustomers.health.overviewView')}</option>
            <option value="detailed">{t('topCustomers.health.detailedView')}</option>
            <option value="risks">{t('topCustomers.health.risksView')}</option>
            <option value="predictions">{t('topCustomers.health.predictionsView')}</option>
          </select>
          
          {/* Health Filter (for detailed view) */}
          {viewMode === 'detailed' && (
            <select
              value={healthFilter}
              onChange={(e) => setHealthFilter(e.target.value as HealthFilter)}
              className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">{t('topCustomers.health.allHealth')}</option>
              <option value="excellent">{t('topCustomers.health.excellent')}</option>
              <option value="good">{t('topCustomers.health.good')}</option>
              <option value="warning">{t('topCustomers.health.warning')}</option>
              <option value="critical">{t('topCustomers.health.critical')}</option>
            </select>
          )}
        </div>
      </div>

      {/* Average Health Score */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600">{t('topCustomers.health.averageScore')}</p>
          <p className={`text-3xl font-bold ${getHealthColor(healthStats.avgScore)}`}>
            {healthStats.avgScore.toFixed(1)}
          </p>
        </div>
        {renderHealthGauge(healthStats.avgScore, 'large')}
      </div>

      {/* View Content */}
      {viewMode === 'overview' && renderOverviewCards()}
      {viewMode === 'detailed' && renderDetailedView()}
      {viewMode === 'risks' && renderRiskView()}
      {viewMode === 'predictions' && renderPredictionsView()}

      {/* Info Footer */}
      <div className="mt-6 pt-6 border-t border-gray-200 flex items-start gap-2">
        <Info className="text-gray-400 mt-0.5" size={16} />
        <p className="text-xs text-gray-600">
          {t('topCustomers.health.infoMessage')}
        </p>
      </div>
    </div>
  )
}

export default CustomerHealthMonitoring
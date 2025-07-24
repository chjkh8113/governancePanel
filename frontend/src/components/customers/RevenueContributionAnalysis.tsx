import { useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { 
  TrendingUp, 
  AlertTriangle,
  BarChart3,
  Info,
  ChevronDown,
  ChevronUp
} from 'lucide-react'
import { Customer, RevenueContribution } from '../../services/mockTopCustomersData'

interface RevenueContributionAnalysisProps {
  customers: Customer[]
  contributions: RevenueContribution[]
  isLoading: boolean
}

type ViewMode = 'pareto' | 'byService' | 'byPaymentPlan' | 'bySegment'

const RevenueContributionAnalysis = ({ 
  customers, 
  contributions, 
  isLoading 
}: RevenueContributionAnalysisProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'
  const [viewMode, setViewMode] = useState<ViewMode>('pareto')
  const [showTopN, setShowTopN] = useState(10)
  const [expandedCustomer, setExpandedCustomer] = useState<string | null>(null)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
      notation: amount >= 1000000 ? 'compact' : 'standard'
    }).format(amount)
  }

  const formatPercentage = (value: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }).format(value) + '%'
  }

  // Calculate Pareto data
  const paretoData = useMemo(() => {
    const sortedContributions = [...contributions].sort((a, b) => b.revenue - a.revenue)
    const topContributions = sortedContributions.slice(0, showTopN)
    
    // Find where 80% revenue is reached
    const totalRevenue = contributions.reduce((sum, c) => sum + c.revenue, 0)
    let cumulativeRevenue = 0
    let eightyPercentIndex = -1
    
    sortedContributions.forEach((contribution, index) => {
      cumulativeRevenue += contribution.revenue
      if (eightyPercentIndex === -1 && (cumulativeRevenue / totalRevenue) >= 0.8) {
        eightyPercentIndex = index + 1
      }
    })

    return {
      contributions: topContributions,
      eightyPercentIndex,
      totalRevenue
    }
  }, [contributions, showTopN])

  // Calculate revenue by service type
  const revenueByService = useMemo(() => {
    const serviceRevenue = {
      vps: 0,
      storage: 0,
      networking: 0,
      backup: 0,
      managed: 0
    }

    contributions.forEach(contribution => {
      Object.entries(contribution.byServiceType).forEach(([service, revenue]) => {
        serviceRevenue[service as keyof typeof serviceRevenue] += revenue
      })
    })

    return Object.entries(serviceRevenue).map(([service, revenue]) => ({
      service,
      revenue,
      percentage: (revenue / paretoData.totalRevenue) * 100
    })).sort((a, b) => b.revenue - a.revenue)
  }, [contributions, paretoData.totalRevenue])

  // Calculate revenue by payment plan
  const revenueByPaymentPlan = useMemo(() => {
    const planRevenue = {
      monthly: 0,
      quarterly: 0,
      annual: 0
    }

    contributions.forEach(contribution => {
      Object.entries(contribution.byPaymentPlan).forEach(([plan, revenue]) => {
        planRevenue[plan as keyof typeof planRevenue] += revenue
      })
    })

    return Object.entries(planRevenue).map(([plan, revenue]) => ({
      plan,
      revenue,
      percentage: (revenue / paretoData.totalRevenue) * 100
    })).sort((a, b) => b.revenue - a.revenue)
  }, [contributions, paretoData.totalRevenue])

  // Calculate revenue by segment
  const revenueBySegment = useMemo(() => {
    const segmentRevenue: Record<string, number> = {}

    contributions.forEach(contribution => {
      const customer = customers.find(c => c.id === contribution.customerId)
      if (customer) {
        if (!segmentRevenue[customer.segment]) {
          segmentRevenue[customer.segment] = 0
        }
        segmentRevenue[customer.segment] += contribution.revenue
      }
    })

    return Object.entries(segmentRevenue).map(([segment, revenue]) => ({
      segment,
      revenue,
      percentage: (revenue / paretoData.totalRevenue) * 100
    })).sort((a, b) => b.revenue - a.revenue)
  }, [contributions, customers, paretoData.totalRevenue])

  // Get concentration risk level
  const getConcentrationRisk = () => {
    const top1Percentage = contributions[0]?.percentage || 0
    const top5Percentage = contributions.slice(0, 5).reduce((sum, c) => sum + c.percentage, 0)
    
    if (top1Percentage > 20 || top5Percentage > 50) {
      return { level: 'high', color: 'text-red-600 bg-red-50' }
    } else if (top1Percentage > 10 || top5Percentage > 35) {
      return { level: 'medium', color: 'text-amber-600 bg-amber-50' }
    }
    return { level: 'low', color: 'text-green-600 bg-green-50' }
  }

  const concentrationRisk = getConcentrationRisk()

  // Render Pareto chart bars
  const renderParetoChart = () => {
    const maxRevenue = Math.max(...paretoData.contributions.map(c => c.revenue))
    
    return (
      <div className="space-y-3">
        {paretoData.contributions.map((contribution, index) => {
          const customer = customers.find(c => c.id === contribution.customerId)
          const barWidth = (contribution.revenue / maxRevenue) * 100
          const isExpanded = expandedCustomer === contribution.customerId
          
          return (
            <div key={contribution.customerId} className="space-y-2">
              <div 
                className="cursor-pointer"
                onClick={() => setExpandedCustomer(isExpanded ? null : contribution.customerId)}
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-700 w-8">{index + 1}.</span>
                    <div className="flex items-center gap-2">
                      {customer && (
                        <img
                          src={customer.logo}
                          alt={customer.name}
                          className="w-6 h-6 rounded"
                        />
                      )}
                      <span className="text-sm font-medium text-gray-900">
                        {customer?.name || 'Unknown'}
                      </span>
                    </div>
                    {contribution.trend === 'up' && <TrendingUp className="text-green-600" size={14} />}
                    {contribution.trend === 'down' && <TrendingUp className="text-red-600 rotate-180" size={14} />}
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-semibold text-gray-900">
                      {formatCurrency(contribution.revenue)}
                    </span>
                    <span className="text-sm text-gray-600 w-16 text-right">
                      {formatPercentage(contribution.percentage)}
                    </span>
                    <span className="text-xs text-gray-500 w-16 text-right">
                      Σ {formatPercentage(contribution.cumulativePercentage)}
                    </span>
                    {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </div>
                </div>
                
                {/* Revenue bar */}
                <div className="relative h-8 bg-gray-100 rounded-lg overflow-hidden">
                  <div 
                    className="absolute left-0 top-0 h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-500"
                    style={{ width: `${barWidth}%` }}
                  />
                  {/* Cumulative line indicator */}
                  <div 
                    className="absolute top-0 h-full w-0.5 bg-orange-500"
                    style={{ left: `${contribution.cumulativePercentage}%` }}
                  />
                </div>
              </div>
              
              {/* Expanded details */}
              {isExpanded && (
                <div className="ml-10 p-3 bg-gray-50 rounded-lg">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">{t('topCustomers.contribution.byService')}:</p>
                      <div className="mt-1 space-y-1">
                        {Object.entries(contribution.byServiceType).map(([service, revenue]) => (
                          <div key={service} className="flex justify-between">
                            <span className="text-gray-700">{t(`topCustomers.services.${service}`)}</span>
                            <span className="font-medium">{formatCurrency(revenue)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-gray-600">{t('topCustomers.contribution.byPayment')}:</p>
                      <div className="mt-1 space-y-1">
                        {Object.entries(contribution.byPaymentPlan).map(([plan, revenue]) => (
                          <div key={plan} className="flex justify-between">
                            <span className="text-gray-700">{t(`topCustomers.paymentPlans.${plan}`)}</span>
                            <span className="font-medium">{formatCurrency(revenue)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-gray-600">{t('topCustomers.contribution.rank')}:</p>
                      <p className="font-medium text-gray-900">#{contribution.rank}</p>
                      <p className="text-gray-600 mt-2">{t('topCustomers.contribution.trend')}:</p>
                      <p className={`font-medium ${
                        contribution.trend === 'up' ? 'text-green-600' : 
                        contribution.trend === 'down' ? 'text-red-600' : 
                        'text-gray-600'
                      }`}>
                        {t(`topCustomers.trends.${contribution.trend}`)}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        })}
        
        {/* 80/20 line indicator */}
        {paretoData.eightyPercentIndex > 0 && paretoData.eightyPercentIndex <= showTopN && (
          <div className="mt-4 p-3 bg-blue-50 rounded-lg flex items-center gap-2">
            <Info className="text-blue-600" size={16} />
            <p className="text-sm text-blue-800">
              {t('topCustomers.contribution.paretoMessage', { 
                count: paretoData.eightyPercentIndex,
                percentage: 80
              })}
            </p>
          </div>
        )}
      </div>
    )
  }

  // Render breakdown charts
  const renderBreakdownChart = (data: Array<{ [key: string]: string | number }>, type: string) => {
    const maxValue = Math.max(...data.map(d => d.revenue as number))
    
    return (
      <div className="space-y-3">
        {data.map((item, index) => {
          const key = item[type]
          const barWidth = ((item.revenue as number) / maxValue) * 100
          const colors = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500', 'bg-pink-500']
          const color = colors[index % colors.length]
          
          return (
            <div key={key}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-gray-900">
                  {t(`topCustomers.${type === 'service' ? 'services' : type === 'plan' ? 'paymentPlans' : 'segments'}.${key}`)}
                </span>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-gray-900">
                    {formatCurrency(item.revenue as number)}
                  </span>
                  <span className="text-sm text-gray-600 w-12 text-right">
                    {formatPercentage(item.percentage as number)}
                  </span>
                </div>
              </div>
              <div className="relative h-8 bg-gray-100 rounded-lg overflow-hidden">
                <div 
                  className={`absolute left-0 top-0 h-full ${color} transition-all duration-500`}
                  style={{ width: `${barWidth}%` }}
                />
              </div>
            </div>
          )
        })}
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
          <BarChart3 className="text-blue-600" size={20} />
          {t('topCustomers.contribution.title')}
        </h2>
        
        <div className="flex items-center gap-4">
          {/* View Mode Selector */}
          <select
            value={viewMode}
            onChange={(e) => setViewMode(e.target.value as ViewMode)}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="pareto">{t('topCustomers.contribution.paretoView')}</option>
            <option value="byService">{t('topCustomers.contribution.byServiceView')}</option>
            <option value="byPaymentPlan">{t('topCustomers.contribution.byPaymentView')}</option>
            <option value="bySegment">{t('topCustomers.contribution.bySegmentView')}</option>
          </select>
          
          {/* Top N Selector (only for Pareto view) */}
          {viewMode === 'pareto' && (
            <select
              value={showTopN}
              onChange={(e) => setShowTopN(Number(e.target.value))}
              className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value={5}>{t('topCustomers.contribution.top5')}</option>
              <option value={10}>{t('topCustomers.contribution.top10')}</option>
              <option value={20}>{t('topCustomers.contribution.top20')}</option>
              <option value={50}>{t('topCustomers.contribution.top50')}</option>
            </select>
          )}
        </div>
      </div>

      {/* Concentration Risk Alert */}
      <div className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${concentrationRisk.color}`}>
        <AlertTriangle size={20} />
        <div>
          <p className="font-medium">
            {t(`topCustomers.contribution.concentrationRisk.${concentrationRisk.level}`)}
          </p>
          <p className="text-sm mt-1">
            {t('topCustomers.contribution.concentrationDetails', {
              top1: formatPercentage(contributions[0]?.percentage || 0),
              top5: formatPercentage(contributions.slice(0, 5).reduce((sum, c) => sum + c.percentage, 0))
            })}
          </p>
        </div>
      </div>

      {/* Chart Content */}
      <div className="space-y-4">
        {viewMode === 'pareto' && renderParetoChart()}
        {viewMode === 'byService' && renderBreakdownChart(revenueByService, 'service')}
        {viewMode === 'byPaymentPlan' && renderBreakdownChart(revenueByPaymentPlan, 'plan')}
        {viewMode === 'bySegment' && renderBreakdownChart(revenueBySegment, 'segment')}
      </div>

      {/* Summary Stats */}
      <div className="mt-6 pt-6 border-t border-gray-200 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center">
          <p className="text-sm text-gray-600">{t('topCustomers.contribution.totalRevenue')}</p>
          <p className="text-xl font-bold text-gray-900">
            {formatCurrency(paretoData.totalRevenue)}
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-600">{t('topCustomers.contribution.avgRevenue')}</p>
          <p className="text-xl font-bold text-gray-900">
            {formatCurrency(paretoData.totalRevenue / contributions.length)}
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-600">{t('topCustomers.contribution.topCustomer')}</p>
          <p className="text-xl font-bold text-blue-600">
            {formatPercentage(contributions[0]?.percentage || 0)}
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-600">{t('topCustomers.contribution.growing')}</p>
          <p className="text-xl font-bold text-green-600">
            {contributions.filter(c => c.trend === 'up').length}
          </p>
        </div>
      </div>
    </div>
  )
}

export default RevenueContributionAnalysis
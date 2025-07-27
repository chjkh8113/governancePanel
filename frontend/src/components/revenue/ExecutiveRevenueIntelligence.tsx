import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { 
  Brain, 
  TrendingUp, 
  AlertTriangle, 
  Target, 
  Zap, 
  Users, 
  DollarSign,
  Clock,
  FileText,
  Download
} from 'lucide-react'
import { ExecutiveInsights } from '../../services/mockTotalRevenueData'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

interface ExecutiveRevenueIntelligenceProps {
  data: ExecutiveInsights
  isLoading: boolean
}

type InsightType = 'all' | 'drivers' | 'risks' | 'opportunities'

const ExecutiveRevenueIntelligence = ({ data, isLoading }: ExecutiveRevenueIntelligenceProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'
  const [insightFilter, setInsightFilter] = useState<InsightType>('all')
  const [showExecutiveSummary, setShowExecutiveSummary] = useState(true)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
      notation: Math.abs(amount) >= 1000000 ? 'compact' : 'standard'
    }).format(amount)
  }

  const formatPercentage = (value: number) => {
    const formatted = new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }).format(Math.abs(value))
    
    return `${value >= 0 ? '+' : '-'}${formatted}%`
  }


  if (isLoading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-6"></div>
          <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded"></div>
        </div>
      </div>
    )
  }

  // Filter insights based on type
  const getFilteredInsights = () => {
    switch (insightFilter) {
      case 'drivers':
        return data.keyDrivers.map(driver => ({ type: 'driver', title: driver.factor, impact: driver.impact, trend: driver.trend }))
      case 'risks':
        return data.riskFactors.map(risk => ({ type: 'risk', title: risk, impact: -10, trend: 'down' as const }))
      case 'opportunities':
        return data.opportunities.map(opp => ({ type: 'opportunity', title: opp, impact: 15, trend: 'up' as const }))
      default:
        return [
          ...data.keyDrivers.map(driver => ({ type: 'driver', title: driver.factor, impact: driver.impact, trend: driver.trend })),
          ...data.riskFactors.map(risk => ({ type: 'risk', title: risk, impact: -10, trend: 'down' as const })),
          ...data.opportunities.map(opp => ({ type: 'opportunity', title: opp, impact: 15, trend: 'up' as const }))
        ]
    }
  }

  const filteredInsights = getFilteredInsights()

  // Prepare velocity chart data
  const velocityData = ['Q1', 'Q2', 'Q3', 'Q4'].map((quarter, index) => ({
    period: quarter,
    velocity: data.revenueVelocity.winRate + (index * 2),
    benchmark: 85 // Industry benchmark
  }))

  // Prepare LTV/CAC ratio chart data
  const ltvCacData = [
    { name: 'Current', value: 3.5, fill: '#3B82F6' },
    { name: 'Target', value: 3.0, fill: '#10B981' },
    { name: 'Industry', value: 2.8, fill: '#6B7280' }
  ]

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'driver':
        return <TrendingUp className="text-green-600" size={16} />
      case 'risk':
        return <AlertTriangle className="text-red-600" size={16} />
      case 'opportunity':
        return <Target className="text-blue-600" size={16} />
      default:
        return <Zap className="text-yellow-600" size={16} />
    }
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'low':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const exportExecutiveSummary = () => {
    const summary = {
      keyDrivers: data.keyDrivers,
      opportunities: data.opportunities,
      revenueVelocity: data.revenueVelocity,
      generatedAt: new Date().toISOString()
    }
    const blob = new Blob([JSON.stringify(summary, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `executive-revenue-summary-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
          <Brain className="text-blue-600 dark:text-blue-400" size={20} />
          {t('totalRevenue.intelligence.title')}
        </h3>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowExecutiveSummary(!showExecutiveSummary)}
            className={`px-3 py-1.5 text-sm rounded-lg transition-colors flex items-center gap-1 ${
              showExecutiveSummary
                ? 'bg-blue-100 dark:bg-blue-900 text-blue-600'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
            }`}
          >
            <FileText size={14} />
            {t('totalRevenue.intelligence.summary')}
          </button>
          <button
            onClick={exportExecutiveSummary}
            className="px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 flex items-center gap-1"
          >
            <Download size={14} />
            {t('common.export')}
          </button>
        </div>
      </div>

      {/* Executive Summary */}
      {showExecutiveSummary && (
        <div className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-6">
          <h4 className="text-base font-semibold text-gray-900 dark:text-white mb-4">
            {t('totalRevenue.intelligence.executiveSummary')}
          </h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Top Achievements */}
            <div>
              <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                {t('totalRevenue.intelligence.topAchievements')}
              </h5>
              <ul className="space-y-2">
                {['Revenue exceeded target by 15%', 'Customer acquisition cost reduced by 20%', 'Market share increased by 3%'].map((achievement, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <TrendingUp className="text-green-600 mt-0.5" size={14} />
                    <span className="text-gray-700 dark:text-gray-300">{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Areas of Concern */}
            <div>
              <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                {t('totalRevenue.intelligence.areasOfConcern')}
              </h5>
              <ul className="space-y-2">
                {['Churn rate increasing in enterprise segment', 'Competitive pressure in mid-market', 'Sales cycle lengthening'].map((concern, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <AlertTriangle className="text-red-600 mt-0.5" size={14} />
                    <span className="text-gray-700 dark:text-gray-300">{concern}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Recommended Actions */}
            <div className="md:col-span-2">
              <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                {t('totalRevenue.intelligence.recommendedActions')}
              </h5>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {[{ title: 'Accelerate Product Roadmap', impact: 'high' }, { title: 'Expand Sales Team', impact: 'medium' }, { title: 'Enhance Customer Success', impact: 'high' }].map((action, index) => (
                  <div key={index} className="bg-white dark:bg-gray-800 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Target className="text-blue-600" size={14} />
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {action.title}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      {t('totalRevenue.intelligence.priority')}: {action.impact}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Board Statistics */}
          <div className="mt-6 pt-6 border-t border-blue-200 dark:border-blue-800">
            <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              {t('totalRevenue.intelligence.boardStatistics')}
            </h5>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              {[{ metric: 'YoY Growth', value: '28%' }, { metric: 'Net Retention', value: '105%' }, { metric: 'CAC Payback', value: '14 mo' }, { metric: 'Market Share', value: '18%' }].map((stat) => (
                <div key={stat.metric}>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {stat.value}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    {stat.metric}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Insights Filter */}
      <div className="flex gap-2 mb-6">
        {(['all', 'drivers', 'risks', 'opportunities'] as InsightType[]).map((type) => (
          <button
            key={type}
            onClick={() => setInsightFilter(type)}
            className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
              insightFilter === type
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {t(`totalRevenue.intelligence.filters.${type}`)}
          </button>
        ))}
      </div>

      {/* Key Insights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {filteredInsights.map((insight, index) => (
          <div
            key={index}
            className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                {getInsightIcon(insight.type)}
                <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                  {insight.title}
                </h4>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${getImpactColor(insight.impact > 10 ? 'high' : insight.impact > 5 ? 'medium' : 'low')}`}>
                {t(`totalRevenue.intelligence.impact.${insight.impact > 10 ? 'high' : insight.impact > 5 ? 'medium' : 'low'}`)}
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              {insight.title}
            </p>
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-500 dark:text-gray-500">
                {t('totalRevenue.intelligence.value')}: {formatCurrency(Math.abs(insight.impact) * 10000)}
              </span>
              <span className="text-gray-500 dark:text-gray-500">
                {t('totalRevenue.intelligence.confidence')}: {85}%
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Velocity */}
        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4 flex items-center gap-2">
            <Zap size={16} />
            {t('totalRevenue.intelligence.revenueVelocity')}
          </h4>
          
          <div className="text-center mb-4">
            <p className="text-3xl font-bold text-gray-900 dark:text-white">
              {data.revenueVelocity.salesCycleLength}
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              {t('totalRevenue.intelligence.daysToClose')}
            </p>
          </div>

          <div className="h-32">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={velocityData}>
                <CartesianGrid strokeDasharray="3 3" stroke={isRTL ? '#374151' : '#E5E7EB'} />
                <XAxis dataKey="period" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="velocity"
                  stroke="#3B82F6"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="benchmark"
                  stroke="#6B7280"
                  strokeWidth={1}
                  strokeDasharray="5 5"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-3 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">
                {t('totalRevenue.intelligence.avgDealSize')}:
              </span>
              <span className="font-medium text-gray-900 dark:text-white">
                {formatCurrency(data.revenueVelocity.averageDealSize)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">
                {t('totalRevenue.intelligence.winRate')}:
              </span>
              <span className="font-medium text-gray-900 dark:text-white">
                {formatPercentage(data.revenueVelocity.winRate)}
              </span>
            </div>
          </div>
        </div>

        {/* Advanced Metrics */}
        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4 flex items-center gap-2">
            <DollarSign size={16} />
            {t('totalRevenue.intelligence.advancedMetrics')}
          </h4>

          {/* LTV/CAC Ratio */}
          <div className="mb-4">
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
              {t('totalRevenue.intelligence.ltvCacRatio')}
            </p>
            <div className="h-24">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ltvCacData} layout="horizontal">
                  <XAxis type="number" domain={[0, 4]} tick={{ fontSize: 10 }} />
                  <YAxis dataKey="name" type="category" tick={{ fontSize: 10 }} />
                  <Bar dataKey="value" fill={(entry: typeof ltvCacData[0]) => entry.fill} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Other Metrics */}
          <div className="space-y-3">
            <div>
              <div className="flex justify-between items-baseline mb-1">
                <span className="text-xs text-gray-600 dark:text-gray-400">
                  {t('totalRevenue.intelligence.revenuePerEmployee')}
                </span>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {formatCurrency(125000)}
                </span>
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-500">
                {t('totalRevenue.intelligence.vsIndustry')}: {formatPercentage(15)}
              </div>
            </div>

            <div>
              <div className="flex justify-between items-baseline mb-1">
                <span className="text-xs text-gray-600 dark:text-gray-400">
                  {t('totalRevenue.intelligence.customerAcquisitionCost')}
                </span>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {formatCurrency(5000)}
                </span>
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-500">
                {t('totalRevenue.intelligence.trend')}: {formatPercentage(-8)}
              </div>
            </div>
          </div>
        </div>

        {/* Cohort Analysis Summary */}
        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4 flex items-center gap-2">
            <Users size={16} />
            {t('totalRevenue.intelligence.cohortAnalysis')}
          </h4>

          <div className="space-y-3">
            {data.cohortAnalysis.map((cohort, index) => (
              <div key={cohort.cohort}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-gray-600 dark:text-gray-400">
                    {cohort.cohort}
                  </span>
                  <span className="text-xs font-medium text-gray-900 dark:text-white">
                    {cohort.retention}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                  <div
                    className={`h-1.5 rounded-full ${
                      index === 0 ? 'bg-blue-600' : index === 1 ? 'bg-blue-500' : 'bg-blue-400'
                    }`}
                    style={{ width: `${cohort.retention}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                  {t('totalRevenue.intelligence.revenue')}: {formatCurrency(cohort.revenue)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Insights Footer */}
      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <Clock size={14} />
            <span>{t('totalRevenue.intelligence.lastUpdated')}: {new Date().toLocaleString()}</span>
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            {t('totalRevenue.intelligence.nextRefresh')}: {t('totalRevenue.intelligence.in15Minutes')}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ExecutiveRevenueIntelligence
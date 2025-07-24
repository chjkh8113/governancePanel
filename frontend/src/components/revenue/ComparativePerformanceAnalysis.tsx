import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { TrendingUp, TrendingDown, Minus, BarChart3, Calendar, Target, Activity } from 'lucide-react'
import { ComparativeMetrics } from '../../services/mockTotalRevenueData'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts'

interface ComparativePerformanceAnalysisProps {
  data: ComparativeMetrics
  isLoading: boolean
}

type ComparisonType = 'yoy' | 'qoq' | 'mom' | 'wow'
type ViewMode = 'variance' | 'performance' | 'radar'

const ComparativePerformanceAnalysis = ({ data, isLoading }: ComparativePerformanceAnalysisProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'
  const [comparisonType, setComparisonType] = useState<ComparisonType>('yoy')
  const [viewMode, setViewMode] = useState<ViewMode>('variance')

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

  const getVarianceColor = (variance: number) => {
    if (variance > 10) return 'text-green-600'
    if (variance > 0) return 'text-green-500'
    if (variance === 0) return 'text-gray-500'
    if (variance > -10) return 'text-orange-500'
    return 'text-red-600'
  }

  const getVarianceIcon = (variance: number) => {
    if (variance > 0) return <TrendingUp size={16} />
    if (variance < 0) return <TrendingDown size={16} />
    return <Minus size={16} />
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

  const selectedComparison = data.comparisons[comparisonType]

  // Prepare data for variance chart
  const varianceData = [
    { name: t('totalRevenue.comparative.revenue'), value: selectedComparison.revenueGrowth, color: '#3B82F6' },
    { name: t('totalRevenue.comparative.customers'), value: selectedComparison.customerGrowth, color: '#10B981' },
    { name: t('totalRevenue.comparative.avgTicket'), value: selectedComparison.avgTicketGrowth, color: '#F59E0B' },
    { name: t('totalRevenue.comparative.margin'), value: selectedComparison.marginChange, color: '#8B5CF6' }
  ]

  // Prepare data for performance chart
  const performanceData = Object.entries(data.vsTarget).map(([metric, values]) => ({
    metric: t(`totalRevenue.comparative.metrics.${metric}`),
    actual: values.actual,
    target: values.target,
    variance: values.variance
  }))

  // Prepare data for radar chart
  const radarData = [
    {
      metric: t('totalRevenue.comparative.revenue'),
      current: 85,
      previous: 75,
      benchmark: 80
    },
    {
      metric: t('totalRevenue.comparative.growth'),
      current: 92,
      previous: 88,
      benchmark: 85
    },
    {
      metric: t('totalRevenue.comparative.efficiency'),
      current: 78,
      previous: 72,
      benchmark: 75
    },
    {
      metric: t('totalRevenue.comparative.retention'),
      current: 88,
      previous: 85,
      benchmark: 82
    },
    {
      metric: t('totalRevenue.comparative.profitability'),
      current: 82,
      previous: 78,
      benchmark: 80
    }
  ]

  const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ value: number; name: string; color?: string }> }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-3 rounded shadow-lg border border-gray-200 dark:border-gray-700">
          <p className="text-sm font-medium text-gray-900 dark:text-white">
            {payload[0].name}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {payload[0].value > 0 ? '+' : ''}{payload[0].value.toFixed(1)}%
          </p>
        </div>
      )
    }
    return null
  }

  const renderVarianceView = () => (
    <div className="space-y-6">
      {/* Variance Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {varianceData.map((item) => (
          <div key={item.name} className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">{item.name}</span>
              <div className={`${getVarianceColor(item.value)}`}>
                {getVarianceIcon(item.value)}
              </div>
            </div>
            <p className={`text-2xl font-bold ${getVarianceColor(item.value)}`}>
              {formatPercentage(item.value)}
            </p>
          </div>
        ))}
      </div>

      {/* Variance Chart */}
      <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
          {t('totalRevenue.comparative.varianceAnalysis')}
        </h4>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={varianceData}>
              <CartesianGrid strokeDasharray="3 3" stroke={isRTL ? '#374151' : '#E5E7EB'} />
              <XAxis 
                dataKey="name" 
                tick={{ fontSize: 12 }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12 }}
                tickLine={false}
                tickFormatter={(value) => `${value}%`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar 
                dataKey="value" 
                fill={(entry: typeof varianceData[0]) => entry.value >= 0 ? '#10B981' : '#EF4444'}
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Period Summary */}
      <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
          {t('totalRevenue.comparative.periodSummary')}
        </h4>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {t('totalRevenue.comparative.currentPeriod')}
            </span>
            <span className="text-sm font-medium text-gray-900 dark:text-white">
              {formatCurrency(selectedComparison.currentPeriod)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {t('totalRevenue.comparative.previousPeriod')}
            </span>
            <span className="text-sm font-medium text-gray-900 dark:text-white">
              {formatCurrency(selectedComparison.previousPeriod)}
            </span>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-gray-200 dark:border-gray-700">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {t('totalRevenue.comparative.difference')}
            </span>
            <span className={`text-sm font-bold ${getVarianceColor(selectedComparison.revenueGrowth)}`}>
              {formatCurrency(selectedComparison.currentPeriod - selectedComparison.previousPeriod)}
            </span>
          </div>
        </div>
      </div>
    </div>
  )

  const renderPerformanceView = () => (
    <div className="space-y-6">
      {/* Performance vs Target */}
      <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
          {t('totalRevenue.comparative.performanceVsTarget')}
        </h4>
        <div className="space-y-4">
          {performanceData.map((item) => (
            <div key={item.metric}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">{item.metric}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500 dark:text-gray-500">
                    {formatCurrency(item.actual)} / {formatCurrency(item.target)}
                  </span>
                  <span className={`text-sm font-medium ${getVarianceColor(item.variance)}`}>
                    {formatPercentage(item.variance)}
                  </span>
                </div>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${
                    item.variance >= 0 ? 'bg-green-600' : 'bg-red-600'
                  }`}
                  style={{ width: `${Math.min((item.actual / item.target) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Budget vs Actual vs Forecast */}
      <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
          {t('totalRevenue.comparative.budgetActualForecast')}
        </h4>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={[
              { month: 'Jan', budget: 850000, actual: 820000, forecast: 880000 },
              { month: 'Feb', budget: 900000, actual: 920000, forecast: 930000 },
              { month: 'Mar', budget: 950000, actual: 980000, forecast: 990000 },
              { month: 'Apr', budget: 1000000, actual: 1020000, forecast: 1050000 },
              { month: 'May', budget: 1050000, actual: 1080000, forecast: 1100000 },
              { month: 'Jun', budget: 1100000, actual: null, forecast: 1150000 }
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke={isRTL ? '#374151' : '#E5E7EB'} />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={(value) => `$${value / 1000}K`} />
              <Tooltip formatter={(value: number) => formatCurrency(value)} />
              <Legend />
              <Line
                type="monotone"
                dataKey="budget"
                stroke="#6B7280"
                strokeWidth={2}
                strokeDasharray="5 5"
                name={t('totalRevenue.comparative.budget')}
              />
              <Line
                type="monotone"
                dataKey="actual"
                stroke="#3B82F6"
                strokeWidth={2}
                name={t('totalRevenue.comparative.actual')}
              />
              <Line
                type="monotone"
                dataKey="forecast"
                stroke="#10B981"
                strokeWidth={2}
                strokeDasharray="3 3"
                name={t('totalRevenue.comparative.forecast')}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )

  const renderRadarView = () => (
    <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
      <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
        {t('totalRevenue.comparative.performanceRadar')}
      </h4>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={radarData}>
            <PolarGrid stroke={isRTL ? '#374151' : '#E5E7EB'} />
            <PolarAngleAxis dataKey="metric" tick={{ fontSize: 12 }} />
            <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
            <Radar
              name={t('totalRevenue.comparative.current')}
              dataKey="current"
              stroke="#3B82F6"
              fill="#3B82F6"
              fillOpacity={0.3}
            />
            <Radar
              name={t('totalRevenue.comparative.previous')}
              dataKey="previous"
              stroke="#6B7280"
              fill="#6B7280"
              fillOpacity={0.3}
            />
            <Radar
              name={t('totalRevenue.comparative.benchmark')}
              dataKey="benchmark"
              stroke="#10B981"
              fill="#10B981"
              fillOpacity={0.3}
            />
            <Legend />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Benchmark Summary */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="text-center">
          <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
            {t('totalRevenue.comparative.vsIndustry')}
          </p>
          <p className={`text-lg font-semibold ${data.benchmark.vsIndustry >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatPercentage(data.benchmark.vsIndustry)}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
            {t('totalRevenue.comparative.vsCompetitors')}
          </p>
          <p className={`text-lg font-semibold ${data.benchmark.vsCompetitors >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatPercentage(data.benchmark.vsCompetitors)}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
            {t('totalRevenue.comparative.vsBestInClass')}
          </p>
          <p className={`text-lg font-semibold ${data.benchmark.vsBestInClass >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatPercentage(data.benchmark.vsBestInClass)}
          </p>
        </div>
      </div>
    </div>
  )

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
          <BarChart3 className="text-blue-600 dark:text-blue-400" size={20} />
          {t('totalRevenue.comparative.title')}
        </h3>

        <div className="flex items-center gap-2">
          {/* Comparison Type Selector */}
          <select
            value={comparisonType}
            onChange={(e) => setComparisonType(e.target.value as ComparisonType)}
            className="px-3 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="yoy">{t('totalRevenue.comparative.yoy')}</option>
            <option value="qoq">{t('totalRevenue.comparative.qoq')}</option>
            <option value="mom">{t('totalRevenue.comparative.mom')}</option>
            <option value="wow">{t('totalRevenue.comparative.wow')}</option>
          </select>

          {/* View Mode Toggle */}
          <div className="flex rounded-lg overflow-hidden border border-gray-300 dark:border-gray-600">
            <button
              onClick={() => setViewMode('variance')}
              className={`px-3 py-1.5 text-sm font-medium transition-colors ${
                viewMode === 'variance'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600'
              }`}
            >
              <Activity size={14} className="inline" />
            </button>
            <button
              onClick={() => setViewMode('performance')}
              className={`px-3 py-1.5 text-sm font-medium transition-colors ${
                viewMode === 'performance'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600'
              }`}
            >
              <Target size={14} className="inline" />
            </button>
            <button
              onClick={() => setViewMode('radar')}
              className={`px-3 py-1.5 text-sm font-medium transition-colors ${
                viewMode === 'radar'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600'
              }`}
            >
              <Calendar size={14} className="inline" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      {viewMode === 'variance' && renderVarianceView()}
      {viewMode === 'performance' && renderPerformanceView()}
      {viewMode === 'radar' && renderRadarView()}
    </div>
  )
}

export default ComparativePerformanceAnalysis
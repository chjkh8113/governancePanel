import { useTranslation } from 'react-i18next'
import { CheckCircle, AlertTriangle, TrendingUp, Users, DollarSign, Shield } from 'lucide-react'
import { RevenueQualityMetrics as RevenueQualityData } from '../../services/mockTotalRevenueData'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'

interface RevenueQualityMetricsProps {
  data: RevenueQualityData
  isLoading: boolean
}

const RevenueQualityMetrics = ({ data, isLoading }: RevenueQualityMetricsProps) => {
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

  const formatPercentage = (value: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'percent',
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }).format(value / 100)
  }

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-6"></div>
          <div className="grid grid-cols-2 gap-4">
            <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
            <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
            <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
            <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  // Prepare data for recurring vs non-recurring pie chart
  const revenueTypeData = [
    { name: t('totalRevenue.quality.recurring'), value: data.recurringPercentage, color: '#3B82F6' },
    { name: t('totalRevenue.quality.nonRecurring'), value: 100 - data.recurringPercentage, color: '#93C5FD' }
  ]

  // Prepare data for customer concentration bar chart
  const concentrationData = [
    { name: t('totalRevenue.quality.top10'), value: data.customerConcentration.top10Percentage },
    { name: t('totalRevenue.quality.top20'), value: data.customerConcentration.top20Percentage },
    { name: t('totalRevenue.quality.others'), value: 100 - data.customerConcentration.top20Percentage }
  ]

  // Calculate risk level based on predictability score
  const getRiskLevel = (score: number) => {
    if (score >= 80) return { text: t('totalRevenue.quality.low'), color: 'text-green-600', bg: 'bg-green-100' }
    if (score >= 60) return { text: t('totalRevenue.quality.medium'), color: 'text-yellow-600', bg: 'bg-yellow-100' }
    return { text: t('totalRevenue.quality.high'), color: 'text-red-600', bg: 'bg-red-100' }
  }

  const riskLevel = getRiskLevel(data.predictabilityScore)

  const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ name: string; value: number }> }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-2 rounded shadow-lg border border-gray-200 dark:border-gray-700">
          <p className="text-sm font-medium text-gray-900 dark:text-white">
            {payload[0].name}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {formatPercentage(payload[0].value)}
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
          <Shield className="text-blue-600 dark:text-blue-400" size={20} />
          {t('totalRevenue.quality.title')}
        </h3>

        <div className={`px-3 py-1 rounded-full ${riskLevel.bg} flex items-center gap-1`}>
          {riskLevel.text === t('totalRevenue.quality.low') ? (
            <CheckCircle size={14} className={riskLevel.color} />
          ) : (
            <AlertTriangle size={14} className={riskLevel.color} />
          )}
          <span className={`text-xs font-medium ${riskLevel.color}`}>
            {t('totalRevenue.quality.riskLevel')}: {riskLevel.text}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Revenue Composition */}
        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
            {t('totalRevenue.quality.revenueComposition')}
          </h4>

          <div className="flex items-center gap-4">
            <div className="w-32 h-32">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={revenueTypeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={30}
                    outerRadius={50}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {revenueTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="flex-1 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-600 rounded"></div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {t('totalRevenue.quality.recurring')}
                  </span>
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {formatPercentage(data.recurringPercentage)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-300 rounded"></div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {t('totalRevenue.quality.nonRecurring')}
                  </span>
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {formatPercentage(100 - data.recurringPercentage)}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-600 dark:text-gray-400">
                {t('totalRevenue.quality.predictabilityScore')}
              </span>
              <div className="flex items-center gap-2">
                <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${data.predictabilityScore}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {data.predictabilityScore}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Concentration */}
        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
            {t('totalRevenue.quality.customerConcentration')}
          </h4>

          <div className="h-32">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={concentrationData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke={isRTL ? '#374151' : '#E5E7EB'} />
                <XAxis 
                  dataKey="name" 
                  tick={{ fontSize: 12 }}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fontSize: 12 }}
                  tickLine={false}
                  tickFormatter={(value) => `${value}%`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="value" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">{t('totalRevenue.quality.top10Revenue')}:</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {formatCurrency(data.customerConcentration.top10Revenue)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">{t('totalRevenue.quality.concentrationRisk')}:</span>
              <span className={`font-medium ${
                data.customerConcentration.top10Percentage > 50 ? 'text-red-600' : 'text-green-600'
              }`}>
                {data.customerConcentration.top10Percentage > 50 
                  ? t('totalRevenue.quality.high') 
                  : t('totalRevenue.quality.low')}
              </span>
            </div>
          </div>
        </div>

        {/* Revenue per Segment */}
        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4 flex items-center gap-2">
            <Users size={16} />
            {t('totalRevenue.quality.revenuePerSegment')}
          </h4>

          <div className="space-y-3">
            {data.segmentBreakdown.map((segment) => (
              <div key={segment.segment}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {t(`totalRevenue.quality.segments.${segment.segment.toLowerCase()}`)}
                  </span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {formatCurrency(segment.averageRevenue)}
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                  <div
                    className="bg-gradient-to-r from-blue-400 to-blue-600 h-1.5 rounded-full"
                    style={{ 
                      width: `${(segment.averageRevenue / Math.max(...data.segmentBreakdown.map(s => s.averageRevenue))) * 100}%` 
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Retention Metrics */}
        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4 flex items-center gap-2">
            <TrendingUp size={16} />
            {t('totalRevenue.quality.retentionMetrics')}
          </h4>

          <div className="space-y-4">
            {/* Revenue Retention */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {t('totalRevenue.quality.grossRetention')}
                </span>
                <span className="text-lg font-semibold text-gray-900 dark:text-white">
                  {formatPercentage(data.retentionMetrics.grossRetentionRate)}
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${
                    data.retentionMetrics.grossRetentionRate >= 90 ? 'bg-green-600' : 'bg-yellow-600'
                  }`}
                  style={{ width: `${data.retentionMetrics.grossRetentionRate}%` }}
                ></div>
              </div>
            </div>

            {/* Net Retention */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {t('totalRevenue.quality.netRetention')}
                </span>
                <span className="text-lg font-semibold text-gray-900 dark:text-white">
                  {formatPercentage(data.retentionMetrics.netRetentionRate)}
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${
                    data.retentionMetrics.netRetentionRate >= 100 ? 'bg-green-600' : 'bg-yellow-600'
                  }`}
                  style={{ width: `${Math.min(data.retentionMetrics.netRetentionRate, 150)}%` }}
                ></div>
              </div>
            </div>

            {/* Churn Impact */}
            <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600 dark:text-gray-400">
                  {t('totalRevenue.quality.churnImpact')}
                </span>
                <span className="text-sm font-medium text-red-600">
                  -{formatCurrency(data.retentionMetrics.churnImpact)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contract Value Distribution */}
      <div className="mt-6 bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4 flex items-center gap-2">
          <DollarSign size={16} />
          {t('totalRevenue.quality.contractValueDistribution')}
        </h4>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {data.contractValueDistribution.map((range) => (
            <div key={range.range} className="text-center">
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">{range.range}</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">{range.count}</p>
              <p className="text-xs text-gray-500 dark:text-gray-500">
                {formatPercentage(range.percentage)} {t('totalRevenue.quality.ofContracts')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default RevenueQualityMetrics
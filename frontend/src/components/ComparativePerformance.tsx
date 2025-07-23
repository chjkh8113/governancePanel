import { useTranslation } from 'react-i18next'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { TrendingUp, TrendingDown, Minus, Calendar, Zap, Info } from 'lucide-react'
import { ComparativeMetrics } from '../services/mockRevenueData'

interface ComparativePerformanceProps {
  comparativeMetrics: ComparativeMetrics
  isLoading: boolean
}

interface InsightItem {
  text: string
  type: 'positive' | 'negative' | 'neutral'
  value?: string
}

const ComparativePerformance = ({ comparativeMetrics, isLoading }: ComparativePerformanceProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'

  const formatCurrency = (value: number) => {
    if (isRTL) {
      return new Intl.NumberFormat('fa-IR', {
        notation: 'compact',
        maximumFractionDigits: 1
      }).format(value) + ' ریال'
    }
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'IRR',
      notation: 'compact',
      maximumFractionDigits: 1
    }).format(value)
  }

  const formatPercentage = (value: number) => {
    const formatted = new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }).format(Math.abs(value))
    return `${value > 0 ? '+' : '-'}${formatted}%`
  }

  // Prepare comparison data for chart
  const comparisonData = [
    {
      name: t('revenue.comparative.weekOverWeek'),
      current: comparativeMetrics.weekOverWeek?.current || 0,
      previous: comparativeMetrics.weekOverWeek?.previous || 0,
      change: comparativeMetrics.weekOverWeek?.change || 0
    },
    {
      name: t('revenue.comparative.monthToDate'),
      current: comparativeMetrics.monthOverMonth?.current || 0,
      previous: comparativeMetrics.monthOverMonth?.previous || 0,
      change: comparativeMetrics.monthOverMonth?.change || 0
    },
    {
      name: t('revenue.comparative.quarterProgress'),
      current: comparativeMetrics.quarterOverQuarter?.current || 0,
      previous: comparativeMetrics.quarterOverQuarter?.previous || 0,
      change: comparativeMetrics.quarterOverQuarter?.change || 0
    },
    {
      name: t('revenue.comparative.yearOverYear'),
      current: comparativeMetrics.yearOverYear?.current || 0,
      previous: comparativeMetrics.yearOverYear?.previous || 0,
      change: comparativeMetrics.yearOverYear?.change || 0
    }
  ]

  // Generate insights based on data
  const generateInsights = (): InsightItem[] => {
    const insights: InsightItem[] = []

    // Best performing period
    const bestPeriod = comparisonData.reduce((best, current) => 
      current.change > best.change ? current : best
    )
    insights.push({
      text: t('revenue.comparative.bestPerforming', { period: bestPeriod.name }),
      type: 'positive',
      value: formatPercentage(bestPeriod.change)
    })

    // YoY performance
    if (comparativeMetrics.yearOverYear?.change > 30) {
      insights.push({
        text: t('revenue.comparative.strongYearGrowth'),
        type: 'positive',
        value: formatPercentage(comparativeMetrics.yearOverYear?.change || 0)
      })
    }

    // Week trend
    if (comparativeMetrics.weekOverWeek?.change < -5) {
      insights.push({
        text: t('revenue.comparative.weeklyDecline'),
        type: 'negative',
        value: formatPercentage(comparativeMetrics.weekOverWeek?.change || 0)
      })
    }

    // Quarter progress
    const quarterProgress = comparativeMetrics.quarterOverQuarter?.current ? 
      (comparativeMetrics.quarterOverQuarter.current / 
      (comparativeMetrics.quarterOverQuarter.current * 3)) * 100 : 0
    if (quarterProgress > 35) {
      insights.push({
        text: t('revenue.comparative.quarterOnTrack'),
        type: 'positive'
      })
    }

    return insights
  }

  const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ payload: { name: string; current: number; previous: number; change: number } }> }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
          <p className="text-sm font-semibold text-gray-900">{data.name}</p>
          <div className="space-y-1 mt-2">
            <p className="text-sm text-blue-600">
              {t('revenue.comparative.current')}: {formatCurrency(data.current)}
            </p>
            <p className="text-sm text-gray-500">
              {t('revenue.comparative.previous')}: {formatCurrency(data.previous)}
            </p>
            <p className={`text-sm font-semibold ${
              data.change > 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {t('revenue.comparative.change')}: {formatPercentage(data.change)}
            </p>
          </div>
        </div>
      )
    }
    return null
  }

  const renderChangeIcon = (change: number) => {
    if (change > 1) return <TrendingUp size={16} className="text-green-600" />
    if (change < -1) return <TrendingDown size={16} className="text-red-600" />
    return <Minus size={16} className="text-gray-400" />
  }

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
          <div className="h-48 bg-gray-200 rounded mb-4"></div>
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-4 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const insights = generateInsights()

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Calendar className="text-blue-600" size={20} />
        {t('revenue.comparative.title')}
      </h2>

      {/* Comparison Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {comparisonData.map((item, index) => (
          <div key={index} className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">{item.name}</span>
              {renderChangeIcon(item.change)}
            </div>
            <div className="space-y-1">
              <p className="text-lg font-bold text-gray-900">
                {formatCurrency(item.current)}
              </p>
              <p className="text-xs text-gray-500">
                {t('revenue.comparative.vs')} {formatCurrency(item.previous)}
              </p>
              <p className={`text-sm font-semibold ${
                item.change > 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {formatPercentage(item.change)}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Comparison Chart */}
      <div className="h-48 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart 
            data={comparisonData}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="name" 
              tick={{ fontSize: 12 }} 
              angle={-45}
              textAnchor="end"
              height={60}
            />
            <YAxis 
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => formatCurrency(value)}
            />
            <Tooltip content={<CustomTooltip />} />
            
            <Bar dataKey="current" fill="#2563eb" radius={[4, 4, 0, 0]}>
              {comparisonData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.change > 0 ? '#10b981' : '#ef4444'} 
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Quick Insights */}
      <div className="border-t border-gray-200 pt-4">
        <div className="flex items-center gap-2 mb-3">
          <Zap className="text-yellow-600" size={16} />
          <span className="text-sm font-medium text-gray-700">
            {t('revenue.comparative.insights')}
          </span>
        </div>
        
        <div className="space-y-2">
          {insights.map((insight, index) => (
            <div key={index} className={`flex items-start gap-2 p-2 rounded-lg ${
              insight.type === 'positive' ? 'bg-green-50' :
              insight.type === 'negative' ? 'bg-red-50' :
              'bg-gray-50'
            }`}>
              <Info size={14} className={
                insight.type === 'positive' ? 'text-green-600 mt-0.5' :
                insight.type === 'negative' ? 'text-red-600 mt-0.5' :
                'text-gray-600 mt-0.5'
              } />
              <div className="flex-1">
                <p className={`text-sm ${
                  insight.type === 'positive' ? 'text-green-700' :
                  insight.type === 'negative' ? 'text-red-700' :
                  'text-gray-700'
                }`}>
                  {insight.text}
                  {insight.value && (
                    <span className="font-semibold ml-1">{insight.value}</span>
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Performance Summary */}
        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-700">
            <span className="font-semibold">{t('revenue.comparative.overallTrend')}:</span>{' '}
            {comparisonData.filter(d => d.change > 0).length} {t('revenue.comparative.outOf')} 4{' '}
            {t('revenue.comparative.periodsPositive')}
          </p>
        </div>
      </div>
    </div>
  )
}

export default ComparativePerformance
import { useTranslation } from 'react-i18next'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { TrendingUp, TrendingDown, Minus, Calendar, Zap, Info } from 'lucide-react'
import { ComparativeMetrics } from '../services/mockRevenueData'
import { toPersianNumbers, formatCompactNumber } from '../utils/numberLocalization'
import { useLanguage } from '../hooks/useLanguage'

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
  const { t } = useTranslation()
  const { isRTL } = useLanguage()

  const formatCurrency = (value: number) => {
    const formatted = formatCompactNumber(value, isRTL ? 'fa' : 'en', 1)
    // Add space after number for better readability
    if (isRTL && (formatted.includes('میلیون') || formatted.includes('میلیارد') || formatted.includes('هزار'))) {
      return `${formatted} ریال`
    }
    return isRTL ? `${formatted} ریال` : formatted
  }

  const formatPercentage = (value: number) => {
    const formatted = Math.abs(value).toFixed(1)
    const sign = value > 0 ? '+' : '-'
    return isRTL ? `${sign}٪${toPersianNumbers(formatted)}` : `${sign}${formatted}%`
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
        <div className="bg-bg-primary p-3 rounded-lg shadow-lg border border-border-primary">
          <p className="text-sm font-semibold text-text-primary">{data.name}</p>
          <div className="space-y-1 mt-2">
            <p className="text-sm text-blue-600 dark:text-blue-400">
              {t('revenue.comparative.current')}: {formatCurrency(data.current)}
            </p>
            <p className="text-sm text-text-tertiary">
              {t('revenue.comparative.previous')}: {formatCurrency(data.previous)}
            </p>
            <p className={`text-sm font-semibold ${
              data.change > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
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
    if (change > 1) return <TrendingUp size={16} className="text-green-600 dark:text-green-400" />
    if (change < -1) return <TrendingDown size={16} className="text-red-600 dark:text-red-400" />
    return <Minus size={16} className="text-gray-400 dark:text-gray-600" />
  }

  if (isLoading) {
    return (
      <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-bg-secondary rounded w-1/2 mb-4"></div>
          <div className="h-48 bg-bg-secondary rounded mb-4"></div>
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-4 bg-bg-secondary rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const insights = generateInsights()

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-text-primary">
        <Calendar className="text-blue-600 dark:text-blue-400" size={20} />
        {t('revenue.comparative.title')}
      </h2>

      {/* Comparison Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {comparisonData.map((item, index) => (
          <div key={index} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-text-secondary">{item.name}</span>
              {renderChangeIcon(item.change)}
            </div>
            <div className="space-y-1">
              <p className="text-lg font-bold text-text-primary">
                {formatCurrency(item.current)}
              </p>
              <p className="text-xs text-text-tertiary">
                {t('revenue.comparative.vs')} {formatCurrency(item.previous)}
              </p>
              <p className={`text-sm font-semibold ${
                item.change > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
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
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:opacity-20" />
            <XAxis 
              dataKey="name" 
              tick={{ fontSize: 12, textAnchor: isRTL ? 'start' : 'end' }} 
              angle={isRTL ? 45 : -45}
              textAnchor={isRTL ? 'start' : 'end'}
              height={60}
              reversed={isRTL}
            />
            <YAxis 
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => formatCurrency(value)}
              orientation={isRTL ? 'right' : 'left'}
            />
            <Tooltip content={<CustomTooltip />} />
            
            <Bar dataKey="current" fill="#2563eb" className="dark:fill-blue-400" radius={[4, 4, 0, 0]}>
              {comparisonData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.change > 0 ? '#10b981' : '#ef4444'}
                  className={entry.change > 0 ? 'dark:fill-green-400' : 'dark:fill-red-400'} 
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Quick Insights */}
      <div className="border-t border-border-primary pt-4">
        <div className="flex items-center gap-2 mb-3">
          <Zap className="text-yellow-600 dark:text-yellow-400" size={16} />
          <span className="text-sm font-medium text-text-secondary">
            {t('revenue.comparative.insights')}
          </span>
        </div>
        
        <div className="space-y-2">
          {insights.map((insight, index) => (
            <div key={index} className={`flex items-start gap-2 p-2 rounded-lg ${
              insight.type === 'positive' ? 'bg-green-50 dark:bg-green-900/20' :
              insight.type === 'negative' ? 'bg-red-50 dark:bg-red-900/20' :
              'bg-gray-50 dark:bg-gray-800'
            }`}>
              <Info size={14} className={
                insight.type === 'positive' ? 'text-green-600 dark:text-green-400 mt-0.5' :
                insight.type === 'negative' ? 'text-red-600 dark:text-red-400 mt-0.5' :
                'text-gray-600 dark:text-gray-400 mt-0.5'
              } />
              <div className="flex-1">
                <p className={`text-sm ${
                  insight.type === 'positive' ? 'text-green-700 dark:text-green-400' :
                  insight.type === 'negative' ? 'text-red-700 dark:text-red-400' :
                  'text-gray-700 dark:text-gray-300'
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
        <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <p className="text-sm text-blue-700 dark:text-blue-400">
            <span className="font-semibold">{t('revenue.comparative.overallTrend')}:</span>{' '}
            {isRTL ? toPersianNumbers(comparisonData.filter(d => d.change > 0).length.toString()) : comparisonData.filter(d => d.change > 0).length} {t('revenue.comparative.outOf')} {isRTL ? toPersianNumbers('4') : '4'}{' '}
            {t('revenue.comparative.periodsPositive')}
          </p>
        </div>
      </div>
    </div>
  )
}

export default ComparativePerformance
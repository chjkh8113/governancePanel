import { useTranslation } from 'react-i18next'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine
} from 'recharts'
import { RevenueTrend } from '../../services/mockTotalRevenueData'
import { TrendingUp, TrendingDown, Calendar, Download } from 'lucide-react'
import { useState } from 'react'

interface RevenueTrendAnalyticsProps {
  data: RevenueTrend[]
  period: string
  isLoading: boolean
}

const RevenueTrendAnalytics = ({ data, period, isLoading }: RevenueTrendAnalyticsProps) => {
  const { t, i18n } = useTranslation()
  const [chartType, setChartType] = useState<'line' | 'area'>('line')
  const [showMovingAverage, setShowMovingAverage] = useState(true)
  const [showForecast, setShowForecast] = useState(true)
  const [showSeasonality, setShowSeasonality] = useState(false)

  const isRTL = i18n.dir() === 'rtl'

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'IRR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
      notation: 'compact',
      compactDisplay: 'short'
    }).format(value)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    if (period === 'today') {
      return date.toLocaleTimeString(isRTL ? 'fa-IR' : 'en-US', { hour: '2-digit' })
    }
    return date.toLocaleDateString(isRTL ? 'fa-IR' : 'en-US', { 
      month: 'short', 
      day: 'numeric' 
    })
  }

  const calculateGrowthRate = () => {
    if (!data || !Array.isArray(data) || data.length < 2) return 0
    const firstRevenue = data[0].revenue
    const lastRevenue = data[data.length - 1].revenue
    return ((lastRevenue - firstRevenue) / firstRevenue) * 100
  }

  const calculateAverageRevenue = () => {
    if (!data || !Array.isArray(data) || data.length === 0) return 0
    return data.reduce((sum, item) => sum + item.revenue, 0) / data.length
  }

  const findPeakRevenue = () => {
    if (!data || !Array.isArray(data) || data.length === 0) return 0
    return Math.max(...data.map(item => item.revenue))
  }

  const findLowRevenue = () => {
    if (!data || !Array.isArray(data) || data.length === 0) return 0
    return Math.min(...data.map(item => item.revenue))
  }

  interface TooltipPayload {
    name: string
    value: number
    color: string
    payload: {
      seasonalIndex?: number
    }
  }

  const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: TooltipPayload[]; label?: string }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-bg-secondary p-4 rounded-lg shadow-lg border border-border-primary">
          <p className="font-semibold text-text-primary mb-2">{label}</p>
          {payload.map((entry, index) => (
            <div key={index} className="text-sm">
              <span style={{ color: entry.color }}>{entry.name}: </span>
              <span className="font-medium">{formatCurrency(entry.value)}</span>
            </div>
          ))}
          {showSeasonality && payload[0].payload.seasonalIndex && (
            <div className="text-sm mt-2 text-text-secondary">
              {t('revenue.trends.seasonalIndex')}: {(payload[0].payload.seasonalIndex * 100).toFixed(0)}%
            </div>
          )}
        </div>
      )
    }
    return null
  }

  const handleExport = () => {
    if (!data || !Array.isArray(data)) return
    
    const csvContent = [
      ['Date', 'Revenue', 'Moving Average', 'Forecast', 'Seasonal Index'],
      ...data.map(item => [
        item.date,
        item.revenue,
        item.movingAverage,
        item.forecast,
        item.seasonalIndex
      ])
    ].map(row => row.join(',')).join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `revenue-trends-${period}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  if (isLoading) {
    return (
      <div className="bg-bg-secondary p-6 rounded-lg border border-border-primary">
        <div className="h-8 bg-bg-tertiary rounded w-1/3 mb-4 animate-pulse"></div>
        <div className="h-96 bg-bg-tertiary rounded animate-pulse"></div>
      </div>
    )
  }

  const growthRate = calculateGrowthRate()
  const avgRevenue = calculateAverageRevenue()
  const peakRevenue = findPeakRevenue()
  const lowRevenue = findLowRevenue()

  const chartData = data && Array.isArray(data) ? data.map(item => ({
    ...item,
    formattedDate: formatDate(item.date)
  })) : []

  return (
    <div className="bg-bg-secondary p-6 rounded-lg border border-border-primary">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-xl font-semibold text-text-primary">
            {t('revenue.trends.title')}
          </h2>
          <p className="text-sm text-text-secondary mt-1">
            {t('revenue.trends.subtitle')}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setChartType(chartType === 'line' ? 'area' : 'line')}
            className="px-3 py-1 text-sm bg-bg-tertiary text-text-primary rounded-lg hover:bg-bg-primary transition-colors"
          >
            {chartType === 'line' ? t('revenue.trends.areaChart') : t('revenue.trends.lineChart')}
          </button>
          <button
            onClick={handleExport}
            className="px-3 py-1 text-sm bg-bg-tertiary text-text-primary rounded-lg hover:bg-bg-primary transition-colors flex items-center gap-1"
          >
            <Download className="w-4 h-4" />
            {t('common.export')}
          </button>
        </div>
      </div>

      {/* Chart Controls */}
      <div className="flex flex-wrap gap-4 mb-4">
        <label className="flex items-center gap-2 text-sm text-text-primary">
          <input
            type="checkbox"
            checked={showMovingAverage}
            onChange={(e) => setShowMovingAverage(e.target.checked)}
            className="rounded border-border-primary"
          />
          {t('revenue.trends.movingAverage')}
        </label>
        <label className="flex items-center gap-2 text-sm text-text-primary">
          <input
            type="checkbox"
            checked={showForecast}
            onChange={(e) => setShowForecast(e.target.checked)}
            className="rounded border-border-primary"
          />
          {t('revenue.trends.forecast')}
        </label>
        <label className="flex items-center gap-2 text-sm text-text-primary">
          <input
            type="checkbox"
            checked={showSeasonality}
            onChange={(e) => setShowSeasonality(e.target.checked)}
            className="rounded border-border-primary"
          />
          {t('revenue.trends.seasonality')}
        </label>
      </div>

      {/* Chart */}
      <div className="h-96 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'line' ? (
            <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="formattedDate" 
                stroke="#9CA3AF"
                angle={-45}
                textAnchor="end"
                height={60}
              />
              <YAxis 
                stroke="#9CA3AF"
                tickFormatter={formatCurrency}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#3B82F6"
                strokeWidth={2}
                dot={false}
                name={t('revenue.trends.revenue')}
              />
              
              {showMovingAverage && (
                <Line
                  type="monotone"
                  dataKey="movingAverage"
                  stroke="#10B981"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                  name={t('revenue.trends.movingAverage')}
                />
              )}
              
              {showForecast && (
                <Line
                  type="monotone"
                  dataKey="forecast"
                  stroke="#F59E0B"
                  strokeWidth={2}
                  strokeDasharray="3 3"
                  dot={false}
                  name={t('revenue.trends.forecast')}
                />
              )}
              
              <ReferenceLine 
                y={avgRevenue} 
                stroke="#6B7280" 
                strokeDasharray="5 5"
                label={t('revenue.trends.average')}
              />
            </LineChart>
          ) : (
            <AreaChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="formattedDate" 
                stroke="#9CA3AF"
                angle={-45}
                textAnchor="end"
                height={60}
              />
              <YAxis 
                stroke="#9CA3AF"
                tickFormatter={formatCurrency}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#3B82F6"
                fill="#3B82F6"
                fillOpacity={0.6}
                name={t('revenue.trends.revenue')}
              />
              
              {showMovingAverage && (
                <Area
                  type="monotone"
                  dataKey="movingAverage"
                  stroke="#10B981"
                  fill="#10B981"
                  fillOpacity={0.3}
                  name={t('revenue.trends.movingAverage')}
                />
              )}
              
              {showForecast && (
                <Area
                  type="monotone"
                  dataKey="forecast"
                  stroke="#F59E0B"
                  fill="#F59E0B"
                  fillOpacity={0.2}
                  name={t('revenue.trends.forecast')}
                />
              )}
              
              <ReferenceLine 
                y={avgRevenue} 
                stroke="#6B7280" 
                strokeDasharray="5 5"
                label={t('revenue.trends.average')}
              />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Summary Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-bg-primary p-4 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-text-secondary">{t('revenue.trends.growthRate')}</span>
            {growthRate >= 0 ? (
              <TrendingUp className="w-4 h-4 text-green-600" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-600" />
            )}
          </div>
          <p className={`text-lg font-semibold ${growthRate >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {growthRate >= 0 ? '+' : ''}{growthRate.toFixed(1)}%
          </p>
        </div>

        <div className="bg-bg-primary p-4 rounded-lg">
          <p className="text-sm text-text-secondary mb-2">{t('revenue.trends.average')}</p>
          <p className="text-lg font-semibold text-text-primary">
            {formatCurrency(avgRevenue)}
          </p>
        </div>

        <div className="bg-bg-primary p-4 rounded-lg">
          <p className="text-sm text-text-secondary mb-2">{t('revenue.trends.peak')}</p>
          <p className="text-lg font-semibold text-text-primary">
            {formatCurrency(peakRevenue)}
          </p>
        </div>

        <div className="bg-bg-primary p-4 rounded-lg">
          <p className="text-sm text-text-secondary mb-2">{t('revenue.trends.low')}</p>
          <p className="text-lg font-semibold text-text-primary">
            {formatCurrency(lowRevenue)}
          </p>
        </div>
      </div>

      {/* Seasonality Note */}
      {showSeasonality && (
        <div className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
          <div className="flex items-start gap-2">
            <Calendar className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mt-0.5" />
            <p className="text-sm text-yellow-800 dark:text-yellow-200">
              {t('revenue.trends.seasonalityNote')}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default RevenueTrendAnalytics
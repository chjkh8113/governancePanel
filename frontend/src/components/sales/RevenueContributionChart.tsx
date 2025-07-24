import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react'
import { RevenueContribution } from '../../services/mockSalesData'

interface RevenueContributionChartProps {
  data: RevenueContribution[]
  isLoading: boolean
}

const RevenueContributionChart = ({ data, isLoading }: RevenueContributionChartProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'
  const [displayMode, setDisplayMode] = useState<'value' | 'percentage'>('percentage')

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
      notation: 'compact'
    }).format(amount)
  }

  const formatPercentage = (percentage: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'percent',
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }).format(percentage / 100)
  }


  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-white p-4 rounded-lg shadow-lg border border-border-primary">
          <p className="text-sm font-semibold text-text-primary">{data.name}</p>
          <div className="mt-2 space-y-1">
            <div className="flex justify-between items-center gap-4">
              <span className="text-sm text-text-secondary">{t('sales.contribution.revenue')}:</span>
              <span className="text-sm font-medium text-text-primary">{formatCurrency(data.revenue)}</span>
            </div>
            <div className="flex justify-between items-center gap-4">
              <span className="text-sm text-text-secondary">{t('sales.contribution.share')}:</span>
              <span className="text-sm font-medium text-text-primary">{formatPercentage(data.percentage)}</span>
            </div>
            <div className="flex justify-between items-center gap-4">
              <span className="text-sm text-text-secondary">{t('sales.contribution.growth')}:</span>
              <span className={`text-sm font-medium flex items-center gap-1 ${
                data.growthRate >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {data.growthRate >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {Math.abs(data.growthRate).toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      )
    }
    return null
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const CustomLegend = ({ payload }: any) => {
    return (
      <div className="grid grid-cols-2 gap-3 mt-4">
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        {payload.map((entry: any, index: number) => {
          const service = data[index]
          return (
            <div key={`item-${index}`} className="flex items-start gap-2">
              <div 
                className="w-4 h-4 rounded mt-0.5 flex-shrink-0" 
                style={{ backgroundColor: entry.color }}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-text-primary truncate">
                    {entry.value}
                  </span>
                  {service.growthRate >= 0 ? (
                    <TrendingUp className="text-green-600 flex-shrink-0" size={14} />
                  ) : (
                    <TrendingDown className="text-red-600 flex-shrink-0" size={14} />
                  )}
                </div>
                <div className="flex items-center justify-between text-xs text-text-secondary mt-1">
                  <span>{formatCurrency(service.revenue)}</span>
                  <span>{formatPercentage(service.percentage)}</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-border-primary p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-bg-tertiary rounded w-1/2 mb-6"></div>
          <div className="h-80 bg-bg-tertiary rounded-full mx-auto" style={{ width: '320px' }}></div>
          <div className="grid grid-cols-2 gap-3 mt-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-12 bg-bg-tertiary rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // Prepare data for pie chart
  const chartData = data.map(item => ({
    ...item,
    value: displayMode === 'value' ? item.revenue : item.percentage
  }))

  // Identify top performers
  const topPerformers = [...data].sort((a, b) => b.revenue - a.revenue).slice(0, 3)

  return (
    <div className="bg-white rounded-lg shadow-sm border border-border-primary p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-text-primary flex items-center gap-2">
          <DollarSign className="text-blue-600" size={20} />
          {t('sales.contribution.title')}
        </h2>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => setDisplayMode('percentage')}
            className={`px-3 py-1 text-sm rounded ${
              displayMode === 'percentage' 
                ? 'bg-blue-600 text-white' 
                : 'bg-bg-tertiary text-text-secondary hover:bg-bg-tertiary'
            }`}
          >
            %
          </button>
          <button
            onClick={() => setDisplayMode('value')}
            className={`px-3 py-1 text-sm rounded ${
              displayMode === 'value' 
                ? 'bg-blue-600 text-white' 
                : 'bg-bg-tertiary text-text-secondary hover:bg-bg-tertiary'
            }`}
          >
            $
          </button>
        </div>
      </div>

      {/* Top Performers Banner */}
      <div className="mb-4 p-3 bg-blue-50 rounded-lg">
        <p className="text-sm font-medium text-blue-900 mb-2">{t('sales.contribution.topPerformers')}</p>
        <div className="flex items-center gap-4">
          {topPerformers.map((performer, index) => (
            <div key={performer.id} className="flex items-center gap-2 text-xs">
              <span className="font-semibold text-blue-700">#{index + 1}</span>
              <span className="text-blue-600">{performer.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="h-96">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={120}
              fill="#8884d8"
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <CustomLegend payload={data.map(item => ({ value: item.name, color: item.color }))} />

      {/* Summary Stats */}
      <div className="mt-6 pt-6 border-t border-border-primary grid grid-cols-3 gap-4">
        <div className="text-center">
          <p className="text-sm text-text-secondary">{t('sales.contribution.totalRevenue')}</p>
          <p className="text-lg font-semibold text-text-primary">
            {formatCurrency(data.reduce((sum, item) => sum + item.revenue, 0))}
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm text-text-secondary">{t('sales.contribution.services')}</p>
          <p className="text-lg font-semibold text-text-primary">{data.length}</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-text-secondary">{t('sales.contribution.avgGrowth')}</p>
          <p className={`text-lg font-semibold ${
            data.reduce((sum, item) => sum + item.growthRate, 0) / data.length >= 0
              ? 'text-green-600'
              : 'text-red-600'
          }`}>
            {(data.reduce((sum, item) => sum + item.growthRate, 0) / data.length).toFixed(1)}%
          </p>
        </div>
      </div>
    </div>
  )
}

export default RevenueContributionChart
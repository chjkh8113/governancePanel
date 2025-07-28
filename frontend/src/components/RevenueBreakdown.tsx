import { useTranslation } from 'react-i18next'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { DollarSign, TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { DailyRevenue } from '../services/mockRevenueData'
import { toPersianNumbers, formatCompactNumber, formatLocalizedCurrency } from '../utils/numberLocalization'
import { useLanguage } from '../hooks/useLanguage'

interface RevenueBreakdownProps {
  dailyData: DailyRevenue[]
  isLoading: boolean
}

interface BreakdownItem {
  name: string
  value: number
  percentage: number
  change: number
  color: string
}

const RevenueBreakdown = ({ dailyData, isLoading }: RevenueBreakdownProps) => {
  const { t } = useTranslation()
  const { isRTL } = useLanguage()

  // Calculate breakdown totals
  const totals = dailyData.reduce((acc, day) => ({
    recurring: acc.recurring + day.recurring,
    oneTime: acc.oneTime + day.oneTime,
    upgrades: acc.upgrades + day.upgrades,
    services: acc.services + day.services,
    total: acc.total + day.revenue
  }), { recurring: 0, oneTime: 0, upgrades: 0, services: 0, total: 0 })

  // Mock previous period data for comparison
  const previousTotals = {
    recurring: totals.recurring * 0.92,
    oneTime: totals.oneTime * 0.85,
    upgrades: totals.upgrades * 1.15,
    services: totals.services * 0.95
  }

  const breakdownData: BreakdownItem[] = [
    {
      name: t('revenue.breakdown.recurring'),
      value: totals.recurring,
      percentage: (totals.recurring / totals.total) * 100,
      change: ((totals.recurring - previousTotals.recurring) / previousTotals.recurring) * 100,
      color: '#2563eb'
    },
    {
      name: t('revenue.breakdown.oneTime'),
      value: totals.oneTime,
      percentage: (totals.oneTime / totals.total) * 100,
      change: ((totals.oneTime - previousTotals.oneTime) / previousTotals.oneTime) * 100,
      color: '#10b981'
    },
    {
      name: t('revenue.breakdown.upgrades'),
      value: totals.upgrades,
      percentage: (totals.upgrades / totals.total) * 100,
      change: ((totals.upgrades - previousTotals.upgrades) / previousTotals.upgrades) * 100,
      color: '#f59e0b'
    },
    {
      name: t('revenue.breakdown.services'),
      value: totals.services,
      percentage: (totals.services / totals.total) * 100,
      change: ((totals.services - previousTotals.services) / previousTotals.services) * 100,
      color: '#8b5cf6'
    }
  ]

  const formatCurrency = (value: number) => {
    const formatted = formatCompactNumber(value, isRTL ? 'fa' : 'en', 1)
    // formatCompactNumber already includes space for Persian suffixes
    return isRTL && !formatted.includes('ریال') ? `${formatted} ریال` : formatted
  }

  const formatPercentage = (value: number) => {
    const formatted = value.toFixed(1)
    return isRTL ? `٪${toPersianNumbers(formatted)}` : `${formatted}%`
  }

  const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ payload: { name: string; value: number; percentage: number } }> }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-bg-primary p-3 rounded-lg shadow-lg border border-border-primary">
          <p className="text-sm font-semibold text-text-primary">{data.name}</p>
          <p className="text-sm text-text-secondary">{formatCurrency(data.value)}</p>
          <p className="text-xs text-text-tertiary">{formatPercentage(data.percentage)}</p>
        </div>
      )
    }
    return null
  }

  const renderTrendIcon = (change: number) => {
    if (change > 1) return <TrendingUp size={14} className="text-green-600 dark:text-green-400" />
    if (change < -1) return <TrendingDown size={14} className="text-red-600 dark:text-red-400" />
    return <Minus size={14} className="text-gray-400 dark:text-gray-600" />
  }

  if (isLoading) {
    return (
      <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-bg-secondary rounded w-1/2 mb-4"></div>
          <div className="h-48 bg-bg-secondary rounded mb-4"></div>
          <div className="space-y-3">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-4 bg-bg-secondary rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-text-primary">
        <DollarSign className="text-blue-600 dark:text-blue-400" size={20} />
        {t('revenue.breakdown.title')}
      </h2>

      {/* Pie Chart */}
      <div className="h-48 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={breakdownData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={2}
              dataKey="value"
            >
              {breakdownData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Breakdown List */}
      <div className="space-y-3">
        {breakdownData
          .sort((a, b) => b.value - a.value)
          .map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item.color }}
                />
                <div>
                  <p className="text-sm font-medium text-text-primary">{item.name}</p>
                  <p className="text-xs text-text-tertiary">{formatPercentage(item.percentage)}</p>
                </div>
              </div>
              
              <div className="text-right">
                <p className="text-sm font-semibold text-text-primary">
                  {formatCurrency(item.value)}
                </p>
                <div className="flex items-center gap-1 justify-end">
                  {renderTrendIcon(item.change)}
                  <span className={`text-xs ${
                    item.change > 0 ? 'text-green-600 dark:text-green-400' : 
                    item.change < 0 ? 'text-red-600 dark:text-red-400' : 
                    'text-gray-400 dark:text-gray-600'
                  }`}>
                    {isRTL ? `٪${toPersianNumbers(Math.abs(item.change).toFixed(1))}` : `${Math.abs(item.change).toFixed(1)}%`}
                  </span>
                </div>
              </div>
            </div>
          ))}
      </div>

      {/* Total */}
      <div className="mt-4 pt-4 border-t border-border-primary">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-text-primary">
            {t('revenue.breakdown.total')}
          </span>
          <span className="text-lg font-bold text-text-primary">
            {formatCurrency(totals.total)}
          </span>
        </div>
      </div>
    </div>
  )
}

export default RevenueBreakdown
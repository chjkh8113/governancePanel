import { useTranslation } from 'react-i18next'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { DollarSign, TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { DailyRevenue } from '../services/mockRevenueData'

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
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'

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
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'percent',
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }).format(value / 100)
  }

  const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ payload: { name: string; value: number; percentage: number } }> }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
          <p className="text-sm font-semibold">{data.name}</p>
          <p className="text-sm text-gray-600">{formatCurrency(data.value)}</p>
          <p className="text-xs text-gray-500">{formatPercentage(data.percentage)}</p>
        </div>
      )
    }
    return null
  }

  const renderTrendIcon = (change: number) => {
    if (change > 1) return <TrendingUp size={14} className="text-green-600" />
    if (change < -1) return <TrendingDown size={14} className="text-red-600" />
    return <Minus size={14} className="text-gray-400" />
  }

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
          <div className="h-48 bg-gray-200 rounded mb-4"></div>
          <div className="space-y-3">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-4 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <DollarSign className="text-blue-600" size={20} />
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
                  <p className="text-sm font-medium text-gray-900">{item.name}</p>
                  <p className="text-xs text-gray-500">{formatPercentage(item.percentage)}</p>
                </div>
              </div>
              
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-900">
                  {formatCurrency(item.value)}
                </p>
                <div className="flex items-center gap-1 justify-end">
                  {renderTrendIcon(item.change)}
                  <span className={`text-xs ${
                    item.change > 0 ? 'text-green-600' : 
                    item.change < 0 ? 'text-red-600' : 
                    'text-gray-400'
                  }`}>
                    {Math.abs(item.change).toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>
          ))}
      </div>

      {/* Total */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-gray-900">
            {t('revenue.breakdown.total')}
          </span>
          <span className="text-lg font-bold text-gray-900">
            {formatCurrency(totals.total)}
          </span>
        </div>
      </div>
    </div>
  )
}

export default RevenueBreakdown
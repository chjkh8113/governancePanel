import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts'
import { BarChart3, TrendingUp, TrendingDown, Filter } from 'lucide-react'
import { MonthlyComparison } from '../../services/mockSalesData'

interface MonthlyRevenueComparisonProps {
  data: MonthlyComparison[]
  isLoading: boolean
}

const MonthlyRevenueComparison = ({ data, isLoading }: MonthlyRevenueComparisonProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'
  const [viewMode, setViewMode] = useState<'absolute' | 'percentage'>('absolute')
  const [showDrillDown, setShowDrillDown] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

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
    const formatted = new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }).format(Math.abs(percentage))
    
    return `${percentage >= 0 ? '+' : '-'}${formatted}%`
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-white p-4 rounded-lg shadow-lg border border-border-primary">
          <p className="text-sm font-semibold text-text-primary mb-2">{label}</p>
          <div className="space-y-2">
            <div className="flex justify-between items-center gap-4">
              <span className="text-sm text-text-secondary">{t('sales.comparison.current')}:</span>
              <span className="text-sm font-medium text-text-primary">{formatCurrency(data.currentMonth)}</span>
            </div>
            <div className="flex justify-between items-center gap-4">
              <span className="text-sm text-text-secondary">{t('sales.comparison.previous')}:</span>
              <span className="text-sm font-medium text-text-primary">{formatCurrency(data.previousMonth)}</span>
            </div>
            <div className="pt-2 border-t border-border-primary space-y-1">
              <div className="flex justify-between items-center gap-4">
                <span className="text-sm text-text-secondary">{t('sales.comparison.variance')}:</span>
                <span className={`text-sm font-medium ${
                  data.variance >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {formatCurrency(data.variance)}
                </span>
              </div>
              <div className="flex justify-between items-center gap-4">
                <span className="text-sm text-text-secondary">{t('sales.comparison.change')}:</span>
                <span className={`text-sm font-medium ${
                  data.variancePercentage >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {formatPercentage(data.variancePercentage)}
                </span>
              </div>
              <div className="flex justify-between items-center gap-4">
                <span className="text-sm text-text-secondary">{t('sales.comparison.contribution')}:</span>
                <span className="text-sm font-medium text-blue-600">
                  {Math.abs(data.contribution).toFixed(1)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      )
    }
    return null
  }

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category)
    setShowDrillDown(true)
    // In a real implementation, this would fetch customer-level data
    console.log('Drilling down to:', category)
  }

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-border-primary p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-bg-tertiary rounded w-1/2 mb-6"></div>
          <div className="h-80 bg-bg-tertiary rounded"></div>
          <div className="grid grid-cols-3 gap-4 mt-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-20 bg-bg-tertiary rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // Prepare data for chart
  const chartData = data.map(item => ({
    ...item,
    displayValue: viewMode === 'absolute' 
      ? item.currentMonth - item.previousMonth 
      : item.variancePercentage
  }))

  // Calculate totals
  const totalCurrent = data.reduce((sum, item) => sum + item.currentMonth, 0)
  const totalPrevious = data.reduce((sum, item) => sum + item.previousMonth, 0)
  const totalVariance = totalCurrent - totalPrevious
  const totalVariancePercentage = ((totalCurrent - totalPrevious) / totalPrevious) * 100

  // Identify significant variances
  const significantChanges = data.filter(item => Math.abs(item.variancePercentage) > 10)

  return (
    <div className="bg-white rounded-lg shadow-sm border border-border-primary p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-text-primary flex items-center gap-2">
          <BarChart3 className="text-blue-600" size={20} />
          {t('sales.comparison.title')}
        </h2>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('absolute')}
            className={`px-3 py-1 text-sm rounded ${
              viewMode === 'absolute' 
                ? 'bg-blue-600 text-white' 
                : 'bg-bg-tertiary text-text-secondary hover:bg-bg-tertiary'
            }`}
          >
            {t('sales.comparison.absolute')}
          </button>
          <button
            onClick={() => setViewMode('percentage')}
            className={`px-3 py-1 text-sm rounded ${
              viewMode === 'percentage' 
                ? 'bg-blue-600 text-white' 
                : 'bg-bg-tertiary text-text-secondary hover:bg-bg-tertiary'
            }`}
          >
            {t('sales.comparison.percentage')}
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-bg-secondary rounded-lg p-4">
          <p className="text-sm text-text-secondary mb-1">{t('sales.comparison.currentTotal')}</p>
          <p className="text-xl font-bold text-text-primary">{formatCurrency(totalCurrent)}</p>
        </div>
        <div className="bg-bg-secondary rounded-lg p-4">
          <p className="text-sm text-text-secondary mb-1">{t('sales.comparison.previousTotal')}</p>
          <p className="text-xl font-bold text-text-primary">{formatCurrency(totalPrevious)}</p>
        </div>
        <div className={`rounded-lg p-4 ${totalVariance >= 0 ? 'bg-green-50' : 'bg-red-50'}`}>
          <p className="text-sm text-text-secondary mb-1">{t('sales.comparison.totalVariance')}</p>
          <p className={`text-xl font-bold ${totalVariance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatCurrency(totalVariance)}
          </p>
          <p className={`text-sm ${totalVariance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatPercentage(totalVariancePercentage)}
          </p>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="h-80 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
            onClick={(data) => data && handleCategoryClick(data.activeLabel || '')}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="category" 
              angle={-45}
              textAnchor="end"
              height={80}
              tick={{ fontSize: 12 }}
            />
            <YAxis 
              tickFormatter={(value) => 
                viewMode === 'absolute' 
                  ? formatCurrency(value) 
                  : formatPercentage(value)
              }
              tick={{ fontSize: 12 }}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(59, 130, 246, 0.1)' }} />
            <Legend 
              wrapperStyle={{ paddingTop: '20px' }}
              formatter={(value) => t(`sales.comparison.${value}`)}
            />
            
            <Bar 
              dataKey="currentMonth" 
              fill="#3b82f6" 
              name="currentMonth"
              radius={[4, 4, 0, 0]}
            />
            <Bar 
              dataKey="previousMonth" 
              fill="#e5e7eb" 
              name="previousMonth"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Variance Analysis */}
      <div className="border-t border-border-primary pt-6">
        <h3 className="text-sm font-medium text-text-primary mb-4 flex items-center gap-2">
          <Filter size={16} />
          {t('sales.comparison.varianceAnalysis')}
        </h3>
        
        <div className="space-y-3">
          {data
            .sort((a, b) => Math.abs(b.variance) - Math.abs(a.variance))
            .slice(0, 5)
            .map((item) => (
              <div key={item.category} className="flex items-center justify-between p-3 bg-bg-secondary rounded-lg">
                <div className="flex items-center gap-3">
                  {item.variance >= 0 ? (
                    <TrendingUp className="text-green-600" size={16} />
                  ) : (
                    <TrendingDown className="text-red-600" size={16} />
                  )}
                  <span className="text-sm font-medium text-text-primary">{item.category}</span>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-semibold ${
                    item.variance >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {formatCurrency(item.variance)}
                  </p>
                  <p className="text-xs text-text-secondary">
                    {t('sales.comparison.contributionTo')}: {Math.abs(item.contribution).toFixed(1)}%
                  </p>
                </div>
              </div>
            ))}
        </div>

        {/* Significant Changes Alert */}
        {significantChanges.length > 0 && (
          <div className="mt-4 p-3 bg-amber-50 rounded-lg border border-amber-200">
            <p className="text-sm font-medium text-amber-900 mb-1">
              {t('sales.comparison.significantChanges')}
            </p>
            <p className="text-xs text-amber-700">
              {significantChanges.map(item => item.category).join(', ')}
            </p>
          </div>
        )}
      </div>

      {/* Drill-down Modal Placeholder */}
      {showDrillDown && selectedCategory && (
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-900">
            {t('sales.comparison.drillDown')}: {selectedCategory}
          </p>
          <button 
            onClick={() => setShowDrillDown(false)}
            className="mt-2 text-xs text-blue-600 hover:text-blue-800"
          >
            {t('sales.comparison.close')}
          </button>
        </div>
      )}
    </div>
  )
}

export default MonthlyRevenueComparison
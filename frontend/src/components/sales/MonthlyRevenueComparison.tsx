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
        <div className="bg-bg-primary p-4 rounded-lg shadow-lg border border-border-primary">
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
                <span className="text-sm font-medium text-interactive-primary">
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
      <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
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
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h2 className="text-lg font-semibold text-text-primary flex items-center gap-2">
          <BarChart3 className="text-interactive-primary flex-shrink-0" size={20} />
          <span className="truncate">{t('sales.comparison.title')}</span>
        </h2>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('absolute')}
            className={`px-3 py-2 text-sm rounded min-h-[44px] flex items-center justify-center transition-colors ${
              viewMode === 'absolute' 
                ? 'bg-interactive-primary text-white' 
                : 'bg-bg-tertiary text-text-secondary hover:bg-bg-secondary'
            }`}
          >
            <span className="hidden sm:inline">{t('sales.comparison.absolute')}</span>
            <span className="sm:hidden">$</span>
          </button>
          <button
            onClick={() => setViewMode('percentage')}
            className={`px-3 py-2 text-sm rounded min-h-[44px] flex items-center justify-center transition-colors ${
              viewMode === 'percentage' 
                ? 'bg-interactive-primary text-white' 
                : 'bg-bg-tertiary text-text-secondary hover:bg-bg-secondary'
            }`}
          >
            <span className="hidden sm:inline">{t('sales.comparison.percentage')}</span>
            <span className="sm:hidden">%</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-6">
        <div className="bg-bg-secondary rounded-lg p-3 sm:p-4">
          <p className="text-xs sm:text-sm text-text-secondary mb-1">
            <span className="hidden sm:inline">{t('sales.comparison.currentTotal')}</span>
            <span className="sm:hidden">Current</span>
          </p>
          <p className="text-lg sm:text-xl font-bold text-text-primary">{formatCurrency(totalCurrent)}</p>
        </div>
        <div className="bg-bg-secondary rounded-lg p-3 sm:p-4">
          <p className="text-xs sm:text-sm text-text-secondary mb-1">
            <span className="hidden sm:inline">{t('sales.comparison.previousTotal')}</span>
            <span className="sm:hidden">Previous</span>
          </p>
          <p className="text-lg sm:text-xl font-bold text-text-primary">{formatCurrency(totalPrevious)}</p>
        </div>
        <div className={`rounded-lg p-3 sm:p-4 ${totalVariance >= 0 ? 'bg-green-50' : 'bg-red-50'}`}>
          <p className="text-xs sm:text-sm text-text-secondary mb-1">
            <span className="hidden sm:inline">{t('sales.comparison.totalVariance')}</span>
            <span className="sm:hidden">Change</span>
          </p>
          <p className={`text-lg sm:text-xl font-bold ${totalVariance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatCurrency(totalVariance)}
          </p>
          <p className={`text-xs sm:text-sm ${totalVariance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatPercentage(totalVariancePercentage)}
          </p>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="h-64 sm:h-80 mb-4 sm:mb-6 overflow-hidden">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ 
              top: 10, 
              right: 10, 
              left: 10, 
              bottom: 50 
            }}
            onClick={(data) => data && handleCategoryClick(data.activeLabel || '')}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="category" 
              angle={-45}
              textAnchor="end"
              height={60}
              tick={{ fontSize: 10 }}
              interval={0}
            />
            <YAxis 
              tickFormatter={(value) => 
                viewMode === 'absolute' 
                  ? formatCurrency(value) 
                  : formatPercentage(value)
              }
              tick={{ fontSize: 10 }}
              width={60}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(59, 130, 246, 0.1)' }} />
            <Legend 
              wrapperStyle={{ paddingTop: '10px' }}
              formatter={(value) => t(`sales.comparison.${value}`)}
              iconType="rect"
            />
            
            <Bar 
              dataKey="currentMonth" 
              fill="#3b82f6" 
              name="currentMonth"
              radius={[2, 2, 0, 0]}
            />
            <Bar 
              dataKey="previousMonth" 
              fill="#e5e7eb" 
              name="previousMonth"
              radius={[2, 2, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Variance Analysis */}
      <div className="border-t border-border-primary pt-4 sm:pt-6">
        <h3 className="text-sm font-medium text-text-primary mb-3 sm:mb-4 flex items-center gap-2">
          <Filter size={16} className="flex-shrink-0" />
          <span className="truncate">{t('sales.comparison.varianceAnalysis')}</span>
        </h3>
        
        <div className="space-y-2 sm:space-y-3">
          {data
            .sort((a, b) => Math.abs(b.variance) - Math.abs(a.variance))
            .slice(0, 5)
            .map((item) => (
              <div key={item.category} className="flex items-center justify-between p-2 sm:p-3 bg-bg-secondary rounded-lg">
                <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                  {item.variance >= 0 ? (
                    <TrendingUp className="text-green-600 flex-shrink-0" size={16} />
                  ) : (
                    <TrendingDown className="text-red-600 flex-shrink-0" size={16} />
                  )}
                  <span className="text-xs sm:text-sm font-medium text-text-primary truncate">{item.category}</span>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className={`text-xs sm:text-sm font-semibold ${
                    item.variance >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {formatCurrency(item.variance)}
                  </p>
                  <p className="text-xs text-text-secondary hidden sm:block">
                    {t('sales.comparison.contributionTo')}: {Math.abs(item.contribution).toFixed(1)}%
                  </p>
                </div>
              </div>
            ))}
        </div>

        {/* Significant Changes Alert */}
        {significantChanges.length > 0 && (
          <div className="mt-3 sm:mt-4 p-2 sm:p-3 bg-amber-50 rounded-lg border border-amber-200">
            <p className="text-xs sm:text-sm font-medium text-amber-900 mb-1">
              {t('sales.comparison.significantChanges')}
            </p>
            <p className="text-xs text-amber-700 break-words">
              {significantChanges.map(item => item.category).join(', ')}
            </p>
          </div>
        )}
      </div>

      {/* Drill-down Modal Placeholder */}
      {showDrillDown && selectedCategory && (
        <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-interactive-primary/10 rounded-lg border border-interactive-primary/20">
          <p className="text-xs sm:text-sm text-interactive-primary break-words">
            {t('sales.comparison.drillDown')}: {selectedCategory}
          </p>
          <button 
            onClick={() => setShowDrillDown(false)}
            className="mt-2 text-xs text-interactive-primary hover:text-interactive-hover min-h-[44px] py-2 px-3 -mx-3 -my-2 rounded focus:outline-none focus:ring-2 focus:ring-interactive-primary"
          >
            {t('sales.comparison.close')}
          </button>
        </div>
      )}
    </div>
  )
}

export default MonthlyRevenueComparison
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { AlertTriangle, DollarSign, RefreshCw, TrendingDown, Target, Shield } from 'lucide-react'
import { RevenueLeakage } from '../../services/mockTotalRevenueData'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'

interface RevenueLeakageAnalysisProps {
  data: RevenueLeakage[]
  isLoading: boolean
}

type ViewMode = 'categories' | 'trends' | 'recovery'

const RevenueLeakageAnalysis = ({ data, isLoading }: RevenueLeakageAnalysisProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'
  const [viewMode, setViewMode] = useState<ViewMode>('categories')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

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
          <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded"></div>
        </div>
      </div>
    )
  }

  // Calculate totals
  const totalLeakage = data.reduce((sum, item) => sum + item.amount, 0)
  const totalRecoverable = data.reduce((sum, item) => sum + item.recoverable, 0)
  const totalRecoveryRate = (totalRecoverable / totalLeakage) * 100

  // Get selected category data
  const selectedLeakage = selectedCategory ? data.find(item => item.category === selectedCategory) : null

  // Prepare data for pie chart
  const pieData = data.map(item => ({
    name: t(`totalRevenue.leakage.categories.${item.category.toLowerCase().replace(/\s+/g, '')}`),
    value: item.amount,
    percentage: (item.amount / totalLeakage) * 100
  }))

  // Prepare data for trend chart
  const trendData = [
    { month: 'Jan', discounts: 45000, credits: 23000, refunds: 12000, failed: 35000, uncollected: 28000 },
    { month: 'Feb', discounts: 48000, credits: 21000, refunds: 15000, failed: 32000, uncollected: 30000 },
    { month: 'Mar', discounts: 52000, credits: 25000, refunds: 11000, failed: 38000, uncollected: 25000 },
    { month: 'Apr', discounts: 49000, credits: 22000, refunds: 13000, failed: 30000, uncollected: 32000 },
    { month: 'May', discounts: 51000, credits: 24000, refunds: 14000, failed: 33000, uncollected: 29000 },
    { month: 'Jun', discounts: 55000, credits: 26000, refunds: 16000, failed: 36000, uncollected: 31000 }
  ]

  // Colors for categories
  const COLORS = ['#EF4444', '#F59E0B', '#3B82F6', '#8B5CF6', '#10B981']

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'discounts':
        return <DollarSign className="text-red-600" size={16} />
      case 'credits':
        return <RefreshCw className="text-orange-600" size={16} />
      case 'refunds':
        return <TrendingDown className="text-blue-600" size={16} />
      case 'failed payments':
        return <AlertTriangle className="text-purple-600" size={16} />
      case 'uncollected':
        return <Target className="text-green-600" size={16} />
      default:
        return <Shield className="text-gray-600" size={16} />
    }
  }

  const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ name: string; value: number }> }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-3 rounded shadow-lg border border-gray-200 dark:border-gray-700">
          <p className="text-sm font-medium text-gray-900 dark:text-white">
            {payload[0].name}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {formatCurrency(payload[0].value)}
          </p>
        </div>
      )
    }
    return null
  }

  const renderCategoriesView = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Leakage Breakdown Pie Chart */}
      <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
          {t('totalRevenue.leakage.breakdown')}
        </h4>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={2}
                dataKey="value"
                onClick={(entry) => setSelectedCategory(entry.name)}
              >
                {pieData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="mt-4 space-y-2">
          {data.map((item, index) => (
            <div
              key={item.category}
              className="flex items-center justify-between cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 p-2 rounded"
              onClick={() => setSelectedCategory(item.category)}
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                ></div>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {item.category}
                </span>
              </div>
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                {formatCurrency(item.amount)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Category Details */}
      <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
        {selectedLeakage ? (
          <>
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4 flex items-center gap-2">
              {getCategoryIcon(selectedLeakage.category)}
              {selectedLeakage.category}
            </h4>

            <div className="space-y-4">
              {/* Amount & Impact */}
              <div>
                <div className="flex justify-between items-baseline mb-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {t('totalRevenue.leakage.totalAmount')}
                  </span>
                  <span className="text-2xl font-bold text-red-600">
                    {formatCurrency(selectedLeakage.amount)}
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    {t('totalRevenue.leakage.percentOfRevenue')}
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {formatPercentage((selectedLeakage.amount / totalLeakage) * 100)}
                  </span>
                </div>
              </div>

              {/* Recovery Potential */}
              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  {t('totalRevenue.leakage.recoveryPotential')}
                </p>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg font-semibold text-green-600">
                    {formatCurrency(selectedLeakage.recoverable)}
                  </span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    ({formatPercentage((selectedLeakage.recoverable / selectedLeakage.amount) * 100)})
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-green-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(selectedLeakage.recoverable / selectedLeakage.amount) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Root Causes */}
              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('totalRevenue.leakage.rootCauses')}
                </p>
                <ul className="space-y-1">
                  {['Process inefficiency', 'System limitations', 'Human error'].map((cause, index) => (
                    <li key={index} className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                      <span className="text-gray-400">•</span>
                      <span>{cause} ({formatPercentage(30 + index * 5)})</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recovery Actions */}
              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('totalRevenue.leakage.recoveryActions')}
                </p>
                <ul className="space-y-2">
                  {selectedLeakage.actions.map((action, index) => (
                    <li key={index} className="text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 dark:text-gray-400">{action}</span>
                        <span className="text-green-600 font-medium">
                          {formatCurrency(selectedLeakage.recoverable / selectedLeakage.actions.length)}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500 dark:text-gray-400">
            {t('totalRevenue.leakage.selectCategory')}
          </div>
        )}
      </div>
    </div>
  )

  const renderTrendsView = () => (
    <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
      <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
        {t('totalRevenue.leakage.monthlyTrends')}
      </h4>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke={isRTL ? '#374151' : '#E5E7EB'} />
            <XAxis 
              dataKey="month" 
              tick={{ fontSize: 12 }}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12 }}
              tickLine={false}
              tickFormatter={(value) => `$${value / 1000}K`}
            />
            <Tooltip formatter={(value: number) => formatCurrency(value)} />
            <Bar dataKey="discounts" stackId="a" fill="#EF4444" name={t('totalRevenue.leakage.categories.discounts')} />
            <Bar dataKey="credits" stackId="a" fill="#F59E0B" name={t('totalRevenue.leakage.categories.credits')} />
            <Bar dataKey="refunds" stackId="a" fill="#3B82F6" name={t('totalRevenue.leakage.categories.refunds')} />
            <Bar dataKey="failed" stackId="a" fill="#8B5CF6" name={t('totalRevenue.leakage.categories.failedpayments')} />
            <Bar dataKey="uncollected" stackId="a" fill="#10B981" name={t('totalRevenue.leakage.categories.uncollected')} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )

  const renderRecoveryView = () => (
    <div className="space-y-6">
      {/* Recovery Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
            {t('totalRevenue.leakage.totalRecoverable')}
          </p>
          <p className="text-2xl font-bold text-green-600">
            {formatCurrency(totalRecoverable)}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
            {formatPercentage(totalRecoveryRate)} {t('totalRevenue.leakage.ofTotal')}
          </p>
        </div>

        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
            {t('totalRevenue.leakage.immediateOpportunity')}
          </p>
          <p className="text-2xl font-bold text-blue-600">
            {formatCurrency(totalRecoverable * 0.4)}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
            {t('totalRevenue.leakage.within30Days')}
          </p>
        </div>

        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
            {t('totalRevenue.leakage.effortRequired')}
          </p>
          <div className="flex justify-center gap-1 mt-2">
            {[1, 2, 3, 4, 5].map((level) => (
              <div
                key={level}
                className={`w-8 h-8 rounded ${
                  level <= 3 ? 'bg-yellow-500' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              ></div>
            ))}
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
            {t('totalRevenue.leakage.moderate')}
          </p>
        </div>
      </div>

      {/* Recovery Actions by Priority */}
      <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
          {t('totalRevenue.leakage.prioritizedActions')}
        </h4>
        <div className="space-y-3">
          {data
            .flatMap(item => 
              item.actions.map((action: any) => ({
                action,
                estimatedRecovery: item.recoverable / item.actions.length,
                category: item.category,
                categoryIcon: getCategoryIcon(item.category)
              }))
            )
            .sort((a, b) => b.estimatedRecovery - a.estimatedRecovery)
            .slice(0, 5)
            .map((action, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-center gap-3">
                  <div className="text-lg font-bold text-gray-400">
                    {index + 1}
                  </div>
                  {action.categoryIcon}
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {action.action}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      {action.category}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-green-600">
                    {formatCurrency(action.estimatedRecovery)}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {t('totalRevenue.leakage.potential')}
                  </p>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  )

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
          <AlertTriangle className="text-red-600 dark:text-red-400" size={20} />
          {t('totalRevenue.leakage.title')}
        </h3>

        {/* View Mode Toggle */}
        <div className="flex rounded-lg overflow-hidden border border-gray-300 dark:border-gray-600">
          <button
            onClick={() => setViewMode('categories')}
            className={`px-3 py-1.5 text-sm font-medium transition-colors ${
              viewMode === 'categories'
                ? 'bg-blue-600 text-white'
                : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600'
            }`}
          >
            {t('totalRevenue.leakage.categories.title')}
          </button>
          <button
            onClick={() => setViewMode('trends')}
            className={`px-3 py-1.5 text-sm font-medium transition-colors ${
              viewMode === 'trends'
                ? 'bg-blue-600 text-white'
                : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600'
            }`}
          >
            {t('totalRevenue.leakage.trends')}
          </button>
          <button
            onClick={() => setViewMode('recovery')}
            className={`px-3 py-1.5 text-sm font-medium transition-colors ${
              viewMode === 'recovery'
                ? 'bg-blue-600 text-white'
                : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600'
            }`}
          >
            {t('totalRevenue.leakage.recovery')}
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">{t('totalRevenue.leakage.totalLost')}</p>
          <p className="text-2xl font-bold text-red-600">{formatCurrency(totalLeakage)}</p>
        </div>
        <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">{t('totalRevenue.leakage.recoverable')}</p>
          <p className="text-2xl font-bold text-green-600">{formatCurrency(totalRecoverable)}</p>
        </div>
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">{t('totalRevenue.leakage.recoveryRate')}</p>
          <p className="text-2xl font-bold text-blue-600">{formatPercentage(totalRecoveryRate)}</p>
        </div>
        <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">{t('totalRevenue.leakage.categories.count')}</p>
          <p className="text-2xl font-bold text-purple-600">{data.length}</p>
        </div>
      </div>

      {/* Content based on view mode */}
      {viewMode === 'categories' && renderCategoriesView()}
      {viewMode === 'trends' && renderTrendsView()}
      {viewMode === 'recovery' && renderRecoveryView()}
    </div>
  )
}

export default RevenueLeakageAnalysis
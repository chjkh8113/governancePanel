import { useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { 
  TrendingUp,
  TrendingDown,
  DollarSign,
  Calculator,
  CreditCard,
  AlertTriangle,
  BarChart3,
  Calendar,
  Info,
  Download
} from 'lucide-react'
import { Customer, FinancialData, CustomerMetrics } from '../../services/mockTopCustomersData'

interface FinancialPerformanceDeepDiveProps {
  customers: Customer[]
  financial: FinancialData[]
  metrics: CustomerMetrics[]
  isLoading: boolean
}

type ViewMode = 'overview' | 'revenue' | 'costs' | 'payment' | 'trends'
type TimeRange = '3months' | '6months' | '12months'

const FinancialPerformanceDeepDive = ({ 
  customers, 
  financial,
  metrics,
  isLoading 
}: FinancialPerformanceDeepDiveProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'
  const [viewMode, setViewMode] = useState<ViewMode>('overview')
  const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null)
  const [timeRange, setTimeRange] = useState<TimeRange>('12months')

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
      notation: amount >= 1000000 ? 'compact' : 'standard'
    }).format(amount)
  }

  const formatPercentage = (value: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }).format(value) + '%'
  }


  // Filter financial data based on selections
  const filteredFinancialData = useMemo(() => {
    if (selectedCustomer) {
      return financial.filter(f => f.customerId === selectedCustomer)
    }
    return financial
  }, [financial, selectedCustomer])

  // Calculate financial overview
  const financialOverview = useMemo(() => {
    const totalRevenue = filteredFinancialData.reduce((sum, f) => 
      sum + f.revenueHistory.reduce((s, h) => s + h.revenue, 0), 0
    )
    const totalProfit = filteredFinancialData.reduce((sum, f) => 
      sum + f.revenueHistory.reduce((s, h) => s + h.profit, 0), 0
    )
    const totalCosts = filteredFinancialData.reduce((sum, f) => 
      sum + f.costs.total * f.revenueHistory.length, 0
    )
    const avgMargin = totalRevenue > 0 ? (totalProfit / totalRevenue) * 100 : 0
    const totalOutstanding = filteredFinancialData.reduce((sum, f) => sum + f.outstandingBalance, 0)
    const avgCreditUtilization = filteredFinancialData.reduce((sum, f) => 
      sum + f.creditUtilization, 0
    ) / (filteredFinancialData.length || 1) * 100

    return {
      totalRevenue,
      totalProfit,
      totalCosts,
      avgMargin,
      totalOutstanding,
      avgCreditUtilization,
      customersWithDebt: filteredFinancialData.filter(f => f.outstandingBalance > 0).length,
      avgDaysToPayment: filteredFinancialData.reduce((sum, f) => 
        sum + f.paymentBehavior.avgDaysToPayment, 0
      ) / (filteredFinancialData.length || 1)
    }
  }, [filteredFinancialData])

  // Get revenue trends
  const revenueTrends = useMemo(() => {
    const monthsToInclude = timeRange === '3months' ? 3 : timeRange === '6months' ? 6 : 12
    const trends: Record<string, { revenue: number, profit: number, customers: number }> = {}

    filteredFinancialData.forEach(f => {
      const recentHistory = f.revenueHistory.slice(-monthsToInclude)
      recentHistory.forEach(h => {
        if (!trends[h.month]) {
          trends[h.month] = { revenue: 0, profit: 0, customers: 0 }
        }
        trends[h.month].revenue += h.revenue
        trends[h.month].profit += h.profit
        trends[h.month].customers++
      })
    })

    return Object.entries(trends)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, data]) => ({ month, ...data }))
  }, [filteredFinancialData, timeRange])

  // Calculate cost breakdown
  const costBreakdown = useMemo(() => {
    const breakdown = {
      infrastructure: 0,
      support: 0,
      sales: 0
    }

    filteredFinancialData.forEach(f => {
      breakdown.infrastructure += f.costs.infrastructure
      breakdown.support += f.costs.support
      breakdown.sales += f.costs.sales
    })

    const total = breakdown.infrastructure + breakdown.support + breakdown.sales

    return {
      data: [
        { category: 'infrastructure', amount: breakdown.infrastructure, percentage: (breakdown.infrastructure / total) * 100 },
        { category: 'support', amount: breakdown.support, percentage: (breakdown.support / total) * 100 },
        { category: 'sales', amount: breakdown.sales, percentage: (breakdown.sales / total) * 100 }
      ],
      total
    }
  }, [filteredFinancialData])

  // Get payment behavior insights
  const paymentInsights = useMemo(() => {
    const paymentMethods: Record<string, number> = {}
    let totalLatePayments = 0
    let customersWithLatePayments = 0

    filteredFinancialData.forEach(f => {
      const method = f.paymentBehavior.preferredPaymentMethod
      paymentMethods[method] = (paymentMethods[method] || 0) + 1
      
      if (f.paymentBehavior.latePaymentRate > 0) {
        customersWithLatePayments++
        totalLatePayments += f.paymentBehavior.latePaymentRate
      }
    })

    return {
      paymentMethods: Object.entries(paymentMethods).map(([method, count]) => ({
        method,
        count,
        percentage: (count / (filteredFinancialData.length || 1)) * 100
      })),
      avgLatePaymentRate: totalLatePayments / (customersWithLatePayments || 1) * 100,
      customersWithLatePayments
    }
  }, [filteredFinancialData])

  // Render overview
  const renderOverview = () => {
    return (
      <div className="space-y-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <DollarSign className="text-green-600" size={24} />
              <TrendingUp className="text-green-600" size={16} />
            </div>
            <p className="text-sm text-green-700">{t('topCustomers.financial.totalRevenue')}</p>
            <p className="text-2xl font-bold text-green-900">
              {formatCurrency(financialOverview.totalRevenue)}
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <Calculator className="text-blue-600" size={24} />
              <span className="text-sm font-medium text-blue-600">
                {formatPercentage(financialOverview.avgMargin)}
              </span>
            </div>
            <p className="text-sm text-blue-700">{t('topCustomers.financial.totalProfit')}</p>
            <p className="text-2xl font-bold text-blue-900">
              {formatCurrency(financialOverview.totalProfit)}
            </p>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <BarChart3 className="text-purple-600" size={24} />
              <TrendingDown className="text-purple-600" size={16} />
            </div>
            <p className="text-sm text-purple-700">{t('topCustomers.financial.totalCosts')}</p>
            <p className="text-2xl font-bold text-purple-900">
              {formatCurrency(financialOverview.totalCosts)}
            </p>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <CreditCard className="text-amber-600" size={24} />
              {financialOverview.totalOutstanding > 0 && (
                <AlertTriangle className="text-amber-600" size={16} />
              )}
            </div>
            <p className="text-sm text-amber-700">{t('topCustomers.financial.outstanding')}</p>
            <p className="text-2xl font-bold text-amber-900">
              {formatCurrency(financialOverview.totalOutstanding)}
            </p>
          </div>
        </div>

        {/* Revenue vs Cost Chart */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {t('topCustomers.financial.revenueVsCost')}
          </h3>
          <div className="space-y-4">
            {revenueTrends.map((trend) => {
              const margin = trend.revenue > 0 ? (trend.profit / trend.revenue) * 100 : 0
              
              return (
                <div key={trend.month} className="flex items-center gap-4">
                  <div className="w-20 text-sm text-gray-600">
                    {new Date(trend.month).toLocaleDateString(isRTL ? 'fa-IR' : 'en-US', { 
                      month: 'short',
                      year: '2-digit'
                    })}
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between mb-1">
                      <span className="text-xs text-gray-600">{t('topCustomers.financial.revenue')}</span>
                      <span className="text-sm font-medium">{formatCurrency(trend.revenue)}</span>
                    </div>
                    <div className="relative">
                      <div className="w-full bg-gray-200 rounded-full h-6">
                        <div 
                          className="bg-green-500 h-6 rounded-full relative"
                          style={{ width: '100%' }}
                        >
                          <div 
                            className="absolute right-0 top-0 h-6 bg-red-500 rounded-r-full"
                            style={{ width: `${100 - margin}%` }}
                          />
                        </div>
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-xs font-medium text-white">
                          {formatPercentage(margin)} {t('topCustomers.financial.margin')}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="w-24 text-right">
                    <p className="text-sm font-medium text-green-600">
                      {formatCurrency(trend.profit)}
                    </p>
                    <p className="text-xs text-gray-600">{t('topCustomers.financial.profit')}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Quick Insights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="text-gray-600" size={20} />
              <p className="font-medium text-gray-900">{t('topCustomers.financial.avgPaymentTime')}</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {financialOverview.avgDaysToPayment.toFixed(0)} {t('topCustomers.financial.days')}
            </p>
            <p className="text-sm text-gray-600 mt-1">
              {financialOverview.avgDaysToPayment <= 15 
                ? t('topCustomers.financial.excellentPayers')
                : financialOverview.avgDaysToPayment <= 30
                ? t('topCustomers.financial.goodPayers')
                : t('topCustomers.financial.slowPayers')
              }
            </p>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <CreditCard className="text-gray-600" size={20} />
              <p className="font-medium text-gray-900">{t('topCustomers.financial.creditUtilization')}</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {formatPercentage(financialOverview.avgCreditUtilization)}
            </p>
            <p className="text-sm text-gray-600 mt-1">
              {financialOverview.customersWithDebt} {t('topCustomers.financial.customersWithBalance')}
            </p>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="text-gray-600" size={20} />
              <p className="font-medium text-gray-900">{t('topCustomers.financial.paymentRisk')}</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {paymentInsights.customersWithLatePayments}
            </p>
            <p className="text-sm text-gray-600 mt-1">
              {t('topCustomers.financial.customersWithLatePayments')}
            </p>
          </div>
        </div>
      </div>
    )
  }

  // Render revenue analysis
  const renderRevenueAnalysis = () => {
    const topRevenueCustomers = [...filteredFinancialData]
      .sort((a, b) => {
        const aRevenue = a.revenueHistory.reduce((sum, h) => sum + h.revenue, 0)
        const bRevenue = b.revenueHistory.reduce((sum, h) => sum + h.revenue, 0)
        return bRevenue - aRevenue
      })
      .slice(0, 10)

    return (
      <div className="space-y-6">
        {/* Revenue Trends Chart */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {t('topCustomers.financial.revenueTrends')}
          </h3>
          <div className="relative h-64">
            <div className="absolute inset-0 flex items-end justify-between gap-2">
              {revenueTrends.map((trend) => {
                const maxRevenue = Math.max(...revenueTrends.map(t => t.revenue))
                const height = (trend.revenue / maxRevenue) * 100
                
                return (
                  <div key={trend.month} className="flex-1 flex flex-col items-center">
                    <div className="w-full bg-blue-500 rounded-t-lg transition-all duration-500 hover:bg-blue-600"
                      style={{ height: `${height}%` }}
                    >
                      <div className="text-xs text-white text-center py-1">
                        {formatCurrency(trend.revenue)}
                      </div>
                    </div>
                    <p className="text-xs text-gray-600 mt-2 -rotate-45 origin-left">
                      {new Date(trend.month).toLocaleDateString(isRTL ? 'fa-IR' : 'en-US', { 
                        month: 'short'
                      })}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Top Revenue Customers */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {t('topCustomers.financial.topRevenueCustomers')}
          </h3>
          <div className="space-y-3">
            {topRevenueCustomers.map((financialData, index) => {
              const customer = customers.find(c => c.id === financialData.customerId)
              const totalRevenue = financialData.revenueHistory.reduce((sum, h) => sum + h.revenue, 0)
              const metric = metrics.find(m => m.customerId === financialData.customerId)
              
              return (
                <div key={financialData.customerId} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-500 w-6">
                      {index + 1}.
                    </span>
                    {customer && (
                      <img
                        src={customer.logo}
                        alt={customer.name}
                        className="w-8 h-8 rounded"
                      />
                    )}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {customer?.name || 'Unknown'}
                      </p>
                      <p className="text-xs text-gray-600">
                        {metric && (
                          <span className={metric.growthRate12Months > 0 ? 'text-green-600' : 'text-red-600'}>
                            {metric.growthRate12Months > 0 ? '+' : ''}{metric.growthRate12Months.toFixed(1)}% YoY
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900">
                      {formatCurrency(totalRevenue)}
                    </p>
                    <p className="text-xs text-gray-600">
                      {formatCurrency(totalRevenue / financialData.revenueHistory.length)}/mo
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  // Render cost analysis
  const renderCostAnalysis = () => {
    return (
      <div className="space-y-6">
        {/* Cost Breakdown Pie Chart */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {t('topCustomers.financial.costBreakdown')}
          </h3>
          
          {/* Simple Pie Chart Representation */}
          <div className="flex items-center justify-center mb-6">
            <div className="relative w-48 h-48">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-blue-600"></div>
              <div 
                className="absolute inset-0 rounded-full bg-gradient-to-r from-green-500 to-green-600"
                style={{
                  clipPath: `polygon(50% 50%, 100% 0, 100% ${costBreakdown.data[0].percentage}%)`
                }}
              ></div>
              <div 
                className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-purple-600"
                style={{
                  clipPath: `polygon(50% 50%, 100% ${costBreakdown.data[0].percentage}%, 100% ${costBreakdown.data[0].percentage + costBreakdown.data[1].percentage}%)`
                }}
              ></div>
              <div className="absolute inset-4 rounded-full bg-white flex items-center justify-center">
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">
                    {formatCurrency(costBreakdown.total)}
                  </p>
                  <p className="text-xs text-gray-600">{t('topCustomers.financial.totalCosts')}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Cost Categories */}
          <div className="space-y-3">
            {costBreakdown.data.map((item) => {
              const colors = {
                infrastructure: 'bg-blue-500',
                support: 'bg-green-500',
                sales: 'bg-purple-500'
              }
              
              return (
                <div key={item.category} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded ${colors[item.category as keyof typeof colors]}`}></div>
                    <span className="text-sm font-medium text-gray-900">
                      {t(`topCustomers.financial.costs.${item.category}`)}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-600">
                      {formatPercentage(item.percentage)}
                    </span>
                    <span className="text-sm font-semibold text-gray-900 w-24 text-right">
                      {formatCurrency(item.amount)}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Cost Efficiency Analysis */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {t('topCustomers.financial.costEfficiency')}
          </h3>
          
          <div className="space-y-4">
            {filteredFinancialData.slice(0, 10).map((financialData) => {
              const customer = customers.find(c => c.id === financialData.customerId)
              const revenue = financialData.revenueHistory.reduce((sum, h) => sum + h.revenue, 0) / 
                financialData.revenueHistory.length
              const costRatio = (financialData.costs.total / revenue) * 100
              
              return (
                <div key={financialData.customerId} className="flex items-center gap-4">
                  <div className="flex items-center gap-3 flex-1">
                    {customer && (
                      <img
                        src={customer.logo}
                        alt={customer.name}
                        className="w-6 h-6 rounded"
                      />
                    )}
                    <span className="text-sm text-gray-900">
                      {customer?.name || 'Unknown'}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="relative">
                      <div className="w-full bg-gray-200 rounded-full h-4">
                        <div 
                          className={`h-4 rounded-full ${
                            costRatio > 70 ? 'bg-red-500' :
                            costRatio > 50 ? 'bg-amber-500' :
                            'bg-green-500'
                          }`}
                          style={{ width: `${Math.min(costRatio, 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="w-20 text-right">
                    <span className={`text-sm font-medium ${
                      costRatio > 70 ? 'text-red-600' :
                      costRatio > 50 ? 'text-amber-600' :
                      'text-green-600'
                    }`}>
                      {formatPercentage(costRatio)}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  // Render payment behavior
  const renderPaymentBehavior = () => {
    return (
      <div className="space-y-6">
        {/* Payment Methods Distribution */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {t('topCustomers.financial.paymentMethods')}
          </h3>
          <div className="space-y-3">
            {paymentInsights.paymentMethods.map((method) => (
              <div key={method.method} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CreditCard className="text-gray-600" size={20} />
                  <span className="text-sm font-medium text-gray-900">
                    {method.method}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full"
                      style={{ width: `${method.percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-600 w-12 text-right">
                    {method.count}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Behavior Details */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {t('topCustomers.financial.paymentBehavior')}
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700">
                    {t('topCustomers.financial.customer')}
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-700">
                    {t('topCustomers.financial.avgPaymentTime')}
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-700">
                    {t('topCustomers.financial.latePaymentRate')}
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-700">
                    {t('topCustomers.financial.outstanding')}
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-700">
                    {t('topCustomers.financial.creditLimit')}
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-700">
                    {t('topCustomers.financial.creditUsed')}
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredFinancialData.map((financialData) => {
                  const customer = customers.find(c => c.id === financialData.customerId)
                  
                  return (
                    <tr key={financialData.customerId} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          {customer && (
                            <img
                              src={customer.logo}
                              alt={customer.name}
                              className="w-6 h-6 rounded"
                            />
                          )}
                          <span className="text-sm text-gray-900">
                            {customer?.name || 'Unknown'}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className={`text-sm font-medium ${
                          financialData.paymentBehavior.avgDaysToPayment <= 15 ? 'text-green-600' :
                          financialData.paymentBehavior.avgDaysToPayment <= 30 ? 'text-blue-600' :
                          'text-red-600'
                        }`}>
                          {financialData.paymentBehavior.avgDaysToPayment} days
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className={`text-sm ${
                          financialData.paymentBehavior.latePaymentRate > 0.1 ? 'text-red-600' :
                          financialData.paymentBehavior.latePaymentRate > 0 ? 'text-amber-600' :
                          'text-green-600'
                        }`}>
                          {formatPercentage(financialData.paymentBehavior.latePaymentRate * 100)}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className={`text-sm font-medium ${
                          financialData.outstandingBalance > 0 ? 'text-red-600' : 'text-gray-900'
                        }`}>
                          {formatCurrency(financialData.outstandingBalance)}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className="text-sm text-gray-900">
                          {formatCurrency(financialData.creditLimit)}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${
                                financialData.creditUtilization > 0.8 ? 'bg-red-500' :
                                financialData.creditUtilization > 0.5 ? 'bg-amber-500' :
                                'bg-green-500'
                              }`}
                              style={{ width: `${financialData.creditUtilization * 100}%` }}
                            />
                          </div>
                          <span className="text-xs text-gray-600">
                            {formatPercentage(financialData.creditUtilization * 100)}
                          </span>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Late Payment Alert */}
        {paymentInsights.customersWithLatePayments > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="text-amber-600" size={24} />
              <div>
                <p className="font-medium text-amber-900">
                  {t('topCustomers.financial.latePaymentAlert', { 
                    count: paymentInsights.customersWithLatePayments 
                  })}
                </p>
                <p className="text-sm text-amber-700 mt-1">
                  {t('topCustomers.financial.avgLateRate', {
                    rate: formatPercentage(paymentInsights.avgLatePaymentRate)
                  })}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="animate-pulse" data-testid="loading-skeleton">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-6"></div>
          <div className="h-96 bg-gray-200 rounded"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <DollarSign className="text-blue-600" size={20} />
          {t('topCustomers.financial.title')}
        </h2>
        
        <div className="flex items-center gap-4">
          {/* Customer Selector */}
          <select
            value={selectedCustomer || ''}
            onChange={(e) => setSelectedCustomer(e.target.value || null)}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">{t('topCustomers.financial.allCustomers')}</option>
            {customers.map(customer => (
              <option key={customer.id} value={customer.id}>
                {customer.name}
              </option>
            ))}
          </select>
          
          {/* Time Range Selector */}
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as TimeRange)}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="3months">{t('topCustomers.financial.last3Months')}</option>
            <option value="6months">{t('topCustomers.financial.last6Months')}</option>
            <option value="12months">{t('topCustomers.financial.last12Months')}</option>
          </select>
          
          {/* View Mode Selector */}
          <select
            value={viewMode}
            onChange={(e) => setViewMode(e.target.value as ViewMode)}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="overview">{t('topCustomers.financial.overviewView')}</option>
            <option value="revenue">{t('topCustomers.financial.revenueView')}</option>
            <option value="costs">{t('topCustomers.financial.costsView')}</option>
            <option value="payment">{t('topCustomers.financial.paymentView')}</option>
          </select>
          
          {/* Export Button */}
          <button className="p-2 text-gray-600 hover:text-gray-900">
            <Download size={16} />
          </button>
        </div>
      </div>

      {/* View Content */}
      {viewMode === 'overview' && renderOverview()}
      {viewMode === 'revenue' && renderRevenueAnalysis()}
      {viewMode === 'costs' && renderCostAnalysis()}
      {viewMode === 'payment' && renderPaymentBehavior()}

      {/* Info Footer */}
      <div className="mt-6 pt-6 border-t border-gray-200 flex items-start gap-2">
        <Info className="text-gray-400 mt-0.5" size={16} />
        <p className="text-xs text-gray-600">
          {t('topCustomers.financial.infoMessage')}
        </p>
      </div>
    </div>
  )
}

export default FinancialPerformanceDeepDive
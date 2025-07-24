import React, { useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign,
  Download,
  ChevronDown,
  ChevronUp,
  Info,
  Minus
} from 'lucide-react'
import { Customer, CustomerMetrics } from '../../services/mockTopCustomersData'
import { dataAttrs } from '../../utils/dataAttributes'

interface CustomerValueMetricsGridProps {
  customers: Customer[]
  metrics: CustomerMetrics[]
  isLoading: boolean
}

type SortColumn = 'name' | 'mrr' | 'ltv' | 'arps' | 'payment' | 'growth3' | 'growth6' | 'growth12' | 'margin'
type SortDirection = 'asc' | 'desc'

const CustomerValueMetricsGrid = ({ customers, metrics, isLoading }: CustomerValueMetricsGridProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'
  const [sortColumn, setSortColumn] = useState<SortColumn>('mrr')
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc')
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set())
  const [searchTerm, setSearchTerm] = useState('')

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
    const formatted = new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }).format(Math.abs(value))
    
    return `${value >= 0 ? '+' : '-'}${formatted}%`
  }

  const formatScore = (score: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(score)
  }

  const getGrowthColor = (growth: number) => {
    if (growth > 10) return 'text-green-600'
    if (growth > 0) return 'text-green-500'
    if (growth === 0) return 'text-gray-500'
    if (growth > -10) return 'text-orange-500'
    return 'text-red-600'
  }

  const getMarginColor = (_margin: number, vsAverage: number) => {
    if (vsAverage > 5) return 'text-green-600 bg-green-50'
    if (vsAverage > 0) return 'text-blue-600 bg-blue-50'
    if (vsAverage > -5) return 'text-gray-600 bg-gray-50'
    return 'text-red-600 bg-red-50'
  }

  const renderTrendSparkline = (trend: number[]) => {
    const max = Math.max(...trend)
    const min = Math.min(...trend)
    const range = max - min || 1
    
    return (
      <svg width="60" height="20" className="inline-block">
        <polyline
          fill="none"
          stroke="#3b82f6"
          strokeWidth="1.5"
          points={trend.map((value, index) => {
            const x = (index / (trend.length - 1)) * 58 + 1
            const y = 18 - ((value - min) / range) * 16 + 1
            return `${x},${y}`
          }).join(' ')}
        />
        {/* Dots for data points */}
        {trend.map((value, index) => {
          const x = (index / (trend.length - 1)) * 58 + 1
          const y = 18 - ((value - min) / range) * 16 + 1
          return (
            <circle
              key={index}
              cx={x}
              cy={y}
              r="1.5"
              fill="#3b82f6"
              className="opacity-60"
            />
          )
        })}
      </svg>
    )
  }

  // Combine and filter data
  const combinedData = useMemo(() => {
    return customers
      .map(customer => {
        const metric = metrics.find(m => m.customerId === customer.id)
        return { customer, metric }
      })
      .filter(({ customer }) => 
        customer.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
  }, [customers, metrics, searchTerm])

  // Sort data
  const sortedData = useMemo(() => {
    return [...combinedData].sort((a, b) => {
      let aValue: string | number = 0
      let bValue: string | number = 0

      switch (sortColumn) {
        case 'name':
          aValue = a.customer.name.toLowerCase()
          bValue = b.customer.name.toLowerCase()
          break
        case 'mrr':
          aValue = a.metric?.monthlyRecurringRevenue || 0
          bValue = b.metric?.monthlyRecurringRevenue || 0
          break
        case 'ltv':
          aValue = a.metric?.lifetimeValue || 0
          bValue = b.metric?.lifetimeValue || 0
          break
        case 'arps':
          aValue = a.metric?.averageRevenuePerService || 0
          bValue = b.metric?.averageRevenuePerService || 0
          break
        case 'payment':
          aValue = a.metric?.paymentReliabilityScore || 0
          bValue = b.metric?.paymentReliabilityScore || 0
          break
        case 'growth3':
          aValue = a.metric?.growthRate3Months || 0
          bValue = b.metric?.growthRate3Months || 0
          break
        case 'growth6':
          aValue = a.metric?.growthRate6Months || 0
          bValue = b.metric?.growthRate6Months || 0
          break
        case 'growth12':
          aValue = a.metric?.growthRate12Months || 0
          bValue = b.metric?.growthRate12Months || 0
          break
        case 'margin':
          aValue = a.metric?.profitMargin || 0
          bValue = b.metric?.profitMargin || 0
          break
      }

      if (sortColumn === 'name') {
        return sortDirection === 'asc' 
          ? (aValue as string).localeCompare(bValue as string)
          : (bValue as string).localeCompare(aValue as string)
      }

      return sortDirection === 'asc' ? (aValue as number) - (bValue as number) : (bValue as number) - (aValue as number)
    })
  }, [combinedData, sortColumn, sortDirection])

  const handleSort = (column: SortColumn) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortColumn(column)
      setSortDirection('desc')
    }
  }

  const toggleRowExpansion = (customerId: string) => {
    const newExpanded = new Set(expandedRows)
    if (newExpanded.has(customerId)) {
      newExpanded.delete(customerId)
    } else {
      newExpanded.add(customerId)
    }
    setExpandedRows(newExpanded)
  }

  const exportToExcel = () => {
    console.log('Exporting to Excel...', sortedData)
    // In real implementation, this would generate and download an Excel file
  }

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="animate-pulse" data-testid="loading-spinner">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-6"></div>
          <div className="h-96 bg-gray-200 rounded"></div>
        </div>
      </div>
    )
  }

  const SortIcon = ({ column }: { column: SortColumn }) => {
    if (sortColumn !== column) return <ChevronDown size={14} className="text-gray-400" />
    return sortDirection === 'asc' 
      ? <ChevronUp size={14} className="text-blue-600" />
      : <ChevronDown size={14} className="text-blue-600" />
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6" {...dataAttrs({ component: 'customer-value-metrics-grid', section: 'metrics-grid' })}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6" {...dataAttrs({ subsection: 'header' })}>
        <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <DollarSign className="text-blue-600" size={20} />
          {t('topCustomers.metrics.title')}
        </h2>
        
        <div className="flex items-center gap-4">
          {/* Search */}
          <input
            {...dataAttrs({ element: 'search-input', field: 'customer-search' })}
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t('topCustomers.metrics.search')}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          
          {/* Export */}
          <button
            {...dataAttrs({ element: 'export-button', action: 'export-excel' })}
            onClick={exportToExcel}
            className="px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 flex items-center gap-1"
          >
            <Download size={14} />
            {t('topCustomers.metrics.export')}
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="overflow-x-auto" {...dataAttrs({ subsection: 'table-container' })}>
        <table className="w-full" {...dataAttrs({ list: 'customer-metrics' })}>
          <thead>
            <tr className="border-b border-gray-200">
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center gap-1 text-xs font-medium text-gray-700 hover:text-gray-900"
                >
                  {t('topCustomers.metrics.customer')}
                  <SortIcon column="name" />
                </button>
              </th>
              <th className="px-4 py-3 text-right">
                <button
                  onClick={() => handleSort('mrr')}
                  className="flex items-center gap-1 text-xs font-medium text-gray-700 hover:text-gray-900 ml-auto"
                >
                  {t('topCustomers.metrics.mrr')}
                  <SortIcon column="mrr" />
                </button>
              </th>
              <th className="px-4 py-3 text-right">
                <button
                  onClick={() => handleSort('ltv')}
                  className="flex items-center gap-1 text-xs font-medium text-gray-700 hover:text-gray-900 ml-auto"
                >
                  {t('topCustomers.metrics.ltv')}
                  <SortIcon column="ltv" />
                </button>
              </th>
              <th className="px-4 py-3 text-right">
                <button
                  onClick={() => handleSort('arps')}
                  className="flex items-center gap-1 text-xs font-medium text-gray-700 hover:text-gray-900 ml-auto"
                >
                  {t('topCustomers.metrics.arps')}
                  <SortIcon column="arps" />
                </button>
              </th>
              <th className="px-4 py-3 text-right">
                <button
                  onClick={() => handleSort('payment')}
                  className="flex items-center gap-1 text-xs font-medium text-gray-700 hover:text-gray-900 ml-auto"
                >
                  {t('topCustomers.metrics.paymentScore')}
                  <SortIcon column="payment" />
                </button>
              </th>
              <th className="px-4 py-3 text-center">
                <div className="text-xs font-medium text-gray-700">{t('topCustomers.metrics.growth')}</div>
                <div className="flex justify-center gap-4 mt-1">
                  <button
                    onClick={() => handleSort('growth3')}
                    className="flex items-center gap-1 text-xs text-gray-600 hover:text-gray-900"
                  >
                    3M
                    <SortIcon column="growth3" />
                  </button>
                  <button
                    onClick={() => handleSort('growth6')}
                    className="flex items-center gap-1 text-xs text-gray-600 hover:text-gray-900"
                  >
                    6M
                    <SortIcon column="growth6" />
                  </button>
                  <button
                    onClick={() => handleSort('growth12')}
                    className="flex items-center gap-1 text-xs text-gray-600 hover:text-gray-900"
                  >
                    12M
                    <SortIcon column="growth12" />
                  </button>
                </div>
              </th>
              <th className="px-4 py-3 text-right">
                <button
                  onClick={() => handleSort('margin')}
                  className="flex items-center gap-1 text-xs font-medium text-gray-700 hover:text-gray-900 ml-auto"
                >
                  {t('topCustomers.metrics.margin')}
                  <SortIcon column="margin" />
                </button>
              </th>
              <th className="px-4 py-3 text-center">
                <div className="text-xs font-medium text-gray-700">{t('topCustomers.metrics.trend')}</div>
              </th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {sortedData.map(({ customer, metric }, index) => (
              <React.Fragment key={customer.id}>
                <tr 
                  {...dataAttrs({ 
                    listId: index.toString(), 
                    component: 'customer-row',
                    customerId: customer.id,
                    state: expandedRows.has(customer.id) ? 'expanded' : 'collapsed'
                  })}
                  className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                  onClick={() => toggleRowExpansion(customer.id)}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={customer.logo}
                        alt={customer.name}
                        className="w-8 h-8 rounded-lg object-cover"
                      />
                      <div>
                        <p className="text-sm font-medium text-gray-900" {...dataAttrs({ element: 'customer-name' })}>{customer.name}</p>
                        <p className="text-xs text-gray-600" {...dataAttrs({ element: 'customer-segment' })}>{t(`topCustomers.segments.${customer.segment}`)}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <p className="text-sm font-semibold text-gray-900" {...dataAttrs({ element: 'mrr-value' })}>
                      {metric ? formatCurrency(metric.monthlyRecurringRevenue) : '-'}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <p className="text-sm text-gray-900" {...dataAttrs({ element: 'ltv-value' })}>
                      {metric ? formatCurrency(metric.lifetimeValue) : '-'}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <p className="text-sm text-gray-900">
                      {metric ? formatCurrency(metric.averageRevenuePerService) : '-'}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <p className="text-sm font-medium text-gray-900">
                        {metric ? formatScore(metric.paymentReliabilityScore) : '-'}
                      </p>
                      {metric && metric.paymentReliabilityScore >= 90 && (
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-center gap-3">
                      {metric ? (
                        <>
                          <span className={`text-sm font-medium ${getGrowthColor(metric.growthRate3Months)}`}>
                            {formatPercentage(metric.growthRate3Months)}
                          </span>
                          <span className={`text-sm font-medium ${getGrowthColor(metric.growthRate6Months)}`}>
                            {formatPercentage(metric.growthRate6Months)}
                          </span>
                          <span className={`text-sm font-medium ${getGrowthColor(metric.growthRate12Months)}`}>
                            {formatPercentage(metric.growthRate12Months)}
                          </span>
                        </>
                      ) : (
                        <span className="text-sm text-gray-400">-</span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    {metric && (
                      <div className="flex items-center justify-end gap-2">
                        <span className="text-sm font-medium text-gray-900">
                          {formatPercentage(metric.profitMargin)}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded-full ${getMarginColor(metric.profitMargin, metric.vsCompanyAverage.profitMargin)}`}>
                          {metric.vsCompanyAverage.profitMargin > 0 ? '+' : ''}{metric.vsCompanyAverage.profitMargin.toFixed(1)}%
                        </span>
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {metric && metric.trend.length > 0 && renderTrendSparkline(metric.trend)}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      {...dataAttrs({ 
                        element: 'expand-toggle', 
                        action: expandedRows.has(customer.id) ? 'collapse' : 'expand' 
                      })}
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleRowExpansion(customer.id)
                      }}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      {expandedRows.has(customer.id) ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                  </td>
                </tr>
                
                {/* Expanded Row */}
                {expandedRows.has(customer.id) && metric && (
                  <tr className="border-b border-gray-200">
                    <td colSpan={9} className="px-4 py-4 bg-gray-50">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Comparison vs Company Average */}
                        <div>
                          <h4 className="text-sm font-medium text-gray-900 mb-3 flex items-center gap-1">
                            {t('topCustomers.metrics.vsAverage')}
                            <Info size={14} className="text-gray-400" />
                          </h4>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-gray-600">{t('topCustomers.metrics.revenue')}:</span>
                              <span className={`text-sm font-medium ${metric.vsCompanyAverage.revenue >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                {metric.vsCompanyAverage.revenue > 0 ? '+' : ''}{metric.vsCompanyAverage.revenue.toFixed(1)}%
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-gray-600">{t('topCustomers.metrics.margin')}:</span>
                              <span className={`text-sm font-medium ${metric.vsCompanyAverage.profitMargin >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                {metric.vsCompanyAverage.profitMargin > 0 ? '+' : ''}{metric.vsCompanyAverage.profitMargin.toFixed(1)}%
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-gray-600">{t('topCustomers.metrics.growth')}:</span>
                              <span className={`text-sm font-medium ${metric.vsCompanyAverage.growthRate >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                {metric.vsCompanyAverage.growthRate > 0 ? '+' : ''}{metric.vsCompanyAverage.growthRate.toFixed(1)}%
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Growth Trend Analysis */}
                        <div>
                          <h4 className="text-sm font-medium text-gray-900 mb-3">
                            {t('topCustomers.metrics.growthTrend')}
                          </h4>
                          <div className="flex items-center gap-2">
                            {metric.growthRate12Months > metric.growthRate6Months && metric.growthRate6Months > metric.growthRate3Months ? (
                              <>
                                <TrendingUp className="text-green-600" size={20} />
                                <span className="text-sm text-green-600">{t('topCustomers.metrics.accelerating')}</span>
                              </>
                            ) : metric.growthRate3Months < 0 && metric.growthRate6Months < 0 && metric.growthRate12Months < 0 ? (
                              <>
                                <TrendingDown className="text-red-600" size={20} />
                                <span className="text-sm text-red-600">{t('topCustomers.metrics.declining')}</span>
                              </>
                            ) : (
                              <>
                                <Minus className="text-gray-600" size={20} />
                                <span className="text-sm text-gray-600">{t('topCustomers.metrics.stable')}</span>
                              </>
                            )}
                          </div>
                        </div>

                        {/* Key Insights */}
                        <div>
                          <h4 className="text-sm font-medium text-gray-900 mb-3">
                            {t('topCustomers.metrics.insights')}
                          </h4>
                          <ul className="space-y-1 text-xs text-gray-600">
                            {metric.paymentReliabilityScore >= 95 && (
                              <li className="flex items-start gap-1">
                                <span className="text-green-600">•</span>
                                {t('topCustomers.metrics.excellentPayer')}
                              </li>
                            )}
                            {metric.profitMargin > 40 && (
                              <li className="flex items-start gap-1">
                                <span className="text-green-600">•</span>
                                {t('topCustomers.metrics.highMargin')}
                              </li>
                            )}
                            {metric.growthRate3Months > 20 && (
                              <li className="flex items-start gap-1">
                                <span className="text-blue-600">•</span>
                                {t('topCustomers.metrics.rapidGrowth')}
                              </li>
                            )}
                            {metric.lifetimeValue > metric.monthlyRecurringRevenue * 36 && (
                              <li className="flex items-start gap-1">
                                <span className="text-purple-600">•</span>
                                {t('topCustomers.metrics.highLTV')}
                              </li>
                            )}
                          </ul>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary Footer */}
      <div className="mt-6 pt-6 border-t border-gray-200 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        <div>
          <p className="text-sm text-gray-600">{t('topCustomers.metrics.totalMRR')}</p>
          <p className="text-xl font-bold text-gray-900">
            {formatCurrency(metrics.reduce((sum, m) => sum + m.monthlyRecurringRevenue, 0))}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-600">{t('topCustomers.metrics.avgLTV')}</p>
          <p className="text-xl font-bold text-gray-900">
            {formatCurrency(metrics.reduce((sum, m) => sum + m.lifetimeValue, 0) / metrics.length)}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-600">{t('topCustomers.metrics.avgGrowth')}</p>
          <p className="text-xl font-bold text-green-600">
            {formatPercentage(metrics.reduce((sum, m) => sum + m.growthRate12Months, 0) / metrics.length)}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-600">{t('topCustomers.metrics.avgMargin')}</p>
          <p className="text-xl font-bold text-blue-600">
            {formatPercentage(metrics.reduce((sum, m) => sum + m.profitMargin, 0) / metrics.length)}
          </p>
        </div>
      </div>
    </div>
  )
}

export default CustomerValueMetricsGrid
import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Filter,
  Download,
  RefreshCw,
  DollarSign,
  AlertCircle
} from 'lucide-react'
import {
  fetchTotalRevenueData,
  TotalRevenueData,
  RevenuePeriod,
  RevenueFilters
} from '../services/mockTotalRevenueData'
import RevenueSummaryDashboard from '../components/revenue/RevenueSummaryDashboard'
import RevenueStreamBreakdown from '../components/revenue/RevenueStreamBreakdown'
import RevenueTrendAnalytics from '../components/revenue/RevenueTrendAnalytics'
import GeographicRevenueDistribution from '../components/revenue/GeographicRevenueDistribution'
import RevenueQualityMetrics from '../components/revenue/RevenueQualityMetrics'
import RealtimeRevenueMonitor from '../components/revenue/RealtimeRevenueMonitor'
import ComparativePerformanceAnalysis from '../components/revenue/ComparativePerformanceAnalysis'
import RevenueForecastingProjections from '../components/revenue/RevenueForecastingProjections'
import RevenueLeakageAnalysis from '../components/revenue/RevenueLeakageAnalysis'
import ExecutiveRevenueIntelligence from '../components/revenue/ExecutiveRevenueIntelligence'

const TotalRevenueDashboard = () => {
  const { t } = useTranslation()
  const [selectedPeriod, setSelectedPeriod] = useState<RevenuePeriod>('today')
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState<TotalRevenueData | null>(null)
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState<RevenueFilters>({
    dateRange: { start: '', end: '' },
    revenueStreams: [],
    regions: [],
    customerSegments: [],
    minAmount: 0,
    maxAmount: 0,
    comparisonPeriod: 'previous'
  })

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true)
      try {
        const revenueData = await fetchTotalRevenueData(selectedPeriod, filters)
        setData(revenueData)
      } catch (error) {
        console.error('Failed to load revenue data:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadData()
  }, [selectedPeriod, filters])

  const handlePeriodChange = (period: RevenuePeriod) => {
    setSelectedPeriod(period)
  }

  const handleFilterChange = (newFilters: Partial<RevenueFilters>) => {
    setFilters(prev => ({ ...prev, ...newFilters }))
  }

  const handleExport = () => {
    if (!data) return
    
    const jsonData = JSON.stringify(data, null, 2)
    const blob = new Blob([jsonData], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `total-revenue-${selectedPeriod}-${new Date().toISOString()}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleRefresh = () => {
    const loadData = async () => {
      setIsLoading(true)
      try {
        const revenueData = await fetchTotalRevenueData(selectedPeriod, filters)
        setData(revenueData)
      } catch (error) {
        console.error('Failed to refresh revenue data:', error)
      } finally {
        setIsLoading(false)
      }
    }
    loadData()
  }

  return (
    <div className="min-h-screen bg-bg-primary p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-text-primary flex items-center gap-2">
              <DollarSign className="w-8 h-8 text-primary" />
              {t('revenue.dashboard.title')}
            </h1>
            <p className="text-text-secondary mt-1">
              {t('revenue.dashboard.subtitle')}
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {/* Period Selector */}
            <select
              value={selectedPeriod}
              onChange={(e) => handlePeriodChange(e.target.value as RevenuePeriod)}
              className="px-4 py-2 bg-bg-secondary text-text-primary border border-border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="today">{t('revenue.periods.today')}</option>
              <option value="mtd">{t('revenue.periods.mtd')}</option>
              <option value="qtd">{t('revenue.periods.qtd')}</option>
              <option value="ytd">{t('revenue.periods.ytd')}</option>
              <option value="lastMonth">{t('revenue.periods.lastMonth')}</option>
              <option value="lastQuarter">{t('revenue.periods.lastQuarter')}</option>
              <option value="lastYear">{t('revenue.periods.lastYear')}</option>
            </select>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="px-4 py-2 bg-bg-secondary text-text-primary border border-border-primary rounded-lg hover:bg-bg-tertiary transition-colors flex items-center gap-2"
            >
              <Filter className="w-4 h-4" />
              {t('common.filters')}
            </button>

            {/* Refresh Button */}
            <button
              onClick={handleRefresh}
              disabled={isLoading}
              className="px-4 py-2 bg-bg-secondary text-text-primary border border-border-primary rounded-lg hover:bg-bg-tertiary transition-colors flex items-center gap-2 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              {t('common.refresh')}
            </button>

            {/* Export Button */}
            <button
              onClick={handleExport}
              disabled={!data}
              className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors flex items-center gap-2 disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              {t('common.export')}
            </button>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="bg-bg-secondary p-6 rounded-lg border border-border-primary animate-fadeIn">
            <h3 className="text-lg font-semibold text-text-primary mb-4">
              {t('revenue.filters.title')}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Date Range */}
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-1">
                  {t('revenue.filters.dateRange')}
                </label>
                <div className="flex gap-2">
                  <input
                    type="date"
                    value={filters.dateRange.start}
                    onChange={(e) => handleFilterChange({
                      dateRange: { ...filters.dateRange, start: e.target.value }
                    })}
                    className="flex-1 px-3 py-2 bg-bg-primary text-text-primary border border-border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <input
                    type="date"
                    value={filters.dateRange.end}
                    onChange={(e) => handleFilterChange({
                      dateRange: { ...filters.dateRange, end: e.target.value }
                    })}
                    className="flex-1 px-3 py-2 bg-bg-primary text-text-primary border border-border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              {/* Amount Range */}
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-1">
                  {t('revenue.filters.amountRange')}
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder={t('revenue.filters.min')}
                    value={filters.minAmount || ''}
                    onChange={(e) => handleFilterChange({
                      minAmount: parseInt(e.target.value) || 0
                    })}
                    className="flex-1 px-3 py-2 bg-bg-primary text-text-primary border border-border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <input
                    type="number"
                    placeholder={t('revenue.filters.max')}
                    value={filters.maxAmount || ''}
                    onChange={(e) => handleFilterChange({
                      maxAmount: parseInt(e.target.value) || 0
                    })}
                    className="flex-1 px-3 py-2 bg-bg-primary text-text-primary border border-border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              {/* Comparison Period */}
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-1">
                  {t('revenue.filters.comparisonPeriod')}
                </label>
                <select
                  value={filters.comparisonPeriod}
                  onChange={(e) => handleFilterChange({
                    comparisonPeriod: e.target.value as 'previous' | 'budget' | 'forecast'
                  })}
                  className="w-full px-3 py-2 bg-bg-primary text-text-primary border border-border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="previous">{t('revenue.filters.previousPeriod')}</option>
                  <option value="budget">{t('revenue.filters.budget')}</option>
                  <option value="forecast">{t('revenue.filters.forecast')}</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center items-center h-64">
            <RefreshCw className="w-8 h-8 text-primary animate-spin" />
          </div>
        )}

        {/* No Data State */}
        {!isLoading && !data && (
          <div className="text-center py-12">
            <AlertCircle className="w-12 h-12 text-text-secondary mx-auto mb-4" />
            <p className="text-text-secondary">{t('revenue.dashboard.noData')}</p>
          </div>
        )}

        {/* Main Content */}
        {!isLoading && data && (
          <div className="space-y-6">
            {/* Revenue Summary Dashboard */}
            <RevenueSummaryDashboard data={data.summary} isLoading={isLoading} />
            
            {/* Revenue Stream Breakdown */}
            <RevenueStreamBreakdown data={data.streams} isLoading={isLoading} />
            
            {/* Revenue Trend Analytics */}
            <RevenueTrendAnalytics data={data.trends} period={selectedPeriod} isLoading={isLoading} />
            
            {/* Geographic Revenue Distribution */}
            <GeographicRevenueDistribution data={data.geographic} isLoading={isLoading} />
            
            {/* Revenue Quality Metrics */}
            <RevenueQualityMetrics data={data.quality} isLoading={isLoading} />
            
            {/* Real-time Revenue Monitor */}
            <RealtimeRevenueMonitor transactions={data.realtimeTransactions} isLoading={isLoading} />
            
            {/* Comparative Performance Analysis */}
            <ComparativePerformanceAnalysis data={data.comparative} isLoading={isLoading} />
            
            {/* Revenue Forecasting & Projections */}
            <RevenueForecastingProjections data={data.forecast} isLoading={isLoading} />
            
            {/* Revenue Leakage Analysis */}
            <RevenueLeakageAnalysis data={data.leakage} isLoading={isLoading} />
            
            {/* Executive Revenue Intelligence */}
            <ExecutiveRevenueIntelligence data={data.insights} isLoading={isLoading} />
          </div>
        )}
      </div>
    </div>
  )
}

export default TotalRevenueDashboard
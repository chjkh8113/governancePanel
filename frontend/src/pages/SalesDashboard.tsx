import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Filter, TrendingUp, Download } from 'lucide-react'
import { fetchSalesData, SalesData } from '../services/mockSalesData'
import ServiceRevenueGrid from '../components/sales/ServiceRevenueGrid'
import RevenueContributionChart from '../components/sales/RevenueContributionChart'
import ServiceGrowthMatrix from '../components/sales/ServiceGrowthMatrix'
import MonthlyRevenueComparison from '../components/sales/MonthlyRevenueComparison'
import ServicePerformanceHeatmap from '../components/sales/ServicePerformanceHeatmap'
import PerformersPanel from '../components/sales/PerformersPanel'
import ServiceRevenueTrends from '../components/sales/ServiceRevenueTrends'
import RevenueQualityMetrics from '../components/sales/RevenueQualityMetrics'

const SalesDashboard = () => {
  const { t } = useTranslation()
  const [selectedPeriod, setSelectedPeriod] = useState('current')
  const [isLoading, setIsLoading] = useState(true)
  const [salesData, setSalesData] = useState<SalesData | null>(null)
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    serviceType: 'all',
    revenueRange: 'all',
    growthRate: 'all',
    dateRange: 'last30days'
  })

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true)
      try {
        const data = await fetchSalesData(selectedPeriod, filters)
        setSalesData(data)
      } catch (error) {
        console.error('Failed to load sales data:', error)
      } finally {
        setIsLoading(false)
      }
    }
    
    loadData()
  }, [selectedPeriod, filters])

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div className="min-w-0 flex-1">
          <h1 className="text-xl sm:text-2xl font-bold text-text-primary flex items-center gap-2">
            <TrendingUp className="text-blue-600 flex-shrink-0" size={24} />
            <span className="truncate">{t('sales.dashboard.title')}</span>
          </h1>
          <p className="text-text-secondary mt-1 text-sm sm:text-base">
            {t('sales.dashboard.subtitle')}
          </p>
        </div>
        
        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 sm:px-4 py-2 border border-border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-interactive-focus bg-bg-primary text-text-primary text-sm sm:text-base min-w-0 flex-shrink-0"
          >
            <option value="current">{t('sales.periods.current')}</option>
            <option value="monthly">{t('sales.periods.monthly')}</option>
            <option value="quarterly">{t('sales.periods.quarterly')}</option>
            <option value="yearly">{t('sales.periods.yearly')}</option>
          </select>
          
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className={`p-3 transition-colors rounded-lg min-w-[44px] min-h-[44px] flex items-center justify-center ${
              showFilters ? 'text-interactive-primary bg-bg-accent' : 'text-text-secondary hover:text-text-primary hover:bg-bg-secondary'
            }`}
            aria-label={showFilters ? 'Hide filters' : 'Show filters'}
            title={showFilters ? 'Hide filters' : 'Show filters'}
          >
            <Filter size={20} />
          </button>

          <button 
            className="p-3 text-text-secondary hover:text-text-primary hover:bg-bg-secondary rounded-lg min-w-[44px] min-h-[44px] flex items-center justify-center transition-colors"
            aria-label="Download data"
            title="Download data"
          >
            <Download size={20} />
          </button>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-bg-secondary rounded-lg p-4 border border-border-primary">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                {t('sales.filters.serviceType')}
              </label>
              <select
                value={filters.serviceType}
                onChange={(e) => setFilters({ ...filters, serviceType: e.target.value })}
                className="w-full px-3 py-2 border border-border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-interactive-focus bg-bg-primary text-text-primary"
              >
                <option value="all">{t('sales.filters.allServices')}</option>
                <option value="vps">{t('sales.services.vps')}</option>
                <option value="storage">{t('sales.services.storage')}</option>
                <option value="networking">{t('sales.services.networking')}</option>
                <option value="backup">{t('sales.services.backup')}</option>
                <option value="managed">{t('sales.services.managed')}</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                {t('sales.filters.revenueRange')}
              </label>
              <select
                value={filters.revenueRange}
                onChange={(e) => setFilters({ ...filters, revenueRange: e.target.value })}
                className="w-full px-3 py-2 border border-border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-interactive-focus bg-bg-primary text-text-primary"
              >
                <option value="all">{t('sales.filters.allRanges')}</option>
                <option value="0-100k">{t('sales.filters.range0to100k')}</option>
                <option value="100k-500k">{t('sales.filters.range100kto500k')}</option>
                <option value="500k-1m">{t('sales.filters.range500kto1m')}</option>
                <option value="1m+">{t('sales.filters.range1mPlus')}</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                {t('sales.filters.growthRate')}
              </label>
              <select
                value={filters.growthRate}
                onChange={(e) => setFilters({ ...filters, growthRate: e.target.value })}
                className="w-full px-3 py-2 border border-border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-interactive-focus bg-bg-primary text-text-primary"
              >
                <option value="all">{t('sales.filters.allGrowth')}</option>
                <option value="negative">{t('sales.filters.declining')}</option>
                <option value="stable">{t('sales.filters.stable')}</option>
                <option value="growing">{t('sales.filters.growing')}</option>
                <option value="highGrowth">{t('sales.filters.highGrowth')}</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                {t('sales.filters.dateRange')}
              </label>
              <select
                value={filters.dateRange}
                onChange={(e) => setFilters({ ...filters, dateRange: e.target.value })}
                className="w-full px-3 py-2 border border-border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-interactive-focus bg-bg-primary text-text-primary"
              >
                <option value="last7days">{t('sales.filters.last7days')}</option>
                <option value="last30days">{t('sales.filters.last30days')}</option>
                <option value="last3months">{t('sales.filters.last3months')}</option>
                <option value="yearToDate">{t('sales.filters.yearToDate')}</option>
              </select>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-end mt-4 gap-2">
            <button
              onClick={() => setFilters({ 
                serviceType: 'all', 
                revenueRange: 'all', 
                growthRate: 'all',
                dateRange: 'last30days'
              })}
              className="px-4 py-2 text-sm text-text-secondary hover:text-text-primary hover:bg-bg-secondary rounded-lg transition-colors min-h-[44px] flex items-center justify-center border border-border-secondary"
            >
              {t('sales.filters.clearAll')}
            </button>
            <button
              onClick={() => console.log('Applying filters:', filters)}
              className="px-4 py-2 text-sm bg-interactive-primary text-white rounded-lg hover:bg-interactive-hover transition-colors min-h-[44px] flex items-center justify-center"
            >
              {t('sales.filters.apply')}
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="space-y-4 sm:space-y-6">
        {isLoading ? (
          <div className="space-y-4 sm:space-y-6">
            {/* Service Revenue Grid Skeleton */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-bg-secondary rounded-lg p-4 h-32">
                    <div className="h-4 bg-border-secondary rounded w-3/4 mb-2" />
                    <div className="h-6 bg-border-secondary rounded w-1/2 mb-2" />
                    <div className="h-3 bg-border-secondary rounded w-full" />
                  </div>
                </div>
              ))}
            </div>
            {/* Charts Skeleton */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {[1, 2].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-bg-secondary rounded-lg p-6 h-80">
                    <div className="h-6 bg-border-secondary rounded w-1/3 mb-4" />
                    <div className="h-full bg-border-primary rounded" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            {/* Service Revenue Performance Grid */}
            <ServiceRevenueGrid 
              data={salesData?.serviceRevenue || []}
              isLoading={isLoading}
            />
            
            {/* Revenue Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              {/* Revenue Contribution Chart */}
              <RevenueContributionChart
                data={salesData?.revenueContribution || []}
                isLoading={isLoading}
              />
              
              {/* Service Growth Matrix */}
              <ServiceGrowthMatrix
                data={salesData?.growthMatrix || []}
                isLoading={isLoading}
              />
            </div>
            
            {/* Monthly Revenue Comparison */}
            <MonthlyRevenueComparison
              data={salesData?.monthlyComparison || []}
              isLoading={isLoading}
            />
            
            {/* Service Performance Heatmap */}
            <ServicePerformanceHeatmap
              data={salesData?.performanceHeatmap || []}
              isLoading={isLoading}
            />
            
            {/* Top Performers & Underperformers */}
            <PerformersPanel
              topPerformers={salesData?.topPerformers || []}
              underPerformers={salesData?.underPerformers || []}
              isLoading={isLoading}
            />
            
            {/* Service Revenue Trends & Forecasting */}
            <ServiceRevenueTrends
              trendData={salesData?.revenueTrends || []}
              forecastData={salesData?.forecast || []}
              isLoading={isLoading}
            />
            
            {/* Revenue Quality Metrics */}
            <RevenueQualityMetrics
              metrics={salesData?.qualityMetrics || {
                revenuePerService: 0,
                grossMargin: 0,
                customerAcquisitionCost: 0,
                lifetimeValue: 0,
                priceElasticity: 0,
                discountImpact: 0,
                upsellOpportunities: 0,
                revenueAtRisk: 0,
                predictedChurn: 0,
                retentionROI: 0
              }}
              isLoading={isLoading}
            />
          </>
        )}
      </div>
    </div>
  )
}

export default SalesDashboard
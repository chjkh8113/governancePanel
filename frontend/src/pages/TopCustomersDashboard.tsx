import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Filter, Users, Download } from 'lucide-react'
import { fetchTopCustomersData, TopCustomersData } from '../services/mockTopCustomersData'
import { dataAttrs } from '../utils/dataAttributes'
import CustomerDashboardCards from '../components/customers/CustomerDashboardCards'
import CustomerValueMetricsGrid from '../components/customers/CustomerValueMetricsGrid'
import RevenueContributionAnalysis from '../components/customers/RevenueContributionAnalysis'
import CustomerHealthMonitoring from '../components/customers/CustomerHealthMonitoring'
import EngagementActivityTimeline from '../components/customers/EngagementActivityTimeline'
import ServicePortfolioOverview from '../components/customers/ServicePortfolioOverview'
import FinancialPerformanceDeepDive from '../components/customers/FinancialPerformanceDeepDive'
import StrategicAccountManagement from '../components/customers/StrategicAccountManagement'

const TopCustomersDashboard = () => {
  const { t } = useTranslation()
  const [selectedPeriod, setSelectedPeriod] = useState<'monthly' | 'annual'>('monthly')
  const [isLoading, setIsLoading] = useState(true)
  const [customersData, setCustomersData] = useState<TopCustomersData | null>(null)
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    customerSearch: '',
    revenueRange: 'all',
    serviceType: 'all',
    healthScore: 'all',
    segment: 'all',
    contractStatus: 'all',
    dateRange: 'last12months'
  })

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true)
      try {
        const data = await fetchTopCustomersData(selectedPeriod, filters)
        setCustomersData(data)
      } catch (error) {
        console.error('Failed to load top customers data:', error)
      } finally {
        setIsLoading(false)
      }
    }
    
    loadData()
  }, [selectedPeriod, filters])

  const handleExport = () => {
    if (!customersData) return

    // Prepare export data
    const exportData = {
      summary: {
        period: selectedPeriod,
        totalCustomers: customersData.summary.totalCustomers,
        totalRevenue: customersData.summary.totalRevenue,
        avgCustomerValue: customersData.summary.avgCustomerValue,
        top20PercentRevenue: customersData.summary.top20PercentRevenue,
        overallHealthScore: customersData.summary.overallHealthScore,
        exportDate: new Date().toISOString()
      },
      customers: customersData.customers.map(customer => {
        const metrics = customersData.metrics.find(m => m.customerId === customer.id)
        const health = customersData.health.find(h => h.customerId === customer.id)
        const contribution = customersData.revenueContribution.find(c => c.customerId === customer.id)
        
        return {
          id: customer.id,
          name: customer.name,
          segment: customer.segment,
          contractStatus: customer.contractStatus,
          monthlyRecurringRevenue: metrics?.monthlyRecurringRevenue || 0,
          annualRecurringRevenue: metrics?.annualRecurringRevenue || 0,
          lifetimeValue: metrics?.lifetimeValue || 0,
          healthScore: health?.overallScore || 0,
          healthCategory: health?.scoreCategory || 'unknown',
          revenueContribution: contribution?.percentage || 0,
          growthRate: metrics?.growthRate12Months || 0,
          profitMargin: metrics?.profitMargin || 0
        }
      })
    }

    // Create CSV content
    const csvHeaders = [
      'Customer ID', 'Customer Name', 'Segment', 'Contract Status',
      'Monthly Revenue', 'Annual Revenue', 'Lifetime Value',
      'Health Score', 'Health Category', 'Revenue Contribution %',
      'Growth Rate %', 'Profit Margin %'
    ]
    
    const csvRows = exportData.customers.map(customer => [
      customer.id,
      customer.name,
      customer.segment,
      customer.contractStatus,
      customer.monthlyRecurringRevenue,
      customer.annualRecurringRevenue,
      customer.lifetimeValue,
      customer.healthScore,
      customer.healthCategory,
      customer.revenueContribution,
      customer.growthRate,
      customer.profitMargin
    ])

    const csvContent = [
      csvHeaders.join(','),
      ...csvRows.map(row => row.join(','))
    ].join('\n')

    // Download CSV
    const csvBlob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const csvUrl = URL.createObjectURL(csvBlob)
    const csvLink = document.createElement('a')
    csvLink.href = csvUrl
    csvLink.download = `top-customers-${selectedPeriod}-${new Date().toISOString().split('T')[0]}.csv`
    csvLink.click()
    URL.revokeObjectURL(csvUrl)

    // Also download JSON for complete data
    const jsonBlob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' })
    const jsonUrl = URL.createObjectURL(jsonBlob)
    const jsonLink = document.createElement('a')
    jsonLink.href = jsonUrl
    jsonLink.download = `top-customers-${selectedPeriod}-${new Date().toISOString().split('T')[0]}.json`
    jsonLink.click()
    URL.revokeObjectURL(jsonUrl)
  }

  return (
    <div className="p-6 space-y-6" {...dataAttrs({ page: 'top-customers' })}>
      {/* Header */}
      <div className="flex justify-between items-center" {...dataAttrs({ section: 'header' })}>
        <div>
          <h1 className="text-2xl font-bold text-text-primary flex items-center gap-2">
            <Users className="text-blue-600" size={28} aria-hidden="true" />
            {t('topCustomers.dashboard.title')}
          </h1>
          <p className="text-text-secondary mt-1">
            {t('topCustomers.dashboard.subtitle')}
          </p>
        </div>
        
        {/* Actions */}
        <div className="flex items-center gap-4" {...dataAttrs({ subsection: 'actions' })}>
          {/* Period Toggle */}
          <div className="flex bg-bg-tertiary rounded-lg p-1" role="group" aria-label="Period selection" {...dataAttrs({ element: 'period-toggle' })}>
            <button
              {...dataAttrs({ action: 'select-period', state: 'monthly' })}
              onClick={() => setSelectedPeriod('monthly')}
              className={`px-4 py-2 text-sm rounded transition-colors ${
                selectedPeriod === 'monthly' 
                  ? 'bg-bg-primary text-text-primary shadow-sm' 
                  : 'text-text-secondary hover:text-text-primary'
              }`}
              aria-pressed={selectedPeriod === 'monthly'}
              aria-label="Show monthly data"
            >
              {t('topCustomers.periods.monthly')}
            </button>
            <button
              {...dataAttrs({ action: 'select-period', state: 'annual' })}
              onClick={() => setSelectedPeriod('annual')}
              className={`px-4 py-2 text-sm rounded transition-colors ${
                selectedPeriod === 'annual' 
                  ? 'bg-bg-primary text-text-primary shadow-sm' 
                  : 'text-text-secondary hover:text-text-primary'
              }`}
              aria-pressed={selectedPeriod === 'annual'}
              aria-label="Show annual data"
            >
              {t('topCustomers.periods.annual')}
            </button>
          </div>
          
          <button 
            {...dataAttrs({ element: 'filter-toggle', action: 'toggle-filters' })}
            onClick={() => setShowFilters(!showFilters)}
            className={`p-2 transition-colors ${
              showFilters ? 'text-interactive-primary bg-bg-accent' : 'text-text-secondary hover:text-text-primary'
            }`}
            title={t('topCustomers.filters.toggle')}
            aria-label="Toggle filters"
            aria-expanded={showFilters}
            aria-controls="filters-panel"
          >
            <Filter size={20} aria-hidden="true" />
          </button>

          <button 
            {...dataAttrs({ element: 'export-button', action: 'export-data' })}
            onClick={handleExport}
            className="p-2 text-text-secondary hover:text-text-primary"
            title="Export dashboard data"
            aria-label="Export dashboard data as CSV and JSON"
          >
            <Download size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div id="filters-panel" className="bg-bg-secondary rounded-lg p-4 mb-6 border border-border-primary" role="region" aria-label="Dashboard filters" {...dataAttrs({ section: 'filters-panel' })}>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {/* Customer Search */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                {t('topCustomers.filters.customerSearch')}
              </label>
              <input
                {...dataAttrs({ field: 'customer-search', element: 'input' })}
                type="text"
                value={filters.customerSearch}
                onChange={(e) => setFilters({ ...filters, customerSearch: e.target.value })}
                placeholder={t('topCustomers.filters.searchPlaceholder')}
                className="w-full px-3 py-2 border border-border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-interactive-focus bg-bg-primary text-text-primary"
              />
            </div>
            
            {/* Revenue Range */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                {t('topCustomers.filters.revenueRange')}
              </label>
              <select
                {...dataAttrs({ field: 'revenue-range', element: 'select' })}
                value={filters.revenueRange}
                onChange={(e) => setFilters({ ...filters, revenueRange: e.target.value })}
                className="w-full px-3 py-2 border border-border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-interactive-focus bg-bg-primary text-text-primary"
              >
                <option value="all">{t('topCustomers.filters.allRanges')}</option>
                <option value="0-10k">{t('topCustomers.filters.range0to10k')}</option>
                <option value="10k-50k">{t('topCustomers.filters.range10kto50k')}</option>
                <option value="50k-100k">{t('topCustomers.filters.range50kto100k')}</option>
                <option value="100k-500k">{t('topCustomers.filters.range100kto500k')}</option>
                <option value="500k+">{t('topCustomers.filters.range500kPlus')}</option>
              </select>
            </div>
            
            {/* Service Type */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                {t('topCustomers.filters.serviceType')}
              </label>
              <select
                {...dataAttrs({ field: 'service-type', element: 'select' })}
                value={filters.serviceType}
                onChange={(e) => setFilters({ ...filters, serviceType: e.target.value })}
                className="w-full px-3 py-2 border border-border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-interactive-focus bg-bg-primary text-text-primary"
              >
                <option value="all">{t('topCustomers.filters.allServices')}</option>
                <option value="vps">{t('topCustomers.services.vps')}</option>
                <option value="storage">{t('topCustomers.services.storage')}</option>
                <option value="networking">{t('topCustomers.services.networking')}</option>
                <option value="backup">{t('topCustomers.services.backup')}</option>
                <option value="managed">{t('topCustomers.services.managed')}</option>
              </select>
            </div>
            
            {/* Health Score */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                {t('topCustomers.filters.healthScore')}
              </label>
              <select
                value={filters.healthScore}
                onChange={(e) => setFilters({ ...filters, healthScore: e.target.value })}
                className="w-full px-3 py-2 border border-border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-interactive-focus bg-bg-primary text-text-primary"
              >
                <option value="all">{t('topCustomers.filters.allHealth')}</option>
                <option value="excellent">{t('topCustomers.filters.excellent')}</option>
                <option value="good">{t('topCustomers.filters.good')}</option>
                <option value="warning">{t('topCustomers.filters.warning')}</option>
                <option value="critical">{t('topCustomers.filters.critical')}</option>
              </select>
            </div>
            
            {/* Industry Segment */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                {t('topCustomers.filters.segment')}
              </label>
              <select
                value={filters.segment}
                onChange={(e) => setFilters({ ...filters, segment: e.target.value })}
                className="w-full px-3 py-2 border border-border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-interactive-focus bg-bg-primary text-text-primary"
              >
                <option value="all">{t('topCustomers.filters.allSegments')}</option>
                <option value="technology">{t('topCustomers.filters.technology')}</option>
                <option value="finance">{t('topCustomers.filters.finance')}</option>
                <option value="healthcare">{t('topCustomers.filters.healthcare')}</option>
                <option value="retail">{t('topCustomers.filters.retail')}</option>
                <option value="manufacturing">{t('topCustomers.filters.manufacturing')}</option>
              </select>
            </div>
            
            {/* Contract Status */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                {t('topCustomers.filters.contractStatus')}
              </label>
              <select
                value={filters.contractStatus}
                onChange={(e) => setFilters({ ...filters, contractStatus: e.target.value })}
                className="w-full px-3 py-2 border border-border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-interactive-focus bg-bg-primary text-text-primary"
              >
                <option value="all">{t('topCustomers.filters.allStatuses')}</option>
                <option value="active">{t('topCustomers.filters.active')}</option>
                <option value="expiring">{t('topCustomers.filters.expiring')}</option>
                <option value="renewal">{t('topCustomers.filters.renewal')}</option>
              </select>
            </div>
            
            {/* Date Range */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                {t('topCustomers.filters.dateRange')}
              </label>
              <select
                value={filters.dateRange}
                onChange={(e) => setFilters({ ...filters, dateRange: e.target.value })}
                className="w-full px-3 py-2 border border-border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-interactive-focus bg-bg-primary text-text-primary"
              >
                <option value="last30days">{t('topCustomers.filters.last30days')}</option>
                <option value="last3months">{t('topCustomers.filters.last3months')}</option>
                <option value="last6months">{t('topCustomers.filters.last6months')}</option>
                <option value="last12months">{t('topCustomers.filters.last12months')}</option>
              </select>
            </div>
          </div>
          
          <div className="flex justify-end mt-4 gap-2">
            <button
              onClick={() => setFilters({ 
                customerSearch: '',
                revenueRange: 'all',
                serviceType: 'all',
                healthScore: 'all',
                segment: 'all',
                contractStatus: 'all',
                dateRange: 'last12months'
              })}
              className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900"
            >
              {t('topCustomers.filters.clearAll')}
            </button>
            <button
              onClick={() => console.log('Applying filters:', filters)}
              className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              {t('topCustomers.filters.apply')}
            </button>
          </div>
        </div>
      )}

      {/* Main Content - Components will be added here */}
      <div className="space-y-6" {...dataAttrs({ section: 'main-content' })}>
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : customersData ? (
          <>
            {/* Key Customer Dashboard Cards */}
            <CustomerDashboardCards
              customers={customersData.customers}
              metrics={customersData.metrics}
              health={customersData.health}
              isLoading={isLoading}
              displayCount={12}
            />
            
            {/* Customer Value Metrics Grid */}
            <CustomerValueMetricsGrid
              customers={customersData.customers}
              metrics={customersData.metrics}
              isLoading={isLoading}
            />
            
            {/* Revenue Contribution Analysis */}
            <RevenueContributionAnalysis
              customers={customersData.customers}
              contributions={customersData.revenueContribution}
              isLoading={isLoading}
            />
            
            {/* Customer Health Monitoring */}
            <CustomerHealthMonitoring
              customers={customersData.customers}
              health={customersData.health}
              isLoading={isLoading}
            />
            
            {/* Engagement & Activity Timeline */}
            <EngagementActivityTimeline
              customers={customersData.customers}
              engagement={customersData.engagement}
              activities={customersData.activities}
              isLoading={isLoading}
            />
            
            {/* Service Portfolio Overview */}
            <ServicePortfolioOverview
              customers={customersData.customers}
              services={customersData.services}
              isLoading={isLoading}
            />
            
            {/* Financial Performance Deep Dive */}
            <FinancialPerformanceDeepDive
              customers={customersData.customers}
              financial={customersData.financial}
              metrics={customersData.metrics}
              isLoading={isLoading}
            />
            
            {/* Strategic Account Management */}
            <StrategicAccountManagement
              customers={customersData.customers}
              strategic={customersData.strategic}
              metrics={customersData.metrics}
              health={customersData.health}
              isLoading={isLoading}
            />
          </>
        ) : (
          <div className="text-center text-gray-500 py-8">
            {t('topCustomers.dashboard.noData')}
          </div>
        )}
      </div>
    </div>
  )
}

export default TopCustomersDashboard
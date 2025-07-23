import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Filter, Users, Download } from 'lucide-react'
import { fetchTopCustomersData, TopCustomersData } from '../services/mockTopCustomersData'
import CustomerDashboardCards from '../components/customers/CustomerDashboardCards'
import CustomerValueMetricsGrid from '../components/customers/CustomerValueMetricsGrid'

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

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Users className="text-blue-600" size={28} />
            {t('topCustomers.dashboard.title')}
          </h1>
          <p className="text-gray-600 mt-1">
            {t('topCustomers.dashboard.subtitle')}
          </p>
        </div>
        
        {/* Actions */}
        <div className="flex items-center gap-4">
          {/* Period Toggle */}
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setSelectedPeriod('monthly')}
              className={`px-4 py-2 text-sm rounded transition-colors ${
                selectedPeriod === 'monthly' 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {t('topCustomers.periods.monthly')}
            </button>
            <button
              onClick={() => setSelectedPeriod('annual')}
              className={`px-4 py-2 text-sm rounded transition-colors ${
                selectedPeriod === 'annual' 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {t('topCustomers.periods.annual')}
            </button>
          </div>
          
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className={`p-2 transition-colors ${
              showFilters ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Filter size={20} />
          </button>

          <button className="p-2 text-gray-600 hover:text-gray-900">
            <Download size={20} />
          </button>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-gray-50 rounded-lg p-4 mb-6 border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {/* Customer Search */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('topCustomers.filters.customerSearch')}
              </label>
              <input
                type="text"
                value={filters.customerSearch}
                onChange={(e) => setFilters({ ...filters, customerSearch: e.target.value })}
                placeholder={t('topCustomers.filters.searchPlaceholder')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            {/* Revenue Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('topCustomers.filters.revenueRange')}
              </label>
              <select
                value={filters.revenueRange}
                onChange={(e) => setFilters({ ...filters, revenueRange: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('topCustomers.filters.serviceType')}
              </label>
              <select
                value={filters.serviceType}
                onChange={(e) => setFilters({ ...filters, serviceType: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('topCustomers.filters.healthScore')}
              </label>
              <select
                value={filters.healthScore}
                onChange={(e) => setFilters({ ...filters, healthScore: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('topCustomers.filters.segment')}
              </label>
              <select
                value={filters.segment}
                onChange={(e) => setFilters({ ...filters, segment: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('topCustomers.filters.contractStatus')}
              </label>
              <select
                value={filters.contractStatus}
                onChange={(e) => setFilters({ ...filters, contractStatus: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">{t('topCustomers.filters.allStatuses')}</option>
                <option value="active">{t('topCustomers.filters.active')}</option>
                <option value="expiring">{t('topCustomers.filters.expiring')}</option>
                <option value="renewal">{t('topCustomers.filters.renewal')}</option>
              </select>
            </div>
            
            {/* Date Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('topCustomers.filters.dateRange')}
              </label>
              <select
                value={filters.dateRange}
                onChange={(e) => setFilters({ ...filters, dateRange: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
      <div className="space-y-6">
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
            
            {/* More components will be added here */}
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
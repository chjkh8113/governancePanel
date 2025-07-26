import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../hooks/useTheme'
import { useLanguage } from '../../hooks/useLanguage'
import { getStorageData, StorageFilters } from '../../services/storageService'

// Import all storage dashboard components
import StorageCapacityDashboard from '../../components/infrastructure/storage/StorageCapacityDashboard'
import StorageGrowthAnalytics from '../../components/infrastructure/storage/StorageGrowthAnalytics'
import StorageCostRevenue from '../../components/infrastructure/storage/StorageCostRevenue'
import CustomerStorageDistribution from '../../components/infrastructure/storage/CustomerStorageDistribution'
import CephClusterHealth from '../../components/infrastructure/storage/CephClusterHealth'
import StorageEfficiencyOptimization from '../../components/infrastructure/storage/StorageEfficiencyOptimization'
import RiskManagementCompliance from '../../components/infrastructure/storage/RiskManagementCompliance'
import CompetitiveBenchmarking from '../../components/infrastructure/storage/CompetitiveBenchmarking'
import FinancialImpactBudget from '../../components/infrastructure/storage/FinancialImpactBudget'
import StrategicDecisionSupport from '../../components/infrastructure/storage/StrategicDecisionSupport'

const StorageDashboard = () => {
  const { t } = useTranslation()
  const { theme } = useTheme()
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'

  // State for filters
  const [selectedDatacenter, setSelectedDatacenter] = useState('all')
  const [dateRange, setDateRange] = useState({
    start: '2024-01-01',
    end: '2024-12-31'
  })
  const [selectedStorageTier, setSelectedStorageTier] = useState('all')
  const [selectedCustomerSegment, setSelectedCustomerSegment] = useState('all')
  const [refreshInterval, setRefreshInterval] = useState(30)

  // Storage data state
  const [storageData, setStorageData] = useState(() => {
    const filters: StorageFilters = {
      datacenter: selectedDatacenter,
      dateRange,
      storageTier: selectedStorageTier,
      customerSegment: selectedCustomerSegment
    }
    return getStorageData(filters)
  })

  // Update data when filters change
  useEffect(() => {
    const filters: StorageFilters = {
      datacenter: selectedDatacenter,
      dateRange,
      storageTier: selectedStorageTier,
      customerSegment: selectedCustomerSegment
    }
    setStorageData(getStorageData(filters))
  }, [selectedDatacenter, dateRange, selectedStorageTier, selectedCustomerSegment])

  // Auto-refresh data
  useEffect(() => {
    const interval = setInterval(() => {
      const filters: StorageFilters = {
        datacenter: selectedDatacenter,
        dateRange,
        storageTier: selectedStorageTier,
        customerSegment: selectedCustomerSegment
      }
      setStorageData(getStorageData(filters))
    }, refreshInterval * 1000)

    return () => clearInterval(interval)
  }, [refreshInterval, selectedDatacenter, dateRange, selectedStorageTier, selectedCustomerSegment])

  const datacenters = [
    { value: 'all', label: t('common.all') },
    { value: 'dc1', label: 'Primary DC - Tehran' },
    { value: 'dc2', label: 'Secondary DC - Isfahan' },
    { value: 'dc3', label: 'Backup DC - Mashhad' }
  ]

  const storageTiers = [
    { value: 'all', label: t('common.all') },
    { value: 'ssd', label: 'SSD' },
    { value: 'hdd', label: 'HDD' },
    { value: 'archive', label: 'Archive' }
  ]

  const customerSegments = [
    { value: 'all', label: t('common.all') },
    { value: 'enterprise', label: t('storage.segments.enterprise') },
    { value: 'standard', label: t('storage.segments.standard') },
    { value: 'basic', label: t('storage.segments.basic') }
  ]

  const refreshIntervals = [
    { value: 15, label: '15s' },
    { value: 30, label: '30s' },
    { value: 60, label: '1m' },
    { value: 300, label: '5m' }
  ]

  return (
    <main role="main" className={`min-h-screen p-6 ${
      theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'
    } ${isRTL ? 'rtl' : 'ltr'}`} aria-label="Storage Dashboard">
      
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="mb-4">
        <ol className="flex items-center space-x-2 text-sm">
          <li>
            <a href="/" className={`hover:underline ${
              theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'
            }`}>
              {t('navigation.home')}
            </a>
          </li>
          <li className={theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}>/</li>
          <li>
            <a href="/infrastructure" className={`hover:underline ${
              theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'
            }`}>
              {t('navigation.infrastructure')}
            </a>
          </li>
          <li className={theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}>/</li>
          <li className={theme === 'dark' ? 'text-white' : 'text-gray-900'} aria-current="page">
            {t('storage.title')}
          </li>
        </ol>
      </nav>

      <div>
      {/* Header */}
      <header className={`mb-8 p-6 rounded-lg shadow-md ${
        theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
      }`}>
        <h1 className="text-3xl font-bold mb-2">
          Storage Dashboard
        </h1>
        <p className={`text-lg ${
          theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
        }`}>
          Comprehensive storage infrastructure management and analytics
        </p>
      </header>

      {/* Filters */}
      <section aria-label="Dashboard Filters" className={`mb-8 p-6 rounded-lg shadow-md ${
        theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
      }`}>
        <h2 className="text-xl font-semibold mb-4">
          {t('storage.filters.title')}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {/* Datacenter Filter */}
          <div>
            <label className="block text-sm font-medium mb-2">
              {t('storage.filters.datacenter')}
            </label>
            <select
              value={selectedDatacenter}
              onChange={(e) => setSelectedDatacenter(e.target.value)}
              className={`w-full p-2 border rounded-md transition-colors hover:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white hover:bg-gray-600' 
                  : 'bg-white border-gray-300 text-gray-900 hover:bg-gray-50'
              }`}
            >
              {datacenters.map(dc => (
                <option key={dc.value} value={dc.value}>
                  {dc.label}
                </option>
              ))}
            </select>
          </div>

          {/* Date Range Filters */}
          <div>
            <label className="block text-sm font-medium mb-2">
              {t('storage.filters.startDate')}
            </label>
            <input
              type="date"
              value={dateRange.start}
              onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
              className={`w-full p-2 border rounded-md transition-colors hover:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white hover:bg-gray-600' 
                  : 'bg-white border-gray-300 text-gray-900 hover:bg-gray-50'
              }`}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              {t('storage.filters.endDate')}
            </label>
            <input
              type="date"
              value={dateRange.end}
              onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
              className={`w-full p-2 border rounded-md transition-colors hover:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white hover:bg-gray-600' 
                  : 'bg-white border-gray-300 text-gray-900 hover:bg-gray-50'
              }`}
            />
          </div>

          {/* Storage Tier Filter */}
          <div>
            <label className="block text-sm font-medium mb-2">
              {t('storage.filters.storageTier')}
            </label>
            <select
              value={selectedStorageTier}
              onChange={(e) => setSelectedStorageTier(e.target.value)}
              className={`w-full p-2 border rounded-md transition-colors hover:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white hover:bg-gray-600' 
                  : 'bg-white border-gray-300 text-gray-900 hover:bg-gray-50'
              }`}
            >
              {storageTiers.map(tier => (
                <option key={tier.value} value={tier.value}>
                  {tier.label}
                </option>
              ))}
            </select>
          </div>

          {/* Customer Segment Filter */}
          <div>
            <label className="block text-sm font-medium mb-2">
              {t('storage.filters.customerSegment')}
            </label>
            <select
              value={selectedCustomerSegment}
              onChange={(e) => setSelectedCustomerSegment(e.target.value)}
              className={`w-full p-2 border rounded-md transition-colors hover:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white hover:bg-gray-600' 
                  : 'bg-white border-gray-300 text-gray-900 hover:bg-gray-50'
              }`}
            >
              {customerSegments.map(segment => (
                <option key={segment.value} value={segment.value}>
                  {segment.label}
                </option>
              ))}
            </select>
          </div>

          {/* Refresh Interval */}
          <div>
            <label className="block text-sm font-medium mb-2">
              {t('storage.filters.refreshInterval')}
            </label>
            <select
              value={refreshInterval}
              onChange={(e) => setRefreshInterval(Number(e.target.value))}
              className={`w-full p-2 border rounded-md transition-colors hover:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white hover:bg-gray-600' 
                  : 'bg-white border-gray-300 text-gray-900 hover:bg-gray-50'
              }`}
            >
              {refreshIntervals.map(interval => (
                <option key={interval.value} value={interval.value}>
                  {interval.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Dashboard Components */}
      <section aria-label="Storage Analytics" className="space-y-8">
        {/* Executive Summary - Storage Capacity */}
        <StorageCapacityDashboard 
          data={storageData.capacity} 
          refreshInterval={refreshInterval} 
        />

        {/* Growth Analytics & Forecasting */}
        <StorageGrowthAnalytics 
          data={storageData.growth} 
          dateRange={dateRange} 
        />

        {/* Cost & Revenue Analysis */}
        <StorageCostRevenue 
          data={storageData.financial} 
          selectedTier={selectedStorageTier} 
        />

        {/* Customer Storage Distribution */}
        <CustomerStorageDistribution 
          data={storageData.customers} 
          selectedSegment={selectedCustomerSegment} 
        />

        {/* Ceph Cluster Health & Performance */}
        <CephClusterHealth 
          data={storageData.cephHealth} 
          selectedDatacenter={selectedDatacenter} 
        />

        {/* Storage Efficiency & Optimization */}
        <StorageEfficiencyOptimization 
          data={storageData.efficiency} 
        />

        {/* Risk Management & Compliance */}
        <RiskManagementCompliance 
          data={storageData.compliance} 
        />

        {/* Competitive Benchmarking */}
        <CompetitiveBenchmarking 
          data={storageData.marketPosition} 
        />

        {/* Financial Impact & Budget Planning */}
        <FinancialImpactBudget 
          data={storageData.budget} 
          dateRange={dateRange} 
        />

        {/* Strategic Decision Support */}
        <StrategicDecisionSupport 
          data={storageData.strategic} 
          allData={storageData} 
        />
      </section>
      </div>
    </main>
  )
}

export default StorageDashboard
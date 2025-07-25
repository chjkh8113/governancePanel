import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../hooks/useTheme'
import { useLanguage } from '../../hooks/useLanguage'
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
import { getStorageData } from '../../services/storageService'

const StorageDashboard = () => {
  const { t } = useTranslation()
  const { theme } = useTheme()
  const { language } = useLanguage()
  const isRTL = language === 'fa'
  
  const [selectedDatacenter, setSelectedDatacenter] = useState('all')
  const [dateRange, setDateRange] = useState({ start: '2024-01-01', end: '2024-12-31' })
  const [selectedStorageTier, setSelectedStorageTier] = useState('all')
  const [selectedCustomerSegment, setSelectedCustomerSegment] = useState('all')
  const [refreshInterval, setRefreshInterval] = useState(30)
  
  // Fetch storage data
  const storageData = getStorageData({
    datacenter: selectedDatacenter,
    dateRange,
    storageTier: selectedStorageTier,
    customerSegment: selectedCustomerSegment
  })

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'} ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className={`text-3xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.storage.title')}
          </h1>
          <p className={`mt-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.description')}
          </p>
        </div>

        {/* Filters */}
        <div className={`mb-6 p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Datacenter Filter */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('infrastructure.storage.filters.datacenter')}
              </label>
              <select
                value={selectedDatacenter}
                onChange={(e) => setSelectedDatacenter(e.target.value)}
                className={`w-full px-3 py-2 rounded-md border ${
                  theme === 'dark' 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
              >
                <option value="all">{t('common.all')}</option>
                <option value="dc1">{t('infrastructure.storage.datacenters.dc1')}</option>
                <option value="dc2">{t('infrastructure.storage.datacenters.dc2')}</option>
                <option value="dc3">{t('infrastructure.storage.datacenters.dc3')}</option>
              </select>
            </div>

            {/* Date Range */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('infrastructure.storage.filters.startDate')}
              </label>
              <input
                type="date"
                value={dateRange.start}
                onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                className={`w-full px-3 py-2 rounded-md border ${
                  theme === 'dark' 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
              />
            </div>

            <div>
              <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('infrastructure.storage.filters.endDate')}
              </label>
              <input
                type="date"
                value={dateRange.end}
                onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                className={`w-full px-3 py-2 rounded-md border ${
                  theme === 'dark' 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
              />
            </div>

            {/* Storage Tier Filter */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('infrastructure.storage.filters.storageTier')}
              </label>
              <select
                value={selectedStorageTier}
                onChange={(e) => setSelectedStorageTier(e.target.value)}
                className={`w-full px-3 py-2 rounded-md border ${
                  theme === 'dark' 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
              >
                <option value="all">{t('common.all')}</option>
                <option value="ssd">{t('infrastructure.storage.tiers.ssd')}</option>
                <option value="hdd">{t('infrastructure.storage.tiers.hdd')}</option>
                <option value="archive">{t('infrastructure.storage.tiers.archive')}</option>
              </select>
            </div>

            {/* Customer Segment Filter */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('infrastructure.storage.filters.customerSegment')}
              </label>
              <select
                value={selectedCustomerSegment}
                onChange={(e) => setSelectedCustomerSegment(e.target.value)}
                className={`w-full px-3 py-2 rounded-md border ${
                  theme === 'dark' 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
              >
                <option value="all">{t('common.all')}</option>
                <option value="enterprise">{t('infrastructure.storage.segments.enterprise')}</option>
                <option value="standard">{t('infrastructure.storage.segments.standard')}</option>
                <option value="startup">{t('infrastructure.storage.segments.startup')}</option>
              </select>
            </div>
          </div>

          {/* Refresh Interval */}
          <div className="mt-4 flex items-center justify-end">
            <label className={`text-sm font-medium mr-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              {t('infrastructure.storage.refreshInterval')}:
            </label>
            <select
              value={refreshInterval}
              onChange={(e) => setRefreshInterval(Number(e.target.value))}
              className={`px-3 py-1 rounded-md border text-sm ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
            >
              <option value={5}>5 {t('common.seconds')}</option>
              <option value={30}>30 {t('common.seconds')}</option>
              <option value={60}>1 {t('common.minute')}</option>
              <option value={300}>5 {t('common.minutes')}</option>
            </select>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Storage Capacity Executive Dashboard */}
          <div className="lg:col-span-2">
            <StorageCapacityDashboard 
              data={storageData.capacity} 
              refreshInterval={refreshInterval}
            />
          </div>

          {/* Storage Growth Analytics & Forecasting */}
          <StorageGrowthAnalytics 
            data={storageData.growth} 
            dateRange={dateRange}
          />

          {/* Storage Cost & Revenue Analysis */}
          <StorageCostRevenue 
            data={storageData.financial} 
            selectedTier={selectedStorageTier}
          />

          {/* Customer Storage Distribution & Analytics */}
          <CustomerStorageDistribution 
            data={storageData.customers}
            selectedSegment={selectedCustomerSegment}
          />

          {/* Ceph Cluster Health & Performance Metrics */}
          <CephClusterHealth 
            data={storageData.cephHealth}
            selectedDatacenter={selectedDatacenter}
          />

          {/* Storage Efficiency & Optimization Dashboard */}
          <StorageEfficiencyOptimization 
            data={storageData.efficiency}
          />

          {/* Risk Management & Compliance Dashboard */}
          <RiskManagementCompliance 
            data={storageData.compliance}
          />

          {/* Competitive Benchmarking & Market Position */}
          <CompetitiveBenchmarking 
            data={storageData.marketPosition}
          />

          {/* Financial Impact & Budget Planning */}
          <FinancialImpactBudget 
            data={storageData.budget}
            dateRange={dateRange}
          />

          {/* Strategic Decision Support Dashboard */}
          <div className="lg:col-span-2">
            <StrategicDecisionSupport 
              data={storageData.strategic}
              allData={storageData}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default StorageDashboard
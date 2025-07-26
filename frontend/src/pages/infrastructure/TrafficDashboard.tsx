import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../hooks/useTheme'
import { useLanguage } from '../../hooks/useLanguage'
import { getTrafficData, TrafficFilters } from '../../services/trafficService'

// Import traffic dashboard components
import ExecutiveTrafficOverview from '../../components/infrastructure/traffic/ExecutiveTrafficOverview'
import BandwidthCostRevenue from '../../components/infrastructure/traffic/BandwidthCostRevenue'
import CustomerTrafficProfiling from '../../components/infrastructure/traffic/CustomerTrafficProfiling'
import NetworkCapacityPlanning from '../../components/infrastructure/traffic/NetworkCapacityPlanning'
import QoSExecutiveMetrics from '../../components/infrastructure/traffic/QoSExecutiveMetrics'
import DDoSSecurityAnalytics from '../../components/infrastructure/traffic/DDoSSecurityAnalytics'
import PeeringTransitOptimization from '../../components/infrastructure/traffic/PeeringTransitOptimization'
import TrafficEngineeringRouteOptimization from '../../components/infrastructure/traffic/TrafficEngineeringRouteOptimization'
import BillingRevenueAssurance from '../../components/infrastructure/traffic/BillingRevenueAssurance'
import NetworkPerformanceBusinessImpact from '../../components/infrastructure/traffic/NetworkPerformanceBusinessImpact'
import RegionalInternationalTraffic from '../../components/infrastructure/traffic/RegionalInternationalTraffic'
import ContentApplicationIntelligence from '../../components/infrastructure/traffic/ContentApplicationIntelligence'
import NetworkCostOptimization from '../../components/infrastructure/traffic/NetworkCostOptimization'
import CompetitiveIntelligenceMarket from '../../components/infrastructure/traffic/CompetitiveIntelligenceMarket'
import StrategicNetworkPlanning from '../../components/infrastructure/traffic/StrategicNetworkPlanning'

const TrafficDashboard = () => {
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
  const [selectedTrafficType, setSelectedTrafficType] = useState('all')
  const [selectedCustomerSegment, setSelectedCustomerSegment] = useState('all')
  const [selectedRegion, setSelectedRegion] = useState('all')
  const [refreshInterval, setRefreshInterval] = useState(30)
  const [activeTab, setActiveTab] = useState('overview')

  // Traffic data state
  const [trafficData, setTrafficData] = useState(() => {
    const filters: TrafficFilters = {
      datacenter: selectedDatacenter,
      dateRange,
      trafficType: selectedTrafficType,
      customerSegment: selectedCustomerSegment,
      region: selectedRegion
    }
    return getTrafficData(filters)
  })

  // Update data when filters change
  useEffect(() => {
    const filters: TrafficFilters = {
      datacenter: selectedDatacenter,
      dateRange,
      trafficType: selectedTrafficType,
      customerSegment: selectedCustomerSegment,
      region: selectedRegion
    }
    setTrafficData(getTrafficData(filters))
  }, [selectedDatacenter, dateRange, selectedTrafficType, selectedCustomerSegment, selectedRegion])

  // Auto-refresh data
  useEffect(() => {
    const interval = setInterval(() => {
      const filters: TrafficFilters = {
        datacenter: selectedDatacenter,
        dateRange,
        trafficType: selectedTrafficType,
        customerSegment: selectedCustomerSegment,
        region: selectedRegion
      }
      setTrafficData(getTrafficData(filters))
    }, refreshInterval * 1000)

    return () => clearInterval(interval)
  }, [refreshInterval, selectedDatacenter, dateRange, selectedTrafficType, selectedCustomerSegment, selectedRegion])

  const datacenters = [
    { value: 'all', label: t('common.all') },
    { value: 'dc1', label: 'Primary DC - Tehran' },
    { value: 'dc2', label: 'Secondary DC - Isfahan' },
    { value: 'dc3', label: 'Edge DC - Mashhad' },
    { value: 'dc4', label: 'International DC - Dubai' }
  ]

  const trafficTypes = [
    { value: 'all', label: t('common.all') },
    { value: 'internet', label: t('traffic.types.internet') },
    { value: 'internal', label: t('traffic.types.internal') },
    { value: 'peering', label: t('traffic.types.peering') },
    { value: 'transit', label: t('traffic.types.transit') },
    { value: 'cdn', label: t('traffic.types.cdn') }
  ]

  const customerSegments = [
    { value: 'all', label: t('common.all') },
    { value: 'enterprise', label: t('traffic.segments.enterprise') },
    { value: 'standard', label: t('traffic.segments.standard') },
    { value: 'basic', label: t('traffic.segments.basic') },
    { value: 'wholesale', label: t('traffic.segments.wholesale') }
  ]

  const regions = [
    { value: 'all', label: t('common.all') },
    { value: 'domestic', label: t('traffic.regions.domestic') },
    { value: 'middle_east', label: t('traffic.regions.middleEast') },
    { value: 'europe', label: t('traffic.regions.europe') },
    { value: 'asia', label: t('traffic.regions.asia') },
    { value: 'americas', label: t('traffic.regions.americas') }
  ]

  const refreshIntervals = [
    { value: 15, label: '15s' },
    { value: 30, label: '30s' },
    { value: 60, label: '1m' },
    { value: 300, label: '5m' }
  ]

  const tabs = [
    { id: 'overview', label: t('traffic.tabs.overview'), icon: '📊' },
    { id: 'bandwidth-cost', label: t('traffic.tabs.bandwidthCost'), icon: '💰' },
    { id: 'customer-profiling', label: t('traffic.tabs.customerProfiling'), icon: '👥' },
    { id: 'capacity-planning', label: t('traffic.tabs.capacityPlanning'), icon: '📈' },
    { id: 'qos-metrics', label: t('traffic.tabs.qosMetrics'), icon: '🎯' },
    { id: 'ddos-security', label: t('traffic.tabs.ddosSecurity'), icon: '🛡️' },
    { id: 'peering-transit', label: t('traffic.tabs.peeringTransit'), icon: '🔗' },
    { id: 'traffic-engineering', label: t('traffic.tabs.trafficEngineering'), icon: '⚙️' },
    { id: 'billing-assurance', label: t('traffic.tabs.billingAssurance'), icon: '📋' },
    { id: 'business-impact', label: t('traffic.tabs.businessImpact'), icon: '📊' },
    { id: 'regional-international', label: t('traffic.tabs.regionalInternational'), icon: '🌍' },
    { id: 'content-application', label: t('traffic.tabs.contentApplication'), icon: '📱' },
    { id: 'cost-optimization', label: t('traffic.tabs.costOptimization'), icon: '⚡' },
    { id: 'competitive-intelligence', label: t('traffic.tabs.competitiveIntelligence'), icon: '🔍' },
    { id: 'strategic-planning', label: t('traffic.tabs.strategicPlanning'), icon: '🎯' }
  ]

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return <ExecutiveTrafficOverview data={trafficData.overview} />
      case 'bandwidth-cost':
        return <BandwidthCostRevenue data={trafficData.bandwidthCost} />
      case 'customer-profiling':
        return <CustomerTrafficProfiling data={trafficData.customerProfiling} />
      case 'capacity-planning':
        return <NetworkCapacityPlanning data={trafficData.capacityPlanning} />
      case 'qos-metrics':
        return <QoSExecutiveMetrics data={trafficData.qosMetrics} />
      case 'ddos-security':
        return <DDoSSecurityAnalytics data={trafficData.ddosSecurity} />
      case 'peering-transit':
        return <PeeringTransitOptimization data={trafficData.peeringTransit} />
      case 'traffic-engineering':
        return <TrafficEngineeringRouteOptimization data={trafficData.trafficEngineering} />
      case 'billing-assurance':
        return <BillingRevenueAssurance data={trafficData.billingAssurance} />
      case 'business-impact':
        return <NetworkPerformanceBusinessImpact data={trafficData.businessImpact} />
      case 'regional-international':
        return <RegionalInternationalTraffic data={trafficData.regionalInternational} />
      case 'content-application':
        return <ContentApplicationIntelligence data={trafficData.contentApplication} />
      case 'cost-optimization':
        return <NetworkCostOptimization data={trafficData.costOptimization} />
      case 'competitive-intelligence':
        return <CompetitiveIntelligenceMarket data={trafficData.competitiveIntelligence} />
      case 'strategic-planning':
        return <StrategicNetworkPlanning data={trafficData.strategicPlanning} />
      default:
        return <ExecutiveTrafficOverview data={trafficData.overview} />
    }
  }

  return (
    <main role="main" className={`min-h-screen p-6 ${
      theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'
    } ${isRTL ? 'rtl' : 'ltr'}`} aria-label="Traffic Dashboard">
      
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
            {t('traffic.title')}
          </li>
        </ol>
      </nav>

      {/* Header */}
      <header className={`mb-8 p-6 rounded-lg shadow-md ${
        theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
      }`}>
        <h1 className="text-3xl font-bold mb-2">
          {t('traffic.title')}
        </h1>
        <p className={`text-lg ${
          theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
        }`}>
          {t('traffic.description')}
        </p>
      </header>

      {/* Filters */}
      <section aria-label="Dashboard Filters" className={`mb-8 p-6 rounded-lg shadow-md ${
        theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
      }`}>
        <h2 className="text-xl font-semibold mb-4">
          {t('traffic.filters.title')}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7 gap-4">
          {/* Datacenter Filter */}
          <div>
            <label className="block text-sm font-medium mb-2">
              {t('traffic.filters.datacenter')}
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
              {t('traffic.filters.startDate')}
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
              {t('traffic.filters.endDate')}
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

          {/* Traffic Type Filter */}
          <div>
            <label className="block text-sm font-medium mb-2">
              {t('traffic.filters.trafficType')}
            </label>
            <select
              value={selectedTrafficType}
              onChange={(e) => setSelectedTrafficType(e.target.value)}
              className={`w-full p-2 border rounded-md transition-colors hover:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white hover:bg-gray-600' 
                  : 'bg-white border-gray-300 text-gray-900 hover:bg-gray-50'
              }`}
            >
              {trafficTypes.map(type => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          {/* Customer Segment Filter */}
          <div>
            <label className="block text-sm font-medium mb-2">
              {t('traffic.filters.customerSegment')}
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

          {/* Region Filter */}
          <div>
            <label className="block text-sm font-medium mb-2">
              {t('traffic.filters.region')}
            </label>
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className={`w-full p-2 border rounded-md transition-colors hover:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white hover:bg-gray-600' 
                  : 'bg-white border-gray-300 text-gray-900 hover:bg-gray-50'
              }`}
            >
              {regions.map(region => (
                <option key={region.value} value={region.value}>
                  {region.label}
                </option>
              ))}
            </select>
          </div>

          {/* Refresh Interval */}
          <div>
            <label className="block text-sm font-medium mb-2">
              {t('traffic.filters.refreshInterval')}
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

      {/* Tab Navigation */}
      <section className={`mb-8 p-6 rounded-lg shadow-md ${
        theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
      }`}>
        <div className="flex flex-wrap gap-2 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? theme === 'dark'
                    ? 'bg-blue-600 text-white'
                    : 'bg-blue-600 text-white'
                  : theme === 'dark'
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Dashboard Content */}
      <section aria-label="Traffic Analytics" className="space-y-8">
        {renderTabContent()}
      </section>
    </main>
  )
}

export default TrafficDashboard
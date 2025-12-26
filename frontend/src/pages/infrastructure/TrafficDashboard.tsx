import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../hooks/useTheme'
import { useLanguage } from '../../hooks/useLanguage'
import { getTrafficData, TrafficFilters } from '../../services/trafficService'

import ExecutiveTrafficOverview from '../../components/infrastructure/traffic/ExecutiveTrafficOverview'
import BandwidthCostRevenue from '../../components/infrastructure/traffic/BandwidthCostRevenue'
import NetworkCapacityPlanning from '../../components/infrastructure/traffic/NetworkCapacityPlanning'
import QoSExecutiveMetrics from '../../components/infrastructure/traffic/QoSExecutiveMetrics'
import DDoSSecurityAnalytics from '../../components/infrastructure/traffic/DDoSSecurityAnalytics'

type TimeRange = '1h' | '24h' | '7d' | '30d'

const formatDate = (date: Date) => date.toISOString().split('T')[0]

const getDateRangeForTimeRange = (range: TimeRange) => {
  const end = new Date()
  const start = new Date(end)

  switch (range) {
    case '1h':
      start.setHours(end.getHours() - 1)
      break
    case '24h':
      start.setDate(end.getDate() - 1)
      break
    case '7d':
      start.setDate(end.getDate() - 7)
      break
    case '30d':
      start.setDate(end.getDate() - 30)
      break
    default:
      start.setDate(end.getDate() - 1)
  }

  return {
    start: formatDate(start),
    end: formatDate(end)
  }
}

const TrafficDashboard = () => {
  const { t } = useTranslation()
  const { theme } = useTheme()
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'

  // State for filters
  const [selectedDatacenter, setSelectedDatacenter] = useState('all')
  const [selectedTimeRange, setSelectedTimeRange] = useState<TimeRange>('24h')
  const [selectedTrafficType, setSelectedTrafficType] = useState('all')
  const [selectedCustomerSegment, setSelectedCustomerSegment] = useState('all')
  const [selectedRegion, setSelectedRegion] = useState('all')
  const [refreshInterval, setRefreshInterval] = useState(30)
  const [activeTab, setActiveTab] = useState('overview')

  // Traffic data state
  const [trafficData, setTrafficData] = useState(() => {
    const filters: TrafficFilters = {
      datacenter: selectedDatacenter,
      dateRange: getDateRangeForTimeRange(selectedTimeRange),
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
      dateRange: getDateRangeForTimeRange(selectedTimeRange),
      trafficType: selectedTrafficType,
      customerSegment: selectedCustomerSegment,
      region: selectedRegion
    }
    setTrafficData(getTrafficData(filters))
  }, [selectedDatacenter, selectedTimeRange, selectedTrafficType, selectedCustomerSegment, selectedRegion])

  // Auto-refresh data
  useEffect(() => {
    const interval = setInterval(() => {
      const filters: TrafficFilters = {
        datacenter: selectedDatacenter,
        dateRange: getDateRangeForTimeRange(selectedTimeRange),
        trafficType: selectedTrafficType,
        customerSegment: selectedCustomerSegment,
        region: selectedRegion
      }
      setTrafficData(getTrafficData(filters))
    }, refreshInterval * 1000)

    return () => clearInterval(interval)
  }, [refreshInterval, selectedDatacenter, selectedTimeRange, selectedTrafficType, selectedCustomerSegment, selectedRegion])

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
    { id: 'overview', label: t('traffic.tabs.overview') },
    { id: 'bandwidth-cost', label: t('traffic.tabs.bandwidthCost') },
    { id: 'capacity-planning', label: t('traffic.tabs.capacityPlanning') },
    { id: 'qos-metrics', label: t('traffic.tabs.qosMetrics') },
    { id: 'ddos-security', label: t('traffic.tabs.ddosSecurity') }
  ]

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return <ExecutiveTrafficOverview data={trafficData.overview} />
      case 'bandwidth-cost':
        return <BandwidthCostRevenue data={trafficData.bandwidthCost} />
      case 'capacity-planning':
        return <NetworkCapacityPlanning data={trafficData.capacityPlanning} />
      case 'qos-metrics':
        return <QoSExecutiveMetrics data={trafficData.qosMetrics} />
      case 'ddos-security':
        return <DDoSSecurityAnalytics data={trafficData.ddosSecurity} />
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

      {/* KPI Summary */}
      <section className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-6">
        <div className={`rounded-lg p-4 shadow-sm ${
          theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
        }`}>
          <p className="text-sm text-gray-500 dark:text-gray-400">{t('traffic.overview.totalBandwidth')}</p>
          <p className="text-2xl font-semibold">
            {trafficData.overview.totalBandwidth.value} {trafficData.overview.totalBandwidth.unit}
          </p>
        </div>
        <div className={`rounded-lg p-4 shadow-sm ${
          theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
        }`}>
          <p className="text-sm text-gray-500 dark:text-gray-400">{t('network.peakToday')}</p>
          <p className="text-2xl font-semibold">
            {Math.max(...trafficData.overview.peakPatterns.map((pattern) => pattern.bandwidth)).toFixed(0)} {trafficData.overview.totalBandwidth.unit}
          </p>
        </div>
        <div className={`rounded-lg p-4 shadow-sm ${
          theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
        }`}>
          <p className="text-sm text-gray-500 dark:text-gray-400">{t('traffic.overview.billing95th')}</p>
          <p className="text-2xl font-semibold">
            {trafficData.overview.billing95thPercentile.current} {trafficData.overview.totalBandwidth.unit}
          </p>
        </div>
        <div className={`rounded-lg p-4 shadow-sm ${
          theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
        }`}>
          <p className="text-sm text-gray-500 dark:text-gray-400">{t('analytics.errorRate')}</p>
          <p className="text-2xl font-semibold">
            {(100 - trafficData.ddosSecurity.cleanTrafficRatio.ratio).toFixed(1)}%
          </p>
        </div>
        <div className={`rounded-lg p-4 shadow-sm ${
          theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
        }`}>
          <p className="text-sm text-gray-500 dark:text-gray-400">{t('network.packetLoss')}</p>
          <p className="text-2xl font-semibold">
            {(trafficData.qosMetrics.performanceMetrics.packetLoss.current * 100).toFixed(2)}%
          </p>
        </div>
        <div className={`rounded-lg p-4 shadow-sm ${
          theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
        }`}>
          <p className="text-sm text-gray-500 dark:text-gray-400">{t('network.latency')}</p>
          <p className="text-2xl font-semibold">
            {trafficData.qosMetrics.performanceMetrics.latency.current} ms
          </p>
        </div>
      </section>

      {/* Filters */}
      <section aria-label="Dashboard Filters" className={`mb-8 p-6 rounded-lg shadow-md ${
        theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
      }`}>
        <h2 className="text-xl font-semibold mb-4">
          {t('traffic.filters.title')}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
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

          {/* Time Range */}
          <div>
            <label className="block text-sm font-medium mb-2">
              {t('dashboard-page.time-ranges.time-range')}
            </label>
            <select
              value={selectedTimeRange}
              onChange={(e) => setSelectedTimeRange(e.target.value as TimeRange)}
              className={`w-full p-2 border rounded-md transition-colors hover:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white hover:bg-gray-600' 
                  : 'bg-white border-gray-300 text-gray-900 hover:bg-gray-50'
              }`}
            >
              <option value="1h">{t('traffic.timeRange.1h')}</option>
              <option value="24h">{t('traffic.timeRange.24h')}</option>
              <option value="7d">{t('traffic.timeRange.7d')}</option>
              <option value="30d">{t('traffic.timeRange.30d')}</option>
            </select>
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

import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
// import { useLanguage } from '../../hooks/useLanguage'
import { useTheme } from '../../hooks/useTheme'
import DataCenterOverview from '../../components/infrastructure/DataCenterOverview'
import InfrastructureCapacity from '../../components/infrastructure/InfrastructureCapacity'
import PowerCoolingMonitoring from '../../components/infrastructure/PowerCoolingMonitoring'
import EnvironmentalMonitoring from '../../components/infrastructure/EnvironmentalMonitoring'
import NetworkInfrastructure from '../../components/infrastructure/NetworkInfrastructure'
import SecurityAccess from '../../components/infrastructure/SecurityAccess'
import AssetInventory from '../../components/infrastructure/AssetInventory'
import MaintenanceOperations from '../../components/infrastructure/MaintenanceOperations'
import CostEfficiency from '../../components/infrastructure/CostEfficiency'
import DisasterRecovery from '../../components/infrastructure/DisasterRecovery'
import { mockDataCenters, DataCenter } from '../../data/mockInfrastructureData'
import { TabNavigation } from '../../components/common/TabNavigation'

const DataCentersDashboard = () => {
  const { t } = useTranslation('common')
  // const { currentLanguage } = useLanguage()
  const { theme } = useTheme()
  const [selectedDataCenter, setSelectedDataCenter] = useState<string>('all')
  const [activeTab, setActiveTab] = useState<string>('overview')
  const [dataCenters, setDataCenters] = useState<DataCenter[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate API call
    const fetchData = async () => {
      setLoading(true)
      try {
        // In real app, this would be an API call
        await new Promise(resolve => setTimeout(resolve, 1000))
        setDataCenters(mockDataCenters)
      } catch (error) {
        console.error('Error fetching data centers:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const tabs = [
    { id: 'overview', label: t('infrastructure.tabs.overview') },
    { id: 'capacity', label: t('infrastructure.tabs.capacity') },
    { id: 'power-cooling', label: t('infrastructure.tabs.powerCooling') },
    { id: 'environmental', label: t('infrastructure.tabs.environmental') },
    { id: 'network', label: t('infrastructure.tabs.network') },
    { id: 'security', label: t('infrastructure.tabs.security') },
    { id: 'assets', label: t('infrastructure.tabs.assets') },
    { id: 'maintenance', label: t('infrastructure.tabs.maintenance') },
    { id: 'cost', label: t('infrastructure.tabs.cost') },
    { id: 'disaster-recovery', label: t('infrastructure.tabs.disasterRecovery') }
  ]

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      )
    }

    const filteredData = selectedDataCenter === 'all' 
      ? dataCenters 
      : dataCenters.filter(dc => dc.id === selectedDataCenter)

    switch (activeTab) {
      case 'overview':
        return <DataCenterOverview dataCenters={filteredData} />
      case 'capacity':
        return <InfrastructureCapacity dataCenters={filteredData} />
      case 'power-cooling':
        return <PowerCoolingMonitoring dataCenters={filteredData} />
      case 'environmental':
        return <EnvironmentalMonitoring dataCenters={filteredData} />
      case 'network':
        return <NetworkInfrastructure dataCenters={filteredData} />
      case 'security':
        return <SecurityAccess dataCenters={filteredData} />
      case 'assets':
        return <AssetInventory dataCenters={filteredData} />
      case 'maintenance':
        return <MaintenanceOperations dataCenters={filteredData} />
      case 'cost':
        return <CostEfficiency dataCenters={filteredData} />
      case 'disaster-recovery':
        return <DisasterRecovery dataCenters={filteredData} />
      default:
        return <DataCenterOverview dataCenters={filteredData} />
    }
  }

  return (
    <div className={`p-6 ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">{t('infrastructure.title')}</h1>
        <p className="text-gray-600 dark:text-gray-400">{t('infrastructure.description')}</p>
      </div>

      {/* Data Center Selector */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">
          {t('infrastructure.selectDataCenter')}
        </label>
        <select
          value={selectedDataCenter}
          onChange={(e) => setSelectedDataCenter(e.target.value)}
          className={`w-full md:w-64 px-4 py-2 rounded-lg border ${
            theme === 'dark' 
              ? 'bg-gray-800 border-gray-700 text-white' 
              : 'bg-white border-gray-300 text-gray-900'
          } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
        >
          <option value="all">{t('infrastructure.allDataCenters')}</option>
          {dataCenters.map(dc => (
            <option key={dc.id} value={dc.id}>
              {dc.name} - {dc.location}
            </option>
          ))}
        </select>
      </div>

      {/* Tab Navigation */}
      <TabNavigation
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Content Area */}
      <div className="mt-6">
        {renderContent()}
      </div>
    </div>
  )
}

export default DataCentersDashboard
import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '../../hooks/useLanguage'
import { useTheme } from '../../hooks/useTheme'
import ServerInventory from '../../components/infrastructure/servers/ServerInventory'
import ServerMonitoring from '../../components/infrastructure/servers/ServerMonitoring'
import HardwareLifecycle from '../../components/infrastructure/servers/HardwareLifecycle'
import ResourceAllocation from '../../components/infrastructure/servers/ResourceAllocation'
import ServerConfiguration from '../../components/infrastructure/servers/ServerConfiguration'
import PerformanceAnalytics from '../../components/infrastructure/servers/PerformanceAnalytics'
import RemoteManagement from '../../components/infrastructure/servers/RemoteManagement'
import StorageManagement from '../../components/infrastructure/servers/StorageManagement'
import VirtualizationManagement from '../../components/infrastructure/servers/VirtualizationManagement'
import NetworkInterfaceManagement from '../../components/infrastructure/servers/NetworkInterfaceManagement'
import MaintenanceScheduler from '../../components/infrastructure/servers/MaintenanceScheduler'
import HardwareFailureManagement from '../../components/infrastructure/servers/HardwareFailureManagement'
import CapacityPlanning from '../../components/infrastructure/servers/CapacityPlanning'
import SecurityCompliance from '../../components/infrastructure/servers/SecurityCompliance'
import CostEfficiencyDashboard from '../../components/infrastructure/servers/CostEfficiencyDashboard'
import { mockServers, Server } from '../../data/mockServerData'
import { TabNavigation } from '../../components/common/TabNavigation'

const ServersDashboard = () => {
  const { t } = useTranslation('common')
  const { currentLanguage } = useLanguage()
  const { theme } = useTheme()
  const [selectedServer, setSelectedServer] = useState<string>('all')
  const [activeTab, setActiveTab] = useState<string>('inventory')
  const [servers, setServers] = useState<Server[]>([])
  const [loading, setLoading] = useState(true)
  const isRTL = currentLanguage === 'fa'

  useEffect(() => {
    // Simulate API call
    const fetchData = async () => {
      setLoading(true)
      try {
        // In real app, this would be an API call
        await new Promise(resolve => setTimeout(resolve, 1000))
        setServers(mockServers)
      } catch (error) {
        console.error('Error fetching servers:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const tabs = [
    { id: 'inventory', label: t('infrastructure.servers.tabs.inventory') },
    { id: 'monitoring', label: t('infrastructure.servers.tabs.monitoring') },
    { id: 'lifecycle', label: t('infrastructure.servers.tabs.lifecycle') },
    { id: 'resources', label: t('infrastructure.servers.tabs.resources') },
    { id: 'configuration', label: t('infrastructure.servers.tabs.configuration') },
    { id: 'performance', label: t('infrastructure.servers.tabs.performance') },
    { id: 'remote', label: t('infrastructure.servers.tabs.remote') },
    { id: 'storage', label: t('infrastructure.servers.tabs.storage') },
    { id: 'virtualization', label: t('infrastructure.servers.tabs.virtualization') },
    { id: 'network', label: t('infrastructure.servers.tabs.network') },
    { id: 'maintenance', label: t('infrastructure.servers.tabs.maintenance') },
    { id: 'failures', label: t('infrastructure.servers.tabs.failures') },
    { id: 'capacity', label: t('infrastructure.servers.tabs.capacity') },
    { id: 'security', label: t('infrastructure.servers.tabs.security') },
    { id: 'cost', label: t('infrastructure.servers.tabs.cost') }
  ]

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      )
    }

    const filteredServers = selectedServer === 'all' 
      ? servers 
      : servers.filter(s => s.id === selectedServer)

    switch (activeTab) {
      case 'inventory':
        return <ServerInventory servers={filteredServers} onServerSelect={setSelectedServer} />
      case 'monitoring':
        return <ServerMonitoring servers={filteredServers} />
      case 'lifecycle':
        return <HardwareLifecycle servers={filteredServers} />
      case 'resources':
        return <ResourceAllocation servers={filteredServers} />
      case 'configuration':
        return <ServerConfiguration servers={filteredServers} />
      case 'performance':
        return <PerformanceAnalytics servers={filteredServers} />
      case 'remote':
        return <RemoteManagement servers={filteredServers} />
      case 'storage':
        return <StorageManagement servers={filteredServers} />
      case 'virtualization':
        return <VirtualizationManagement servers={filteredServers} />
      case 'network':
        return <NetworkInterfaceManagement servers={filteredServers} />
      case 'maintenance':
        return <MaintenanceScheduler servers={filteredServers} />
      case 'failures':
        return <HardwareFailureManagement servers={filteredServers} />
      case 'capacity':
        return <CapacityPlanning servers={filteredServers} />
      case 'security':
        return <SecurityCompliance servers={filteredServers} />
      case 'cost':
        return <CostEfficiencyDashboard servers={filteredServers} />
      default:
        return <ServerInventory servers={filteredServers} onServerSelect={setSelectedServer} />
    }
  }

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'} p-6 ${isRTL ? 'dir-rtl' : ''}`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">{t('infrastructure.servers.title')}</h1>
          <p className="text-gray-600 dark:text-gray-400">{t('infrastructure.servers.description')}</p>
        </div>

        {/* Server Selector */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">
            {t('infrastructure.servers.selectServer')}
          </label>
          <select
            value={selectedServer}
            onChange={(e) => setSelectedServer(e.target.value)}
            className={`w-full md:w-64 px-4 py-2 rounded-lg border ${
              theme === 'dark' 
                ? 'bg-gray-800 border-gray-700 text-white' 
                : 'bg-white border-gray-300 text-gray-900'
            } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
          >
            <option value="all">{t('infrastructure.servers.allServers')}</option>
            {servers.map(server => (
              <option key={server.id} value={server.id}>
                {server.hostname} - {server.ipAddress}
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
    </div>
  )
}

export default ServersDashboard
import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '../../hooks/useLanguage'
import { useTheme } from '../../hooks/useTheme'
import ServerConfiguration from '../../components/infrastructure/servers/ServerConfiguration'
import PerformanceAnalytics from '../../components/infrastructure/servers/PerformanceAnalytics'
import StorageManagement from '../../components/infrastructure/servers/StorageManagement'
import NetworkInterfaceManagement from '../../components/infrastructure/servers/NetworkInterfaceManagement'
import { mockServers, Server } from '../../data/mockServerData'
import { TabNavigation } from '../../components/common/TabNavigation'

const ServersDashboard = () => {
  const { t } = useTranslation('common')
  const { language } = useLanguage()
  const { theme } = useTheme()
  const [selectedServer, setSelectedServer] = useState<string>('all')
  const [activeTab, setActiveTab] = useState<string>('configuration')
  const [servers, setServers] = useState<Server[]>([])
  const [loading, setLoading] = useState(true)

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
    { id: 'configuration', label: t('infrastructure.servers.tabs.configuration') },
    { id: 'performance', label: t('infrastructure.servers.tabs.performance') },
    { id: 'storage', label: t('infrastructure.servers.tabs.storage') },
    { id: 'network', label: t('infrastructure.servers.tabs.network') }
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
      case 'configuration':
        return <ServerConfiguration servers={filteredServers} />
      case 'performance':
        return <PerformanceAnalytics servers={filteredServers} />
      case 'storage':
        return <StorageManagement servers={filteredServers} />
      case 'network':
        return <NetworkInterfaceManagement servers={filteredServers} />
      default:
        return <ServerConfiguration servers={filteredServers} />
    }
  }

  return (
    <div className={`p-6 ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      {/* Header */}
      <div className="mb-6">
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
  )
}

export default ServersDashboard
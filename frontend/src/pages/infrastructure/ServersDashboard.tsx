import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '../../hooks/useLanguage'
import { useTheme } from '../../hooks/useTheme'
import { mockServers } from '../../data/mockServerData'
import { TabNavigation } from '../../components/common/TabNavigation'
import ServerInventory from '../../components/infrastructure/servers/ServerInventory'
import ServerMonitoring from '../../components/infrastructure/servers/ServerMonitoring'
import HardwareLifecycle from '../../components/infrastructure/servers/HardwareLifecycle'
import ResourceAllocation from '../../components/infrastructure/servers/ResourceAllocation'

const ServersDashboard = () => {
  const { t } = useTranslation('common')
  const { language } = useLanguage()
  const { theme } = useTheme()
  const [activeTab, setActiveTab] = useState('inventory')
  const isRTL = language === 'fa'

  const tabs = [
    { id: 'inventory', label: t('infrastructure.servers.tabs.inventory') },
    { id: 'monitoring', label: t('infrastructure.servers.tabs.monitoring') },
    { id: 'lifecycle', label: t('infrastructure.servers.tabs.lifecycle') },
    { id: 'allocation', label: t('infrastructure.servers.tabs.allocation') },
    { id: 'configuration', label: t('infrastructure.servers.tabs.configuration') },
    { id: 'performance', label: t('infrastructure.servers.tabs.performance') },
    { id: 'remote', label: t('infrastructure.servers.tabs.remote') },
    { id: 'storage', label: t('infrastructure.servers.tabs.storage') },
    { id: 'virtualization', label: t('infrastructure.servers.tabs.virtualization') },
    { id: 'network', label: t('infrastructure.servers.tabs.network') },
    { id: 'maintenance', label: t('infrastructure.servers.tabs.maintenance') },
    { id: 'failure', label: t('infrastructure.servers.tabs.failure') },
    { id: 'capacity', label: t('infrastructure.servers.tabs.capacity') },
    { id: 'security', label: t('infrastructure.servers.tabs.security') },
    { id: 'costs', label: t('infrastructure.servers.tabs.costs') }
  ]

  const renderTabContent = () => {
    switch (activeTab) {
      case 'inventory':
        return <ServerInventory servers={mockServers} />
      case 'monitoring':
        return <ServerMonitoring servers={mockServers} />
      case 'lifecycle':
        return <HardwareLifecycle servers={mockServers} />
      case 'allocation':
        return <ResourceAllocation servers={mockServers} />
      case 'configuration':
        return (
          <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
            <h3 className="text-lg font-semibold mb-4">{t('infrastructure.servers.tabs.configuration')}</h3>
            <p className="text-gray-600 dark:text-gray-400">
              {t('infrastructure.servers.comingSoon')}
            </p>
          </div>
        )
      case 'performance':
        return (
          <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
            <h3 className="text-lg font-semibold mb-4">{t('infrastructure.servers.tabs.performance')}</h3>
            <p className="text-gray-600 dark:text-gray-400">
              {t('infrastructure.servers.comingSoon')}
            </p>
          </div>
        )
      case 'remote':
        return (
          <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
            <h3 className="text-lg font-semibold mb-4">{t('infrastructure.servers.tabs.remote')}</h3>
            <p className="text-gray-600 dark:text-gray-400">
              {t('infrastructure.servers.comingSoon')}
            </p>
          </div>
        )
      case 'storage':
        return (
          <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
            <h3 className="text-lg font-semibold mb-4">{t('infrastructure.servers.tabs.storage')}</h3>
            <p className="text-gray-600 dark:text-gray-400">
              {t('infrastructure.servers.comingSoon')}
            </p>
          </div>
        )
      case 'virtualization':
        return (
          <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
            <h3 className="text-lg font-semibold mb-4">{t('infrastructure.servers.tabs.virtualization')}</h3>
            <p className="text-gray-600 dark:text-gray-400">
              {t('infrastructure.servers.comingSoon')}
            </p>
          </div>
        )
      case 'network':
        return (
          <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
            <h3 className="text-lg font-semibold mb-4">{t('infrastructure.servers.tabs.network')}</h3>
            <p className="text-gray-600 dark:text-gray-400">
              {t('infrastructure.servers.comingSoon')}
            </p>
          </div>
        )
      case 'maintenance':
        return (
          <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
            <h3 className="text-lg font-semibold mb-4">{t('infrastructure.servers.tabs.maintenance')}</h3>
            <p className="text-gray-600 dark:text-gray-400">
              {t('infrastructure.servers.comingSoon')}
            </p>
          </div>
        )
      case 'failure':
        return (
          <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
            <h3 className="text-lg font-semibold mb-4">{t('infrastructure.servers.tabs.failure')}</h3>
            <p className="text-gray-600 dark:text-gray-400">
              {t('infrastructure.servers.comingSoon')}
            </p>
          </div>
        )
      case 'capacity':
        return (
          <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
            <h3 className="text-lg font-semibold mb-4">{t('infrastructure.servers.tabs.capacity')}</h3>
            <p className="text-gray-600 dark:text-gray-400">
              {t('infrastructure.servers.comingSoon')}
            </p>
          </div>
        )
      case 'security':
        return (
          <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
            <h3 className="text-lg font-semibold mb-4">{t('infrastructure.servers.tabs.security')}</h3>
            <p className="text-gray-600 dark:text-gray-400">
              {t('infrastructure.servers.comingSoon')}
            </p>
          </div>
        )
      case 'costs':
        return (
          <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
            <h3 className="text-lg font-semibold mb-4">{t('infrastructure.servers.tabs.costs')}</h3>
            <p className="text-gray-600 dark:text-gray-400">
              {t('infrastructure.servers.comingSoon')}
            </p>
          </div>
        )
      default:
        return <ServerInventory servers={mockServers} />
    }
  }

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'} p-6 ${isRTL ? 'dir-rtl' : ''}`}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            {t('infrastructure.servers.title')}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {t('infrastructure.servers.description')}
          </p>
        </div>

        <TabNavigation
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        <div className="mt-6">
          {renderTabContent()}
        </div>
      </div>
    </div>
  )
}

export default ServersDashboard
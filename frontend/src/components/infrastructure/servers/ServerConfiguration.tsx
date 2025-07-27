import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { useLanguage } from '../../../hooks/useLanguage'
import { Server, ConfigChange, generateConfigChanges } from '../../../data/mockServerData'

interface Props {
  servers: Server[]
}

const ServerConfiguration = ({ servers }: Props) => {
  const { t } = useTranslation('common')
  const { theme } = useTheme()
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'
  
  const [selectedServer, setSelectedServer] = useState<Server | null>(servers[0] || null)
  const [configChanges, setConfigChanges] = useState<ConfigChange[]>([])
  const [compareServers, setCompareServers] = useState<[Server | null, Server | null]>([null, null])
  const [showComparison, setShowComparison] = useState(false)

  useEffect(() => {
    // Generate configuration changes
    const changes = generateConfigChanges(servers)
    setConfigChanges(changes)
  }, [servers])

  const renderHardwareSpecs = (server: Server) => {
    const specs = [
      { label: t('infrastructure.servers.configuration.manufacturer'), value: server.hardware.manufacturer },
      { label: t('infrastructure.servers.configuration.model'), value: server.hardware.model },
      { label: t('infrastructure.servers.configuration.serialNumber'), value: server.hardware.serialNumber },
      { label: t('infrastructure.servers.configuration.biosVersion'), value: server.hardware.biosVersion },
      { label: t('infrastructure.servers.configuration.firmwareVersion'), value: server.hardware.firmwareVersion },
      { label: t('infrastructure.servers.configuration.cpu'), value: `${server.specifications.cpu.model} (${server.specifications.cpu.cores} cores / ${server.specifications.cpu.threads} threads @ ${server.specifications.cpu.speed}GHz)` },
      { label: t('infrastructure.servers.configuration.memory'), value: `${server.specifications.memory.total}GB ${server.specifications.memory.type} (${server.specifications.memory.slots} slots, max ${server.specifications.memory.maxCapacity}GB)` },
      { label: t('infrastructure.servers.configuration.storage'), value: `${server.specifications.storage.total}TB ${server.specifications.storage.type} (${server.specifications.storage.disks.length} disks)` },
      { label: t('infrastructure.servers.configuration.network'), value: `${server.specifications.network.interfaces.length} interfaces` },
      { label: t('infrastructure.servers.configuration.purchaseDate'), value: new Date(server.hardware.purchaseDate).toLocaleDateString() },
      { label: t('infrastructure.servers.configuration.warrantyExpiry'), value: new Date(server.hardware.warrantyExpiry).toLocaleDateString() }
    ]

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {specs.map((spec, index) => (
          <div key={index} className={`flex flex-col ${isRTL ? 'text-right' : 'text-left'}`}>
            <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {spec.label}
            </span>
            <span className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {spec.value}
            </span>
          </div>
        ))}
      </div>
    )
  }

  const getChangeStatusColor = (status: ConfigChange['status']) => {
    const colors = {
      pending: 'text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/20',
      applied: 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/20',
      failed: 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/20',
      rolled_back: 'text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-900/20'
    }
    return colors[status]
  }

  const getChangeImpactColor = (impact: string | undefined) => {
    const colors: Record<string, string> = {
      low: 'text-green-600 dark:text-green-400',
      medium: 'text-yellow-600 dark:text-yellow-400',
      high: 'text-red-600 dark:text-red-400',
      restart_required: 'text-orange-600 dark:text-orange-400',
      no_impact: 'text-gray-600 dark:text-gray-400'
    }
    return colors[impact || 'no_impact'] || colors.no_impact
  }

  const renderComparisonTable = () => {
    if (!compareServers[0] || !compareServers[1]) return null

    const compareItems = [
      { label: t('infrastructure.servers.configuration.hostname'), values: [compareServers[0].hostname, compareServers[1].hostname] },
      { label: t('infrastructure.servers.configuration.type'), values: [compareServers[0].type, compareServers[1].type] },
      { label: t('infrastructure.servers.configuration.cpu'), values: [
        `${compareServers[0].specifications.cpu.model} (${compareServers[0].specifications.cpu.cores} cores)`,
        `${compareServers[1].specifications.cpu.model} (${compareServers[1].specifications.cpu.cores} cores)`
      ]},
      { label: t('infrastructure.servers.configuration.memory'), values: [
        `${compareServers[0].specifications.memory.total}GB`,
        `${compareServers[1].specifications.memory.total}GB`
      ]},
      { label: t('infrastructure.servers.configuration.storage'), values: [
        `${compareServers[0].specifications.storage.total}TB`,
        `${compareServers[1].specifications.storage.total}TB`
      ]},
      { label: t('infrastructure.servers.configuration.powerUsage'), values: [
        `${compareServers[0].performance.powerConsumption}W`,
        `${compareServers[1].performance.powerConsumption}W`
      ]},
      { label: t('infrastructure.servers.configuration.location'), values: [compareServers[0].location, compareServers[1].location] },
      { label: t('infrastructure.servers.configuration.status'), values: [compareServers[0].status, compareServers[1].status] }
    ]

    return (
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
              <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('infrastructure.servers.configuration.attribute')}
              </th>
              <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {compareServers[0].hostname}
              </th>
              <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {compareServers[1].hostname}
              </th>
            </tr>
          </thead>
          <tbody>
            {compareItems.map((item, index) => {
              const isDifferent = item.values[0] !== item.values[1]
              return (
                <tr key={index} className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                  <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                    {item.label}
                  </td>
                  <td className={`px-4 py-3 text-sm ${isDifferent ? 'font-semibold' : ''} ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                    {item.values[0]}
                  </td>
                  <td className={`px-4 py-3 text-sm ${isDifferent ? 'font-semibold' : ''} ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                    {item.values[1]}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    )
  }

  return (
    <div className={`space-y-6 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Server Selection */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.servers.configuration.selectServer')}
        </h3>
        <select
          value={selectedServer?.id || ''}
          onChange={(e) => {
            const server = servers.find(s => s.id === e.target.value)
            setSelectedServer(server || null)
          }}
          className={`w-full px-4 py-2 rounded-lg border ${
            theme === 'dark' 
              ? 'bg-gray-700 border-gray-600 text-white' 
              : 'bg-white border-gray-300 text-gray-900'
          } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
        >
          {servers.map(server => (
            <option key={server.id} value={server.id}>
              {server.hostname} - {server.ipAddress} ({server.type})
            </option>
          ))}
        </select>
      </div>

      {/* Hardware Specifications */}
      {selectedServer && (
        <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.servers.configuration.hardwareSpecifications')}
          </h3>
          {renderHardwareSpecs(selectedServer)}
        </div>
      )}

      {/* BIOS/Firmware Information */}
      {selectedServer && (
        <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.servers.configuration.biosFirmware')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.servers.configuration.biosVersion')}
              </h4>
              <p className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {selectedServer.hardware.biosVersion}
              </p>
              <button className={`mt-2 text-sm ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'} hover:underline`}>
                {t('infrastructure.servers.configuration.checkUpdates')}
              </button>
            </div>
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.servers.configuration.firmwareVersion')}
              </h4>
              <p className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {selectedServer.hardware.firmwareVersion}
              </p>
              <button className={`mt-2 text-sm ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'} hover:underline`}>
                {t('infrastructure.servers.configuration.viewDetails')}
              </button>
            </div>
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.servers.configuration.lastUpdate')}
              </h4>
              <p className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {new Date(selectedServer.hardware.lastMaintenanceDate).toLocaleDateString()}
              </p>
              <button className={`mt-2 text-sm ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'} hover:underline`}>
                {t('infrastructure.servers.configuration.scheduleUpdate')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Configuration Changes History */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.servers.configuration.changeHistory')}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.configuration.timestamp')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.configuration.server')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.configuration.component')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.configuration.change')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.configuration.user')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.configuration.status')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.configuration.impact')}
                </th>
              </tr>
            </thead>
            <tbody>
              {configChanges
                .filter(change => !selectedServer || change.serverId === selectedServer.id)
                .slice(0, 10)
                .map((change) => {
                  const server = servers.find(s => s.id === change.serverId)
                  return (
                    <tr key={change.id} className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                      <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                        {new Date(change.timestamp).toLocaleString()}
                      </td>
                      <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                        {server?.hostname || 'Unknown'}
                      </td>
                      <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                        {change.component || change.type}
                      </td>
                      <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                        <span className="line-through text-red-500">{change.oldValue}</span>
                        {' → '}
                        <span className="text-green-500">{change.newValue}</span>
                      </td>
                      <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                        {change.user}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getChangeStatusColor(change.status)}`}>
                          {t(`infrastructure.servers.configuration.status.${change.status}`)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-sm font-medium ${getChangeImpactColor(change.impact)}`}>
                          {change.impact ? t(`infrastructure.servers.configuration.impact.${change.impact}`) : '-'}
                        </span>
                      </td>
                    </tr>
                  )
                })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Configuration Comparison */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.servers.configuration.comparison')}
          </h3>
          <button
            onClick={() => setShowComparison(!showComparison)}
            className={`px-4 py-2 rounded-lg ${
              theme === 'dark'
                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                : 'bg-blue-500 hover:bg-blue-600 text-white'
            } transition-colors`}
          >
            {showComparison 
              ? t('infrastructure.servers.configuration.hideComparison')
              : t('infrastructure.servers.configuration.showComparison')
            }
          </button>
        </div>

        {showComparison && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.configuration.server1')}
                </label>
                <select
                  value={compareServers[0]?.id || ''}
                  onChange={(e) => {
                    const server = servers.find(s => s.id === e.target.value)
                    setCompareServers([server || null, compareServers[1]])
                  }}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    theme === 'dark' 
                      ? 'bg-gray-700 border-gray-600 text-white' 
                      : 'bg-white border-gray-300 text-gray-900'
                  } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                >
                  <option value="">{t('infrastructure.servers.configuration.selectServer')}</option>
                  {servers.map(server => (
                    <option key={server.id} value={server.id}>
                      {server.hostname} - {server.ipAddress}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.configuration.server2')}
                </label>
                <select
                  value={compareServers[1]?.id || ''}
                  onChange={(e) => {
                    const server = servers.find(s => s.id === e.target.value)
                    setCompareServers([compareServers[0], server || null])
                  }}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    theme === 'dark' 
                      ? 'bg-gray-700 border-gray-600 text-white' 
                      : 'bg-white border-gray-300 text-gray-900'
                  } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                >
                  <option value="">{t('infrastructure.servers.configuration.selectServer')}</option>
                  {servers.map(server => (
                    <option key={server.id} value={server.id}>
                      {server.hostname} - {server.ipAddress}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {compareServers[0] && compareServers[1] && (
              <div className="mt-4">
                {renderComparisonTable()}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default ServerConfiguration
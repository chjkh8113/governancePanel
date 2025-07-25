import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '../../../hooks/useLanguage'
import { useTheme } from '../../../hooks/useTheme'
import { Server } from '../../../data/mockServerData'

interface ServerInventoryProps {
  servers: Server[]
  onServerSelect?: (serverId: string) => void
}

const ServerInventory = ({ servers, onServerSelect }: ServerInventoryProps) => {
  const { t } = useTranslation('common')
  const { language } = useLanguage()
  const { theme } = useTheme()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState<string>('all')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [selectedServers, setSelectedServers] = useState<string[]>([])
  const isRTL = language === 'fa'

  // Filter servers based on search and filters
  const filteredServers = servers.filter(server => {
    const matchesSearch = server.hostname.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         server.ipAddress.includes(searchTerm) ||
                         (server.customer?.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesType = filterType === 'all' || server.type === filterType
    const matchesStatus = filterStatus === 'all' || server.status === filterStatus
    
    return matchesSearch && matchesType && matchesStatus
  })

  // Calculate quick stats
  const stats = {
    total: servers.length,
    active: servers.filter(s => s.status === 'online').length,
    inactive: servers.filter(s => s.status === 'offline').length,
    maintenance: servers.filter(s => s.status === 'maintenance').length,
    warning: servers.filter(s => s.status === 'warning').length,
    critical: servers.filter(s => s.status === 'critical').length,
    totalCPU: servers.reduce((acc, s) => acc + s.specifications.cpu.cores, 0),
    totalRAM: servers.reduce((acc, s) => acc + s.specifications.memory.total, 0),
    totalStorage: servers.reduce((acc, s) => acc + s.specifications.storage.total, 0),
    avgCPUUsage: servers.reduce((acc, s) => acc + s.specifications.cpu.usage, 0) / servers.length || 0
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500'
      case 'offline': return 'bg-gray-500'
      case 'maintenance': return 'bg-blue-500'
      case 'warning': return 'bg-yellow-500'
      case 'critical': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  const handleSelectAll = () => {
    if (selectedServers.length === filteredServers.length) {
      setSelectedServers([])
    } else {
      setSelectedServers(filteredServers.map(s => s.id))
    }
  }

  const handleSelectServer = (serverId: string) => {
    if (selectedServers.includes(serverId)) {
      setSelectedServers(selectedServers.filter(id => id !== serverId))
    } else {
      setSelectedServers([...selectedServers, serverId])
    }
  }

  return (
    <div className={`space-y-6 ${isRTL ? 'dir-rtl' : ''}`}>
      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
          <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.inventory.totalServers')}</p>
          <p className="text-2xl font-bold">{stats.total}</p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
          <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.inventory.active')}</p>
          <p className="text-2xl font-bold text-green-500">{stats.active}</p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
          <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.inventory.inactive')}</p>
          <p className="text-2xl font-bold text-gray-500">{stats.inactive}</p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
          <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.inventory.maintenance')}</p>
          <p className="text-2xl font-bold text-blue-500">{stats.maintenance}</p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
          <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.inventory.totalCPU')}</p>
          <p className="text-2xl font-bold">{stats.totalCPU}</p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
          <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.inventory.totalRAM')}</p>
          <p className="text-2xl font-bold">{stats.totalRAM} GB</p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
          <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.inventory.totalStorage')}</p>
          <p className="text-2xl font-bold">{stats.totalStorage} TB</p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
          <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.inventory.avgCPU')}</p>
          <p className="text-2xl font-bold">{stats.avgCPUUsage.toFixed(1)}%</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
        <div className="flex flex-wrap gap-4 mb-4">
          <div className="flex-1 min-w-[300px]">
            <input
              type="text"
              placeholder={t('infrastructure.servers.inventory.searchPlaceholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full px-4 py-2 rounded-lg border ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300'
              } focus:ring-2 focus:ring-blue-500`}
            />
          </div>
          
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className={`px-4 py-2 rounded-lg border ${
              theme === 'dark' 
                ? 'bg-gray-700 border-gray-600 text-white' 
                : 'bg-white border-gray-300'
            } focus:ring-2 focus:ring-blue-500`}
          >
            <option value="all">{t('infrastructure.servers.inventory.allTypes')}</option>
            <option value="physical">{t('infrastructure.servers.inventory.physical')}</option>
            <option value="virtual">{t('infrastructure.servers.inventory.virtual')}</option>
            <option value="blade">{t('infrastructure.servers.inventory.blade')}</option>
            <option value="storage">{t('infrastructure.servers.inventory.storage')}</option>
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className={`px-4 py-2 rounded-lg border ${
              theme === 'dark' 
                ? 'bg-gray-700 border-gray-600 text-white' 
                : 'bg-white border-gray-300'
            } focus:ring-2 focus:ring-blue-500`}
          >
            <option value="all">{t('infrastructure.servers.inventory.allStatuses')}</option>
            <option value="online">{t('infrastructure.servers.inventory.online')}</option>
            <option value="offline">{t('infrastructure.servers.inventory.offline')}</option>
            <option value="maintenance">{t('infrastructure.servers.inventory.maintenance')}</option>
            <option value="warning">{t('infrastructure.servers.inventory.warning')}</option>
            <option value="critical">{t('infrastructure.servers.inventory.critical')}</option>
          </select>

          <button
            className={`px-6 py-2 rounded-lg font-medium ${
              theme === 'dark'
                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                : 'bg-blue-500 hover:bg-blue-600 text-white'
            }`}
          >
            {t('infrastructure.servers.inventory.export')}
          </button>
        </div>

        {/* Bulk Actions */}
        {selectedServers.length > 0 && (
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <span className="text-sm">
              {selectedServers.length} {t('infrastructure.servers.inventory.selected')}
            </span>
            <div className="flex gap-2 mt-2">
              <button className="px-4 py-1 text-sm rounded bg-green-500 text-white hover:bg-green-600">
                {t('infrastructure.servers.inventory.bulkStart')}
              </button>
              <button className="px-4 py-1 text-sm rounded bg-red-500 text-white hover:bg-red-600">
                {t('infrastructure.servers.inventory.bulkStop')}
              </button>
              <button className="px-4 py-1 text-sm rounded bg-yellow-500 text-white hover:bg-yellow-600">
                {t('infrastructure.servers.inventory.bulkRestart')}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Server List */}
      <div className={`rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow overflow-hidden`}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className={`${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <tr>
                <th className="px-4 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedServers.length === filteredServers.length && filteredServers.length > 0}
                    onChange={handleSelectAll}
                    className="rounded"
                  />
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.inventory.status')}</th>
                <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.inventory.hostname')}</th>
                <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.inventory.ipAddress')}</th>
                <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.inventory.type')}</th>
                <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.inventory.location')}</th>
                <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.inventory.customer')}</th>
                <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.inventory.cpu')}</th>
                <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.inventory.memory')}</th>
                <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.inventory.storage')}</th>
                <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.inventory.actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredServers.map((server) => (
                <tr 
                  key={server.id} 
                  className={`hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer ${
                    selectedServers.includes(server.id) ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                  }`}
                  onClick={() => onServerSelect?.(server.id)}
                >
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={selectedServers.includes(server.id)}
                      onChange={() => handleSelectServer(server.id)}
                      className="rounded"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-block w-3 h-3 rounded-full ${getStatusColor(server.status)}`}></span>
                  </td>
                  <td className="px-4 py-3 font-medium">{server.hostname}</td>
                  <td className="px-4 py-3 font-mono text-sm">{server.ipAddress}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-xs ${
                      theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'
                    }`}>
                      {t(`infrastructure.servers.inventory.${server.type}`)}
                    </span>
                  </td>
                  <td className="px-4 py-3">{server.location}</td>
                  <td className="px-4 py-3">{server.customer || '-'}</td>
                  <td className="px-4 py-3">
                    <div className="text-sm">
                      <div>{server.specifications.cpu.cores} cores</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {server.specifications.cpu.usage}% used
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm">
                      <div>{server.specifications.memory.total} GB</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {((server.specifications.memory.used / server.specifications.memory.total) * 100).toFixed(0)}% used
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm">
                      <div>{server.specifications.storage.total} TB</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {((server.specifications.storage.used / server.specifications.storage.total) * 100).toFixed(0)}% used
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <div className="flex gap-2">
                      <button
                        className="text-blue-500 hover:text-blue-700"
                        title={t('infrastructure.servers.inventory.view')}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>
                      <button
                        className="text-green-500 hover:text-green-700"
                        title={t('infrastructure.servers.inventory.console')}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </button>
                      <button
                        className="text-yellow-500 hover:text-yellow-700"
                        title={t('infrastructure.servers.inventory.restart')}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default ServerInventory
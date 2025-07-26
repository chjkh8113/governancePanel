import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { useLanguage } from '../../../hooks/useLanguage'
import { Server } from '../../../data/mockServerData'

interface Props {
  servers: Server[]
  onServerSelect?: (serverId: string) => void
}

const ServerInventory = ({ servers, onServerSelect }: Props) => {
  const { t } = useTranslation('common')
  const { theme } = useTheme()
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'
  
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState<string>('all')
  const [filterStatus, setFilterStatus] = useState<string>('all')

  const filteredServers = servers.filter(server => {
    const matchesSearch = server.hostname.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         server.ipAddress.includes(searchTerm) ||
                         server.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' || server.type === filterType
    const matchesStatus = filterStatus === 'all' || server.status === filterStatus
    
    return matchesSearch && matchesType && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'text-green-600 dark:text-green-400'
      case 'offline': return 'text-red-600 dark:text-red-400'
      case 'maintenance': return 'text-yellow-600 dark:text-yellow-400'
      default: return 'text-gray-600 dark:text-gray-400'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'web': return '🌐'
      case 'database': return '🗄️'
      case 'application': return '📱'
      case 'storage': return '💾'
      case 'virtual': return '🖥️'
      case 'physical': return '🖲️'
      default: return '📡'
    }
  }

  return (
    <div className={`space-y-6 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Search and Filters */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <input
              type="text"
              placeholder={t('common.search')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full px-4 py-2 rounded-lg border ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            />
          </div>
          <div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className={`w-full px-4 py-2 rounded-lg border ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            >
              <option value="all">{t('common.allTypes')}</option>
              <option value="web">{t('infrastructure.servers.types.web')}</option>
              <option value="database">{t('infrastructure.servers.types.database')}</option>
              <option value="application">{t('infrastructure.servers.types.application')}</option>
              <option value="storage">{t('infrastructure.servers.types.storage')}</option>
              <option value="virtual">{t('infrastructure.servers.types.virtual')}</option>
              <option value="physical">{t('infrastructure.servers.types.physical')}</option>
            </select>
          </div>
          <div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className={`w-full px-4 py-2 rounded-lg border ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            >
              <option value="all">{t('common.allStatuses')}</option>
              <option value="online">{t('common.status.online')}</option>
              <option value="offline">{t('common.status.offline')}</option>
              <option value="maintenance">{t('common.status.maintenance')}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Server Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServers.map((server) => (
          <div
            key={server.id}
            className={`p-6 rounded-lg shadow-lg ${
              theme === 'dark' ? 'bg-gray-800' : 'bg-white'
            } hover:shadow-xl transition-shadow cursor-pointer`}
            onClick={() => onServerSelect?.(server.id)}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  <span className="mr-2">{getTypeIcon(server.type)}</span>
                  {server.hostname}
                </h3>
                <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  {server.ipAddress}
                </p>
              </div>
              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(server.status)}`}>
                {t(`common.status.${server.status}`)}
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  {t('infrastructure.servers.location')}:
                </span>
                <span className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {server.location}
                </span>
              </div>
              <div className="flex justify-between">
                <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  {t('infrastructure.servers.rack')}:
                </span>
                <span className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {server.rackPosition}
                </span>
              </div>
              <div className="flex justify-between">
                <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  {t('infrastructure.servers.cpu')}:
                </span>
                <span className={`text-sm font-medium ${
                  server.specifications.cpu.usage > 80 ? 'text-red-600' :
                  server.specifications.cpu.usage > 60 ? 'text-yellow-600' :
                  'text-green-600'
                }`}>
                  {server.specifications.cpu.usage}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  {t('infrastructure.servers.memory')}:
                </span>
                <span className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {server.specifications.memory.used}GB / {server.specifications.memory.total}GB
                </span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onServerSelect?.(server.id)
                }}
                className={`text-sm ${
                  theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
                } hover:underline`}
              >
                {t('common.viewDetails')} →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Stats */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.servers.summary')}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('infrastructure.servers.totalServers')}
            </p>
            <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {servers.length}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('infrastructure.servers.online')}
            </p>
            <p className={`text-2xl font-bold text-green-600`}>
              {servers.filter(s => s.status === 'online').length}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('infrastructure.servers.offline')}
            </p>
            <p className={`text-2xl font-bold text-red-600`}>
              {servers.filter(s => s.status === 'offline').length}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('infrastructure.servers.maintenance')}
            </p>
            <p className={`text-2xl font-bold text-yellow-600`}>
              {servers.filter(s => s.status === 'maintenance').length}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ServerInventory
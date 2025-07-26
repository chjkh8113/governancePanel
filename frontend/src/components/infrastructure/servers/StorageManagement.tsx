import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { useLanguage } from '../../../hooks/useLanguage'
import { Server } from '../../../data/mockServerData'
import { Doughnut, Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions
} from 'chart.js'

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

interface Props {
  servers: Server[]
}

const StorageManagement = ({ servers }: Props) => {
  const { t } = useTranslation('common')
  const { theme } = useTheme()
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'
  
  const [selectedServer, setSelectedServer] = useState<Server | null>(servers[0] || null)
  const [showRAIDConfig, setShowRAIDConfig] = useState(false)
  const [showAddDisk, setShowAddDisk] = useState(false)

  const getHealthColor = (health: string) => {
    switch (health) {
      case 'good': return { bg: 'bg-green-100 dark:bg-green-900/20', text: 'text-green-600 dark:text-green-400' }
      case 'warning': return { bg: 'bg-yellow-100 dark:bg-yellow-900/20', text: 'text-yellow-600 dark:text-yellow-400' }
      case 'critical': return { bg: 'bg-red-100 dark:bg-red-900/20', text: 'text-red-600 dark:text-red-400' }
      default: return { bg: 'bg-gray-100 dark:bg-gray-900/20', text: 'text-gray-600 dark:text-gray-400' }
    }
  }

  const getTempColor = (temp: number) => {
    if (temp >= 50) return 'text-red-600 dark:text-red-400'
    if (temp >= 40) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-green-600 dark:text-green-400'
  }

  const formatSize = (gb: number): string => {
    if (gb >= 1000) {
      return `${(gb / 1000).toFixed(1)} TB`
    }
    return `${gb} GB`
  }

  const calculateTotalStorage = () => {
    return servers.reduce((total, server) => total + server.specifications.storage.total, 0)
  }

  const calculateUsedStorage = () => {
    return servers.reduce((total, server) => total + server.specifications.storage.used, 0)
  }

  // Storage capacity chart data
  const storageCapacityData = selectedServer ? {
    labels: [
      t('infrastructure.servers.storage.used'),
      t('infrastructure.servers.storage.available')
    ],
    datasets: [{
      data: [
        selectedServer.specifications.storage.used,
        selectedServer.specifications.storage.total - selectedServer.specifications.storage.used
      ],
      backgroundColor: [
        theme === 'dark' ? '#ef4444' : '#dc2626',
        theme === 'dark' ? '#374151' : '#e5e7eb'
      ],
      borderWidth: 0
    }]
  } : null

  // Storage types distribution
  const storageTypesData = {
    labels: ['SSD', 'HDD', 'NVMe', 'Hybrid'],
    datasets: [{
      label: t('infrastructure.servers.storage.storageTypes'),
      data: [
        servers.filter(s => s.specifications.storage.type === 'SSD').length,
        servers.filter(s => s.specifications.storage.type === 'HDD').length,
        servers.filter(s => s.specifications.storage.type === 'NVMe').length,
        servers.filter(s => s.specifications.storage.type === 'Hybrid').length
      ],
      backgroundColor: [
        'rgba(59, 130, 246, 0.8)',
        'rgba(34, 197, 94, 0.8)',
        'rgba(168, 85, 247, 0.8)',
        'rgba(251, 191, 36, 0.8)'
      ],
      borderWidth: 0
    }]
  }

  const chartOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' }
        }
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const value = context.parsed as number
            const total = selectedServer?.specifications.storage.total || 0
            const percentage = ((value / total) * 100).toFixed(1)
            return `${context.label}: ${formatSize(value * 1000)} (${percentage}%)`
          }
        }
      }
    }
  }

  const barOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      x: {
        ticks: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' }
        },
        grid: {
          display: false
        }
      },
      y: {
        ticks: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' }
        },
        grid: {
          color: theme === 'dark' ? '#374151' : '#e5e7eb'
        }
      }
    }
  }

  const renderDiskDetails = () => {
    if (!selectedServer) return null

    return (
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
              <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('infrastructure.servers.storage.diskId')}
              </th>
              <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('infrastructure.servers.storage.type')}
              </th>
              <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('infrastructure.servers.storage.size')}
              </th>
              <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('infrastructure.servers.storage.health')}
              </th>
              <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('infrastructure.servers.storage.temperature')}
              </th>
              <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('infrastructure.servers.storage.actions')}
              </th>
            </tr>
          </thead>
          <tbody>
            {selectedServer.specifications.storage.disks.map((disk) => {
              const healthColors = getHealthColor(disk.health)
              return (
                <tr key={disk.id} className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                  <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                    {disk.id}
                  </td>
                  <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                    {disk.type}
                  </td>
                  <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                    {formatSize(disk.size)}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${healthColors.bg} ${healthColors.text}`}>
                      {t(`infrastructure.servers.storage.health.${disk.health}`)}
                    </span>
                  </td>
                  <td className={`px-4 py-3 text-sm font-medium ${getTempColor(disk.temperature)}`}>
                    {disk.temperature}°C
                  </td>
                  <td className="px-4 py-3">
                    <button className={`text-sm ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'} hover:underline mr-2`}>
                      {t('infrastructure.servers.storage.viewSMART')}
                    </button>
                    {disk.health !== 'good' && (
                      <button className={`text-sm ${theme === 'dark' ? 'text-red-400' : 'text-red-600'} hover:underline`}>
                        {t('infrastructure.servers.storage.replace')}
                      </button>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    )
  }

  const renderStorageOverview = () => {
    const totalStorage = calculateTotalStorage()
    const usedStorage = calculateUsedStorage()
    const availableStorage = totalStorage - usedStorage
    const utilizationPercentage = (usedStorage / totalStorage) * 100

    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.servers.storage.totalCapacity')}
          </h4>
          <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {formatSize(totalStorage * 1000)}
          </p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.servers.storage.usedCapacity')}
          </h4>
          <p className={`text-2xl font-bold ${utilizationPercentage > 80 ? 'text-red-600' : utilizationPercentage > 60 ? 'text-yellow-600' : 'text-green-600'}`}>
            {formatSize(usedStorage * 1000)}
          </p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.servers.storage.availableCapacity')}
          </h4>
          <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {formatSize(availableStorage * 1000)}
          </p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.servers.storage.utilization')}
          </h4>
          <p className={`text-2xl font-bold ${utilizationPercentage > 80 ? 'text-red-600' : utilizationPercentage > 60 ? 'text-yellow-600' : 'text-green-600'}`}>
            {utilizationPercentage.toFixed(1)}%
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className={`space-y-6 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Storage Overview */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.servers.storage.overview')}
        </h3>
        {renderStorageOverview()}
      </div>

      {/* Server Selection and Storage Details */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.servers.storage.serverStorage')}
          </h3>
          <select
            value={selectedServer?.id || ''}
            onChange={(e) => {
              const server = servers.find(s => s.id === e.target.value)
              setSelectedServer(server || null)
            }}
            className={`px-4 py-2 rounded-lg border ${
              theme === 'dark' 
                ? 'bg-gray-700 border-gray-600 text-white' 
                : 'bg-white border-gray-300 text-gray-900'
            } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
          >
            {servers.map(server => (
              <option key={server.id} value={server.id}>
                {server.hostname} - {server.ipAddress}
              </option>
            ))}
          </select>
        </div>

        {selectedServer && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Storage Capacity Chart */}
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <h4 className={`text-sm font-medium mb-4 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.servers.storage.capacityChart')}
              </h4>
              <div className="h-48">
                {storageCapacityData && <Doughnut data={storageCapacityData} options={chartOptions} />}
              </div>
            </div>

            {/* Storage Info */}
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'} col-span-2`}>
              <h4 className={`text-sm font-medium mb-4 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.servers.storage.storageInfo')}
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    {t('infrastructure.servers.storage.type')}
                  </p>
                  <p className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {selectedServer.specifications.storage.type}
                  </p>
                </div>
                <div>
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    {t('infrastructure.servers.storage.totalDisks')}
                  </p>
                  <p className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {selectedServer.specifications.storage.disks.length}
                  </p>
                </div>
                <div>
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    {t('infrastructure.servers.storage.capacity')}
                  </p>
                  <p className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {formatSize(selectedServer.specifications.storage.total * 1000)}
                  </p>
                </div>
                <div>
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    {t('infrastructure.servers.storage.used')}
                  </p>
                  <p className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {formatSize(selectedServer.specifications.storage.used * 1000)} 
                    ({((selectedServer.specifications.storage.used / selectedServer.specifications.storage.total) * 100).toFixed(1)}%)
                  </p>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => setShowRAIDConfig(!showRAIDConfig)}
                  className={`px-4 py-2 rounded-lg text-sm ${
                    theme === 'dark'
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
                      : 'bg-blue-500 hover:bg-blue-600 text-white'
                  } transition-colors`}
                >
                  {t('infrastructure.servers.storage.raidConfig')}
                </button>
                <button
                  onClick={() => setShowAddDisk(!showAddDisk)}
                  className={`px-4 py-2 rounded-lg text-sm ${
                    theme === 'dark'
                      ? 'bg-green-600 hover:bg-green-700 text-white'
                      : 'bg-green-500 hover:bg-green-600 text-white'
                  } transition-colors`}
                >
                  {t('infrastructure.servers.storage.addDisk')}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Disk Details */}
      {selectedServer && (
        <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.servers.storage.diskDetails')}
          </h3>
          {renderDiskDetails()}
        </div>
      )}

      {/* Storage Types Distribution */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.servers.storage.typeDistribution')}
        </h3>
        <div className="h-64">
          <Bar data={storageTypesData} options={barOptions} />
        </div>
      </div>

      {/* RAID Configuration Modal */}
      {showRAIDConfig && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`p-6 rounded-lg shadow-xl max-w-2xl w-full ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {t('infrastructure.servers.storage.raidConfiguration')}
            </h3>
            <div className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.storage.raidLevel')}
                </label>
                <select className={`w-full px-4 py-2 rounded-lg border ${
                  theme === 'dark' 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}>
                  <option value="raid0">RAID 0 (Striping)</option>
                  <option value="raid1">RAID 1 (Mirroring)</option>
                  <option value="raid5">RAID 5 (Striping with Parity)</option>
                  <option value="raid6">RAID 6 (Double Parity)</option>
                  <option value="raid10">RAID 10 (Mirrored Stripes)</option>
                </select>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setShowRAIDConfig(false)}
                  className={`px-4 py-2 rounded-lg ${
                    theme === 'dark'
                      ? 'bg-gray-600 hover:bg-gray-700 text-white'
                      : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                  } transition-colors`}
                >
                  {t('common.cancel')}
                </button>
                <button
                  onClick={() => setShowRAIDConfig(false)}
                  className={`px-4 py-2 rounded-lg ${
                    theme === 'dark'
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
                      : 'bg-blue-500 hover:bg-blue-600 text-white'
                  } transition-colors`}
                >
                  {t('common.apply')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default StorageManagement
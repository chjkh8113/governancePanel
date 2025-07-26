import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { useLanguage } from '../../../hooks/useLanguage'
import { Server } from '../../../data/mockServerData'
import { Line, Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
)

interface Props {
  servers: Server[]
}

const NetworkInterfaceManagement = ({ servers }: Props) => {
  const { t } = useTranslation('common')
  const { theme } = useTheme()
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'
  
  const [selectedServer, setSelectedServer] = useState<Server | null>(servers[0] || null)
  const [showVLANConfig, setShowVLANConfig] = useState(false)
  const [showTeamingConfig, setShowTeamingConfig] = useState(false)

  const getStatusColor = (status: string) => {
    return status === 'up' 
      ? { bg: 'bg-green-100 dark:bg-green-900/20', text: 'text-green-600 dark:text-green-400' }
      : { bg: 'bg-red-100 dark:bg-red-900/20', text: 'text-red-600 dark:text-red-400' }
  }

  const getUtilizationColor = (utilization: number) => {
    if (utilization >= 80) return 'text-red-600 dark:text-red-400'
    if (utilization >= 60) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-green-600 dark:text-green-400'
  }

  // Network utilization chart
  const networkUtilizationData = selectedServer ? {
    labels: selectedServer.specifications.network.interfaces.map(i => i.name),
    datasets: [{
      label: t('infrastructure.servers.network.utilization'),
      data: selectedServer.specifications.network.interfaces.map(i => i.utilization),
      backgroundColor: selectedServer.specifications.network.interfaces.map(i => 
        i.utilization >= 80 ? 'rgba(239, 68, 68, 0.8)' :
        i.utilization >= 60 ? 'rgba(251, 191, 36, 0.8)' :
        'rgba(34, 197, 94, 0.8)'
      ),
      borderWidth: 0
    }]
  } : null

  // Network bandwidth history (mock data)
  const generateBandwidthHistory = () => {
    const labels = Array.from({ length: 24 }, (_, i) => `${i}:00`)
    const inData = labels.map(() => Math.random() * 1000)
    const outData = labels.map(() => Math.random() * 800)
    
    return {
      labels,
      datasets: [
        {
          label: t('infrastructure.servers.network.inbound'),
          data: inData,
          borderColor: 'rgb(59, 130, 246)',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          fill: true,
          tension: 0.4
        },
        {
          label: t('infrastructure.servers.network.outbound'),
          data: outData,
          borderColor: 'rgb(168, 85, 247)',
          backgroundColor: 'rgba(168, 85, 247, 0.1)',
          fill: true,
          tension: 0.4
        }
      ]
    }
  }

  const chartOptions: ChartOptions<'bar'> = {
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
          font: { family: isRTL ? 'Vazir' : 'inherit' },
          callback: (value) => `${value}%`
        },
        grid: {
          color: theme === 'dark' ? '#374151' : '#e5e7eb'
        },
        max: 100
      }
    }
  }

  const lineOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' }
        }
      }
    },
    scales: {
      x: {
        display: false
      },
      y: {
        ticks: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' },
          callback: (value) => `${value} Mbps`
        },
        grid: {
          color: theme === 'dark' ? '#374151' : '#e5e7eb'
        }
      }
    }
  }

  const renderInterfaceDetails = () => {
    if (!selectedServer) return null

    return (
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
              <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('infrastructure.servers.network.interface')}
              </th>
              <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('infrastructure.servers.network.speed')}
              </th>
              <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('infrastructure.servers.network.status')}
              </th>
              <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('infrastructure.servers.network.utilization')}
              </th>
              <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('infrastructure.servers.network.vlan')}
              </th>
              <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('infrastructure.servers.network.actions')}
              </th>
            </tr>
          </thead>
          <tbody>
            {selectedServer.specifications.network.interfaces.map((iface) => {
              const statusColors = getStatusColor(iface.status)
              return (
                <tr key={iface.id} className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                  <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                    {iface.name}
                  </td>
                  <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                    {iface.speed} Gbps
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusColors.bg} ${statusColors.text}`}>
                      {t(`infrastructure.servers.network.status.${iface.status}`)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center">
                      <div className="w-24 bg-gray-200 dark:bg-gray-600 rounded-full h-2 mr-2">
                        <div
                          className={`h-2 rounded-full ${
                            iface.utilization >= 80 ? 'bg-red-500' :
                            iface.utilization >= 60 ? 'bg-yellow-500' :
                            'bg-green-500'
                          }`}
                          style={{ width: `${iface.utilization}%` }}
                        />
                      </div>
                      <span className={`text-sm font-medium ${getUtilizationColor(iface.utilization)}`}>
                        {iface.utilization}%
                      </span>
                    </div>
                  </td>
                  <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                    {iface.vlan || '-'}
                  </td>
                  <td className="px-4 py-3">
                    <button className={`text-sm ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'} hover:underline mr-2`}>
                      {t('infrastructure.servers.network.configure')}
                    </button>
                    {iface.status === 'down' && (
                      <button className={`text-sm ${theme === 'dark' ? 'text-green-400' : 'text-green-600'} hover:underline`}>
                        {t('infrastructure.servers.network.enable')}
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

  const renderNetworkSummary = () => {
    const totalInterfaces = servers.reduce((sum, server) => sum + server.specifications.network.interfaces.length, 0)
    const activeInterfaces = servers.reduce((sum, server) => 
      sum + server.specifications.network.interfaces.filter(i => i.status === 'up').length, 0
    )
    const totalBandwidth = servers.reduce((sum, server) => 
      sum + server.specifications.network.interfaces.reduce((s, i) => s + i.speed, 0), 0
    )
    const avgUtilization = servers.reduce((sum, server) => 
      sum + server.specifications.network.interfaces.reduce((s, i) => s + i.utilization, 0), 0
    ) / totalInterfaces

    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.servers.network.totalInterfaces')}
          </h4>
          <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {totalInterfaces}
          </p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.servers.network.activeInterfaces')}
          </h4>
          <p className={`text-2xl font-bold text-green-600`}>
            {activeInterfaces}
          </p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.servers.network.totalBandwidth')}
          </h4>
          <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {totalBandwidth} Gbps
          </p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.servers.network.avgUtilization')}
          </h4>
          <p className={`text-2xl font-bold ${getUtilizationColor(avgUtilization).replace('text-', '')}`}>
            {avgUtilization.toFixed(1)}%
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className={`space-y-6 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Network Summary */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.servers.network.summary')}
        </h3>
        {renderNetworkSummary()}
      </div>

      {/* Server Selection and Interface Details */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.servers.network.interfaces')}
          </h3>
          <div className="flex gap-2">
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
            <button
              onClick={() => setShowVLANConfig(true)}
              className={`px-4 py-2 rounded-lg ${
                theme === 'dark'
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-blue-500 hover:bg-blue-600 text-white'
              } transition-colors`}
            >
              {t('infrastructure.servers.network.vlanConfig')}
            </button>
            <button
              onClick={() => setShowTeamingConfig(true)}
              className={`px-4 py-2 rounded-lg ${
                theme === 'dark'
                  ? 'bg-green-600 hover:bg-green-700 text-white'
                  : 'bg-green-500 hover:bg-green-600 text-white'
              } transition-colors`}
            >
              {t('infrastructure.servers.network.teaming')}
            </button>
          </div>
        </div>
        {renderInterfaceDetails()}
      </div>

      {/* Network Utilization Chart */}
      {selectedServer && networkUtilizationData && (
        <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.servers.network.utilizationChart')}
          </h3>
          <div className="h-64">
            <Bar data={networkUtilizationData} options={chartOptions} />
          </div>
        </div>
      )}

      {/* Bandwidth History */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.servers.network.bandwidthHistory')}
        </h3>
        <div className="h-64">
          <Line data={generateBandwidthHistory()} options={lineOptions} />
        </div>
      </div>

      {/* VLAN Configuration Modal */}
      {showVLANConfig && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`p-6 rounded-lg shadow-xl max-w-2xl w-full ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {t('infrastructure.servers.network.vlanConfiguration')}
            </h3>
            <div className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.network.vlanId')}
                </label>
                <input
                  type="number"
                  min="1"
                  max="4094"
                  className={`w-full px-4 py-2 rounded-lg border ${
                    theme === 'dark' 
                      ? 'bg-gray-700 border-gray-600 text-white' 
                      : 'bg-white border-gray-300 text-gray-900'
                  } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  placeholder="1-4094"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setShowVLANConfig(false)}
                  className={`px-4 py-2 rounded-lg ${
                    theme === 'dark'
                      ? 'bg-gray-600 hover:bg-gray-700 text-white'
                      : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                  } transition-colors`}
                >
                  {t('common.cancel')}
                </button>
                <button
                  onClick={() => setShowVLANConfig(false)}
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

      {/* NIC Teaming Configuration Modal */}
      {showTeamingConfig && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`p-6 rounded-lg shadow-xl max-w-2xl w-full ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {t('infrastructure.servers.network.teamingConfiguration')}
            </h3>
            <div className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.network.teamingMode')}
                </label>
                <select className={`w-full px-4 py-2 rounded-lg border ${
                  theme === 'dark' 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}>
                  <option value="active-backup">Active-Backup</option>
                  <option value="balance-rr">Round Robin</option>
                  <option value="balance-xor">XOR</option>
                  <option value="broadcast">Broadcast</option>
                  <option value="802.3ad">802.3ad (LACP)</option>
                  <option value="balance-tlb">Adaptive Transmit Load Balancing</option>
                  <option value="balance-alb">Adaptive Load Balancing</option>
                </select>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setShowTeamingConfig(false)}
                  className={`px-4 py-2 rounded-lg ${
                    theme === 'dark'
                      ? 'bg-gray-600 hover:bg-gray-700 text-white'
                      : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                  } transition-colors`}
                >
                  {t('common.cancel')}
                </button>
                <button
                  onClick={() => setShowTeamingConfig(false)}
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

export default NetworkInterfaceManagement
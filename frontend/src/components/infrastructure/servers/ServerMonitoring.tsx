import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { useLanguage } from '../../../hooks/useLanguage'
import { Server } from '../../../data/mockServerData'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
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
  Title,
  Tooltip,
  Legend
)

interface Props {
  servers: Server[]
}

const ServerMonitoring = ({ servers }: Props) => {
  const { t } = useTranslation('common')
  const { theme } = useTheme()
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'
  
  const [selectedMetric, setSelectedMetric] = useState<'cpu' | 'memory' | 'disk' | 'network'>('cpu')
  const [refreshInterval, setRefreshInterval] = useState(5)
  const [lastUpdate, setLastUpdate] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(new Date())
    }, refreshInterval * 1000)

    return () => clearInterval(interval)
  }, [refreshInterval])

  // Generate monitoring data
  const generateMonitoringData = () => {
    const labels = ['5m ago', '4m ago', '3m ago', '2m ago', '1m ago', 'Now']
    
    const datasets = servers.map((server, index) => {
      const baseValue = selectedMetric === 'cpu' ? server.specifications.cpu.usage :
                       selectedMetric === 'memory' ? (server.specifications.memory.used / server.specifications.memory.total) * 100 :
                       selectedMetric === 'disk' ? (server.specifications.storage.used / server.specifications.storage.total) * 100 :
                       50 // Network default

      const data = labels.map(() => baseValue + (Math.random() - 0.5) * 10)

      return {
        label: server.hostname,
        data,
        borderColor: `hsl(${index * 360 / servers.length}, 70%, 50%)`,
        backgroundColor: `hsla(${index * 360 / servers.length}, 70%, 50%, 0.1)`,
        tension: 0.4
      }
    })

    return { labels, datasets }
  }

  const chartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' }
        }
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const label = context.dataset.label || ''
            const value = context.parsed.y.toFixed(1)
            return `${label}: ${value}%`
          }
        }
      }
    },
    scales: {
      x: {
        ticks: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' }
        },
        grid: {
          color: theme === 'dark' ? '#374151' : '#e5e7eb'
        }
      },
      y: {
        min: 0,
        max: 100,
        ticks: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' },
          callback: (value) => `${value}%`
        },
        grid: {
          color: theme === 'dark' ? '#374151' : '#e5e7eb'
        }
      }
    }
  }

  // Calculate server health
  const getServerHealth = (server: Server) => {
    const cpuScore = 100 - server.specifications.cpu.usage
    const memoryScore = 100 - ((server.specifications.memory.used / server.specifications.memory.total) * 100)
    const diskScore = 100 - ((server.specifications.storage.used / server.specifications.storage.total) * 100)
    
    const healthScore = (cpuScore + memoryScore + diskScore) / 3
    
    if (healthScore >= 70) return { status: 'healthy', color: 'text-green-600' }
    if (healthScore >= 40) return { status: 'warning', color: 'text-yellow-600' }
    return { status: 'critical', color: 'text-red-600' }
  }

  return (
    <div className={`space-y-6 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Monitoring Controls */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.servers.monitoring.realTime')}
          </h3>
          <div className="flex items-center gap-4">
            <select
              value={selectedMetric}
              onChange={(e) => setSelectedMetric(e.target.value as 'cpu' | 'memory' | 'disk' | 'network')}
              className={`px-4 py-2 rounded-lg border ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            >
              <option value="cpu">{t('infrastructure.servers.monitoring.cpu')}</option>
              <option value="memory">{t('infrastructure.servers.monitoring.memory')}</option>
              <option value="disk">{t('infrastructure.servers.monitoring.disk')}</option>
              <option value="network">{t('infrastructure.servers.monitoring.network')}</option>
            </select>
            <select
              value={refreshInterval}
              onChange={(e) => setRefreshInterval(Number(e.target.value))}
              className={`px-4 py-2 rounded-lg border ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            >
              <option value={5}>5s</option>
              <option value={10}>10s</option>
              <option value={30}>30s</option>
              <option value={60}>60s</option>
            </select>
            <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('infrastructure.servers.monitoring.lastUpdate')}: {lastUpdate.toLocaleTimeString()}
            </span>
          </div>
        </div>
        <div className="h-64">
          <Line data={generateMonitoringData()} options={chartOptions} />
        </div>
      </div>

      {/* Server Health Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {servers.map((server) => {
          const health = getServerHealth(server)
          return (
            <div
              key={server.id}
              className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {server.hostname}
                  </h4>
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    {server.ipAddress}
                  </p>
                </div>
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${health.color}`}>
                  {t(`infrastructure.servers.monitoring.health.${health.status}`)}
                </span>
              </div>

              <div className="space-y-3">
                {/* CPU Usage */}
                <div>
                  <div className="flex justify-between mb-1">
                    <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                      {t('infrastructure.servers.monitoring.cpu')}
                    </span>
                    <span className={`text-sm font-medium ${
                      server.specifications.cpu.usage > 80 ? 'text-red-600' :
                      server.specifications.cpu.usage > 60 ? 'text-yellow-600' :
                      'text-green-600'
                    }`}>
                      {server.specifications.cpu.usage}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                    <div 
                      className={`h-2 rounded-full ${
                        server.specifications.cpu.usage > 80 ? 'bg-red-600' :
                        server.specifications.cpu.usage > 60 ? 'bg-yellow-600' :
                        'bg-green-600'
                      }`}
                      style={{ width: `${server.specifications.cpu.usage}%` }}
                    ></div>
                  </div>
                </div>

                {/* Memory Usage */}
                <div>
                  <div className="flex justify-between mb-1">
                    <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                      {t('infrastructure.servers.monitoring.memory')}
                    </span>
                    <span className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                      {server.specifications.memory.used}GB / {server.specifications.memory.total}GB
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                    <div 
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${(server.specifications.memory.used / server.specifications.memory.total) * 100}%` }}
                    ></div>
                  </div>
                </div>

                {/* Disk Usage */}
                <div>
                  <div className="flex justify-between mb-1">
                    <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                      {t('infrastructure.servers.monitoring.disk')}
                    </span>
                    <span className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                      {server.specifications.storage.used}GB / {server.specifications.storage.total}GB
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                    <div 
                      className="bg-purple-600 h-2 rounded-full"
                      style={{ width: `${(server.specifications.storage.used / server.specifications.storage.total) * 100}%` }}
                    ></div>
                  </div>
                </div>

                {/* Temperature */}
                <div className="flex justify-between">
                  <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    {t('infrastructure.servers.monitoring.temperature')}
                  </span>
                  <span className={`text-sm font-medium ${
                    server.performance.temperature > 70 ? 'text-red-600' :
                    server.performance.temperature > 60 ? 'text-yellow-600' :
                    'text-green-600'
                  }`}>
                    {server.performance.temperature}°C
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Alert Summary */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.servers.monitoring.alerts')}
        </h3>
        <div className="space-y-2">
          {servers.filter(s => s.specifications.cpu.usage > 80 || 
                             (s.specifications.memory.used / s.specifications.memory.total) > 0.8 ||
                             (s.specifications.storage.used / s.specifications.storage.total) > 0.8)
            .map(server => (
              <div key={server.id} className={`p-3 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'} flex justify-between items-center`}>
                <div>
                  <span className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {server.hostname}
                  </span>
                  <span className={`ml-2 text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    {server.specifications.cpu.usage > 80 && 'High CPU usage'}
                    {(server.specifications.memory.used / server.specifications.memory.total) > 0.8 && ' High memory usage'}
                    {(server.specifications.storage.used / server.specifications.storage.total) > 0.8 && ' Low disk space'}
                  </span>
                </div>
                <button className={`text-sm ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'} hover:underline`}>
                  {t('common.viewDetails')}
                </button>
              </div>
            ))}
          {servers.filter(s => s.specifications.cpu.usage > 80 || 
                             (s.specifications.memory.used / s.specifications.memory.total) > 0.8 ||
                             (s.specifications.storage.used / s.specifications.storage.total) > 0.8).length === 0 && (
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('infrastructure.servers.monitoring.noAlerts')}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default ServerMonitoring
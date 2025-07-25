import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '../../../hooks/useLanguage'
import { useTheme } from '../../../hooks/useTheme'
import { Server, generatePerformanceData, generateHistoricalPerformance } from '../../../data/mockServerData'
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
  Filler
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

interface ServerMonitoringProps {
  servers: Server[]
}

const ServerMonitoring = ({ servers }: ServerMonitoringProps) => {
  const { t } = useTranslation('common')
  const { language } = useLanguage()
  const { theme } = useTheme()
  const [selectedServerId, setSelectedServerId] = useState<string>(servers[0]?.id || '')
  const [selectedMetric, setSelectedMetric] = useState<'cpu' | 'memory' | 'disk' | 'network'>('cpu')
  const [timeRange, setTimeRange] = useState<'1h' | '6h' | '24h' | '7d'>('24h')
  const [liveData, setLiveData] = useState<Record<string, Record<string, unknown>>>({})
  const [alerts, setAlerts] = useState<Array<{id: string, serverId: string, metric: string, value: number, threshold: number, timestamp: Date}>>([])
  const isRTL = language === 'fa'

  const selectedServer = servers.find(s => s.id === selectedServerId)
  const textColor = theme === 'dark' ? '#e5e7eb' : '#374151'
  const gridColor = theme === 'dark' ? '#374151' : '#e5e7eb'

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      const newData: Record<string, Record<string, unknown>> = {}
      const newAlerts: typeof alerts = []
      
      servers.forEach(server => {
        const perfData = generatePerformanceData(server)
        newData[server.id] = perfData
        
        // Check thresholds and generate alerts
        if (perfData.cpuUsage > 90) {
          newAlerts.push({
            id: `alert-${Date.now()}-cpu-${server.id}`,
            serverId: server.id,
            metric: 'CPU',
            value: perfData.cpuUsage,
            threshold: 90,
            timestamp: new Date()
          })
        }
        if (perfData.memoryUsage > 85) {
          newAlerts.push({
            id: `alert-${Date.now()}-mem-${server.id}`,
            serverId: server.id,
            metric: 'Memory',
            value: perfData.memoryUsage,
            threshold: 85,
            timestamp: new Date()
          })
        }
        if (perfData.temperature > 70) {
          newAlerts.push({
            id: `alert-${Date.now()}-temp-${server.id}`,
            serverId: server.id,
            metric: 'Temperature',
            value: perfData.temperature,
            threshold: 70,
            timestamp: new Date()
          })
        }
      })
      
      setLiveData(newData)
      if (newAlerts.length > 0) {
        setAlerts(prev => [...newAlerts, ...prev].slice(0, 10)) // Keep last 10 alerts
      }
    }, 5000)

    return () => clearInterval(interval)
  }, [servers])

  // Get historical data based on time range
  const getHours = () => {
    switch (timeRange) {
      case '1h': return 1
      case '6h': return 6
      case '24h': return 24
      case '7d': return 168
      default: return 24
    }
  }

  const historicalData = generateHistoricalPerformance(selectedMetric, getHours())

  const chartData = {
    labels: historicalData.map(d => {
      const date = new Date(d.timestamp)
      return timeRange === '7d' 
        ? date.toLocaleDateString()
        : date.toLocaleTimeString()
    }),
    datasets: [{
      label: t(`infrastructure.servers.monitoring.${selectedMetric}`),
      data: historicalData.map(d => d.value),
      borderColor: selectedMetric === 'cpu' ? 'rgb(239, 68, 68)' :
                   selectedMetric === 'memory' ? 'rgb(59, 130, 246)' :
                   selectedMetric === 'disk' ? 'rgb(16, 185, 129)' :
                   'rgb(245, 158, 11)',
      backgroundColor: selectedMetric === 'cpu' ? 'rgba(239, 68, 68, 0.1)' :
                       selectedMetric === 'memory' ? 'rgba(59, 130, 246, 0.1)' :
                       selectedMetric === 'disk' ? 'rgba(16, 185, 129, 0.1)' :
                       'rgba(245, 158, 11, 0.1)',
      fill: true,
      tension: 0.4
    }]
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        mode: 'index' as const,
        intersect: false,
        callbacks: {
          label: (context: Record<string, unknown>) => {
            const label = context.dataset.label || ''
            const value = context.parsed.y
            return selectedMetric === 'network' || selectedMetric === 'disk' 
              ? `${label}: ${value.toFixed(0)} MB/s`
              : `${label}: ${value.toFixed(1)}%`
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          color: gridColor
        },
        ticks: {
          color: textColor,
          maxRotation: 45,
          minRotation: 45
        }
      },
      y: {
        grid: {
          color: gridColor
        },
        ticks: {
          color: textColor,
          callback: (value: number) => {
            return selectedMetric === 'network' || selectedMetric === 'disk'
              ? `${value} MB/s`
              : `${value}%`
          }
        }
      }
    }
  }

  const getHealthScore = (server: Server) => {
    const cpu = server.specifications.cpu.usage
    const memory = (server.specifications.memory.used / server.specifications.memory.total) * 100
    const temp = server.performance.temperature
    
    let score = 100
    if (cpu > 80) score -= 20
    if (memory > 80) score -= 20
    if (temp > 70) score -= 20
    if (server.status === 'warning') score -= 15
    if (server.status === 'critical') score -= 30
    
    return Math.max(0, score)
  }

  const getHealthColor = (score: number) => {
    if (score >= 80) return 'text-green-500'
    if (score >= 60) return 'text-yellow-500'
    return 'text-red-500'
  }

  return (
    <div className={`space-y-6 ${isRTL ? 'dir-rtl' : ''}`}>
      {/* Active Alerts */}
      {alerts.length > 0 && (
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-red-900/20 border-red-800' : 'bg-red-50 border-red-200'} border`}>
          <h3 className="text-lg font-semibold mb-3 text-red-600">{t('infrastructure.servers.monitoring.activeAlerts')}</h3>
          <div className="space-y-2">
            {alerts.map(alert => {
              const server = servers.find(s => s.id === alert.serverId)
              return (
                <div key={alert.id} className={`p-3 rounded ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} flex justify-between items-center`}>
                  <div>
                    <span className="font-medium">{server?.hostname}</span>
                    <span className="mx-2">-</span>
                    <span className="text-red-500">{alert.metric}: {alert.value.toFixed(1)}%</span>
                    <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">
                      ({t('infrastructure.servers.monitoring.threshold')}: {alert.threshold}%)
                    </span>
                  </div>
                  <span className="text-sm text-gray-500">
                    {alert.timestamp.toLocaleTimeString()}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Server Selection and Metrics */}
      <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
        <div className="flex flex-wrap gap-4 mb-6">
          <select
            value={selectedServerId}
            onChange={(e) => setSelectedServerId(e.target.value)}
            className={`px-4 py-2 rounded-lg border ${
              theme === 'dark' 
                ? 'bg-gray-700 border-gray-600 text-white' 
                : 'bg-white border-gray-300'
            } focus:ring-2 focus:ring-blue-500`}
          >
            {servers.map(server => (
              <option key={server.id} value={server.id}>
                {server.hostname} ({server.ipAddress})
              </option>
            ))}
          </select>

          <div className="flex gap-2">
            {(['cpu', 'memory', 'disk', 'network'] as const).map(metric => (
              <button
                key={metric}
                onClick={() => setSelectedMetric(metric)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedMetric === metric
                    ? theme === 'dark'
                      ? 'bg-blue-600 text-white'
                      : 'bg-blue-500 text-white'
                    : theme === 'dark'
                      ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {t(`infrastructure.servers.monitoring.${metric}`)}
              </button>
            ))}
          </div>

          <div className="flex gap-2 ml-auto">
            {(['1h', '6h', '24h', '7d'] as const).map(range => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-3 py-2 rounded text-sm font-medium transition-colors ${
                  timeRange === range
                    ? theme === 'dark'
                      ? 'bg-gray-600 text-white'
                      : 'bg-gray-300 text-gray-900'
                    : theme === 'dark'
                      ? 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>

        {/* Current Status Cards */}
        {selectedServer && (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-6">
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
              <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.monitoring.health')}</p>
              <p className={`text-2xl font-bold ${getHealthColor(getHealthScore(selectedServer))}`}>
                {getHealthScore(selectedServer)}%
              </p>
            </div>
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
              <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.monitoring.cpu')}</p>
              <p className="text-2xl font-bold">
                {liveData[selectedServer.id]?.cpuUsage?.toFixed(1) || selectedServer.specifications.cpu.usage}%
              </p>
            </div>
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
              <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.monitoring.memory')}</p>
              <p className="text-2xl font-bold">
                {liveData[selectedServer.id]?.memoryUsage?.toFixed(1) || 
                 ((selectedServer.specifications.memory.used / selectedServer.specifications.memory.total) * 100).toFixed(1)}%
              </p>
            </div>
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
              <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.monitoring.diskIO')}</p>
              <p className="text-2xl font-bold">
                {liveData[selectedServer.id]?.diskIO?.toFixed(0) || selectedServer.performance.diskIO[selectedServer.performance.diskIO.length - 1]} MB/s
              </p>
            </div>
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
              <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.monitoring.networkIO')}</p>
              <p className="text-2xl font-bold">
                {liveData[selectedServer.id]?.networkIO?.toFixed(0) || selectedServer.performance.networkIO[selectedServer.performance.networkIO.length - 1]} MB/s
              </p>
            </div>
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
              <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.monitoring.temperature')}</p>
              <p className={`text-2xl font-bold ${
                (liveData[selectedServer.id]?.temperature || selectedServer.performance.temperature) > 70 ? 'text-red-500' : ''
              }`}>
                {liveData[selectedServer.id]?.temperature?.toFixed(0) || selectedServer.performance.temperature}°C
              </p>
            </div>
          </div>
        )}

        {/* Performance Chart */}
        <div style={{ height: '400px' }}>
          <Line data={chartData} options={chartOptions} />
        </div>
      </div>

      {/* Server Grid Overview */}
      <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
        <h3 className="text-lg font-semibold mb-4">{t('infrastructure.servers.monitoring.overview')}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {servers.map(server => {
            const health = getHealthScore(server)
            const live = liveData[server.id] || {}
            
            return (
              <div
                key={server.id}
                className={`p-4 rounded-lg border ${
                  theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
                } ${selectedServerId === server.id ? 'ring-2 ring-blue-500' : ''} cursor-pointer`}
                onClick={() => setSelectedServerId(server.id)}
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-semibold">{server.hostname}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{server.ipAddress}</p>
                  </div>
                  <span className={`text-2xl font-bold ${getHealthColor(health)}`}>
                    {health}%
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">CPU:</span>
                    <span className="ml-1 font-medium">
                      {live.cpuUsage?.toFixed(0) || server.specifications.cpu.usage}%
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">Memory:</span>
                    <span className="ml-1 font-medium">
                      {live.memoryUsage?.toFixed(0) || 
                       ((server.specifications.memory.used / server.specifications.memory.total) * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">Temp:</span>
                    <span className={`ml-1 font-medium ${
                      (live.temperature || server.performance.temperature) > 70 ? 'text-red-500' : ''
                    }`}>
                      {live.temperature?.toFixed(0) || server.performance.temperature}°C
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">Power:</span>
                    <span className="ml-1 font-medium">
                      {server.performance.powerConsumption}W
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default ServerMonitoring
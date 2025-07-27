import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { useLanguage } from '../../../hooks/useLanguage'
import { Server, PerformanceMetrics, generatePerformanceHistory } from '../../../data/mockServerData'
import { Line, Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions,
  Filler
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

interface Props {
  servers: Server[]
}

const PerformanceAnalytics = ({ servers }: Props) => {
  const { t } = useTranslation('common')
  const { theme } = useTheme()
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'
  
  const [selectedServer, setSelectedServer] = useState<Server | null>(servers[0] || null)
  const [performanceHistory, setPerformanceHistory] = useState<PerformanceMetrics[]>([])
  const [timeRange, setTimeRange] = useState<number>(24) // hours
  const [refreshInterval, setRefreshInterval] = useState<number>(30) // seconds
  const [selectedMetric, setSelectedMetric] = useState<'cpu' | 'memory' | 'io' | 'network'>('cpu')

  useEffect(() => {
    if (selectedServer) {
      const history = generatePerformanceHistory(selectedServer.id, 'cpu', timeRange)
      setPerformanceHistory(history as any)
    }
  }, [selectedServer, timeRange])

  useEffect(() => {
    const interval = setInterval(() => {
      if (selectedServer) {
        const history = generatePerformanceHistory(selectedServer.id, 'cpu', timeRange)
        setPerformanceHistory(history as any)
      }
    }, refreshInterval * 1000)

    return () => clearInterval(interval)
  }, [selectedServer, timeRange, refreshInterval])

  const getLatestMetrics = (): PerformanceMetrics | null => {
    return performanceHistory.length > 0 ? performanceHistory[performanceHistory.length - 1] : null
  }

  const latestMetrics = getLatestMetrics()

  // CPU Usage Chart
  const cpuChartData = {
    labels: performanceHistory.map(m => new Date(m.timestamp).toLocaleTimeString()),
    datasets: [
      {
        label: t('infrastructure.servers.performance.cpuUsage'),
        data: performanceHistory.map(m => typeof m.cpu === 'number' ? m.cpu : (m.cpu as any).usage || 0),
        fill: true,
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4
      }
    ]
  }

  // Memory Usage Chart
  const memoryChartData = {
    labels: performanceHistory.map(m => new Date(m.timestamp).toLocaleTimeString()),
    datasets: [
      {
        label: t('infrastructure.servers.performance.memoryUsed'),
        data: performanceHistory.map(m => typeof m.memory === 'number' ? m.memory : ((m.memory as any).used / (1024 * 1024 * 1024)).toFixed(2)),
        fill: true,
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        tension: 0.4
      }
    ]
  }

  // I/O Operations Chart
  const ioChartData = {
    labels: performanceHistory.map(m => new Date(m.timestamp).toLocaleTimeString()),
    datasets: [
      {
        label: t('infrastructure.servers.performance.readOps'),
        data: performanceHistory.map(m => m.io ? (m.io as any).read || 0 : 0),
        borderColor: 'rgb(251, 191, 36)',
        backgroundColor: 'rgba(251, 191, 36, 0.5)'
      },
      {
        label: t('infrastructure.servers.performance.writeOps'),
        data: performanceHistory.map(m => m.io ? (m.io as any).write || 0 : 0),
        borderColor: 'rgb(239, 68, 68)',
        backgroundColor: 'rgba(239, 68, 68, 0.5)'
      }
    ]
  }

  // Network Traffic Chart
  const networkChartData = {
    labels: performanceHistory.map(m => new Date(m.timestamp).toLocaleTimeString()),
    datasets: [
      {
        label: t('infrastructure.servers.performance.networkIn'),
        data: performanceHistory.map(m => typeof m.network === 'number' ? m.network : ((m.network as any).bytesIn / (1024 * 1024)).toFixed(2)),
        borderColor: 'rgb(168, 85, 247)',
        backgroundColor: 'rgba(168, 85, 247, 0.5)'
      },
      {
        label: t('infrastructure.servers.performance.networkOut'),
        data: performanceHistory.map(m => typeof m.network === 'number' ? m.network : ((m.network as any).bytesOut / (1024 * 1024)).toFixed(2)),
        borderColor: 'rgb(236, 72, 153)',
        backgroundColor: 'rgba(236, 72, 153, 0.5)'
      }
    ]
  }

  // Per-Core CPU Usage
  const getCpuPerCore = () => {
    if (!latestMetrics?.cpu) return []
    if (typeof latestMetrics.cpu === 'number') return []
    return (latestMetrics.cpu as any).perCore || []
  }
  
  const perCore = getCpuPerCore()
  const perCoreData = perCore.length > 0 ? {
    labels: perCore.map((_: any, i: number) => `Core ${i + 1}`),
    datasets: [{
      label: t('infrastructure.servers.performance.coreUsage'),
      data: perCore,
      backgroundColor: perCore.map((usage: number) => 
        usage > 80 ? 'rgba(239, 68, 68, 0.8)' : 
        usage > 60 ? 'rgba(251, 191, 36, 0.8)' : 
        'rgba(34, 197, 94, 0.8)'
      ),
      borderWidth: 0
    }]
  } : null

  const chartOptions: ChartOptions<'line'> = {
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
        mode: 'index',
        intersect: false
      }
    },
    scales: {
      x: {
        display: false,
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

  const barOptions: ChartOptions<'bar'> = {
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
        mode: 'index',
        intersect: false
      }
    },
    scales: {
      x: {
        display: true,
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

  const renderRealTimeMetrics = () => {
    if (!latestMetrics) return null

    const metrics = [
      {
        label: t('infrastructure.servers.performance.cpuUsage'),
        value: `${typeof latestMetrics.cpu === 'number' ? latestMetrics.cpu.toFixed(1) : (latestMetrics.cpu as any).usage?.toFixed(1) || 0}%`,
        icon: '💻',
        color: (typeof latestMetrics.cpu === 'number' ? latestMetrics.cpu : (latestMetrics.cpu as any).usage || 0) > 80 ? 'text-red-600' : (typeof latestMetrics.cpu === 'number' ? latestMetrics.cpu : (latestMetrics.cpu as any).usage || 0) > 60 ? 'text-yellow-600' : 'text-green-600'
      },
      {
        label: t('infrastructure.servers.performance.memoryUsage'),
        value: typeof latestMetrics.memory === 'number' ? `${latestMetrics.memory.toFixed(1)}%` : `${(((latestMetrics.memory as any).used / ((latestMetrics.memory as any).total || 1)) * 100).toFixed(1)}%`,
        icon: '🧠',
        color: 'text-blue-600'
      },
      {
        label: t('infrastructure.servers.performance.diskIO'),
        value: latestMetrics.io ? `${(latestMetrics.io as any).read?.toFixed(0) || 0} / ${(latestMetrics.io as any).write?.toFixed(0) || 0} MB/s` : '0 / 0 MB/s',
        icon: '💾',
        color: 'text-purple-600'
      },
      {
        label: t('infrastructure.servers.performance.networkIO'),
        value: typeof latestMetrics.network === 'number' ? `${latestMetrics.network.toFixed(0)} MB/s` : `${((latestMetrics.network as any).bytesIn / (1024 * 1024)).toFixed(0)} / ${((latestMetrics.network as any).bytesOut / (1024 * 1024)).toFixed(0)} MB/s`,
        icon: '🌐',
        color: 'text-indigo-600'
      },
      {
        label: t('infrastructure.servers.performance.processes'),
        value: typeof latestMetrics.cpu === 'number' ? '0' : ((latestMetrics.cpu as any).processes?.toString() || '0'),
        icon: '⚙️',
        color: 'text-gray-600'
      },
      {
        label: t('infrastructure.servers.performance.loadAverage'),
        value: typeof latestMetrics.cpu === 'number' ? '0' : ((latestMetrics.cpu as any).loadAverage?.map((l: number) => l.toFixed(2)).join(' / ') || '0'),
        icon: '📊',
        color: 'text-orange-600'
      }
    ]

    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {metrics.map((metric, index) => (
          <div key={index} className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl">{metric.icon}</span>
              <span className={`text-2xl font-bold ${metric.color}`}>{metric.value}</span>
            </div>
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {metric.label}
            </p>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className={`space-y-6 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Controls */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              {t('infrastructure.servers.performance.selectServer')}
            </label>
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
                  {server.hostname} - {server.ipAddress}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              {t('infrastructure.servers.performance.timeRange')}
            </label>
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(Number(e.target.value))}
              className={`w-full px-4 py-2 rounded-lg border ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            >
              <option value={1}>1 {t('common.hour')}</option>
              <option value={6}>6 {t('common.hours')}</option>
              <option value={12}>12 {t('common.hours')}</option>
              <option value={24}>24 {t('common.hours')}</option>
              <option value={48}>48 {t('common.hours')}</option>
              <option value={168}>7 {t('common.days')}</option>
            </select>
          </div>

          <div>
            <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              {t('infrastructure.servers.performance.refreshInterval')}
            </label>
            <select
              value={refreshInterval}
              onChange={(e) => setRefreshInterval(Number(e.target.value))}
              className={`w-full px-4 py-2 rounded-lg border ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            >
              <option value={5}>5 {t('common.seconds')}</option>
              <option value={15}>15 {t('common.seconds')}</option>
              <option value={30}>30 {t('common.seconds')}</option>
              <option value={60}>60 {t('common.seconds')}</option>
            </select>
          </div>

          <div>
            <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              {t('infrastructure.servers.performance.metric')}
            </label>
            <select
              value={selectedMetric}
              onChange={(e) => setSelectedMetric(e.target.value as 'cpu' | 'memory' | 'io' | 'network')}
              className={`w-full px-4 py-2 rounded-lg border ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            >
              <option value="cpu">{t('infrastructure.servers.performance.cpu')}</option>
              <option value="memory">{t('infrastructure.servers.performance.memory')}</option>
              <option value="io">{t('infrastructure.servers.performance.io')}</option>
              <option value="network">{t('infrastructure.servers.performance.network')}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Real-time Metrics */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.servers.performance.realtimeMetrics')}
        </h3>
        {renderRealTimeMetrics()}
      </div>

      {/* Main Performance Chart */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {selectedMetric === 'cpu' && t('infrastructure.servers.performance.cpuUsageOverTime')}
          {selectedMetric === 'memory' && t('infrastructure.servers.performance.memoryUsageOverTime')}
          {selectedMetric === 'io' && t('infrastructure.servers.performance.ioOperationsOverTime')}
          {selectedMetric === 'network' && t('infrastructure.servers.performance.networkTrafficOverTime')}
        </h3>
        <div className="h-64">
          {selectedMetric === 'cpu' && <Line data={cpuChartData} options={chartOptions} />}
          {selectedMetric === 'memory' && <Line data={memoryChartData} options={chartOptions} />}
          {selectedMetric === 'io' && <Bar data={ioChartData} options={barOptions} />}
          {selectedMetric === 'network' && <Bar data={networkChartData} options={barOptions} />}
        </div>
      </div>

      {/* Per-Core CPU Usage */}
      {selectedServer && perCoreData && (
        <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.servers.performance.perCoreUsage')}
          </h3>
          <div className="h-64">
            <Bar data={perCoreData} options={barOptions} />
          </div>
        </div>
      )}

      {/* Detailed Metrics */}
      {latestMetrics && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Memory Details */}
          <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {t('infrastructure.servers.performance.memoryDetails')}
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {t('infrastructure.servers.performance.used')}
                </span>
                <span className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {typeof latestMetrics.memory === 'number' 
                    ? `${latestMetrics.memory.toFixed(1)}%`
                    : `${((latestMetrics.memory as { used: number; total: number }).used / (1024 * 1024 * 1024)).toFixed(2)} GB`
                  }
                </span>
              </div>
              <div className="flex justify-between">
                <span className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {t('infrastructure.servers.performance.free')}
                </span>
                <span className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {typeof latestMetrics.memory === 'number' 
                    ? 'N/A'
                    : `${(((latestMetrics.memory as { used: number; total: number }).total - (latestMetrics.memory as { used: number; total: number }).used) / (1024 * 1024 * 1024)).toFixed(2)} GB`
                  }
                </span>
              </div>
              <div className="flex justify-between">
                <span className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {t('infrastructure.servers.performance.cached')}
                </span>
                <span className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  N/A
                </span>
              </div>
              <div className="flex justify-between">
                <span className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {t('infrastructure.servers.performance.swap')}
                </span>
                <span className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  N/A
                </span>
              </div>
            </div>
          </div>

          {/* I/O Details */}
          <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {t('infrastructure.servers.performance.ioDetails')}
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {t('infrastructure.servers.performance.avgLatency')}
                </span>
                <span className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {latestMetrics.latency.toFixed(2)} ms
                </span>
              </div>
              <div className="flex justify-between">
                <span className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {t('infrastructure.servers.performance.queueDepth')}
                </span>
                <span className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {latestMetrics.io ? (latestMetrics.io.read + latestMetrics.io.write).toFixed(0) : 'N/A'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {t('infrastructure.servers.performance.readBandwidth')}
                </span>
                <span className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {latestMetrics.io ? '0.0' : '0.0'} MB/s
                </span>
              </div>
              <div className="flex justify-between">
                <span className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {t('infrastructure.servers.performance.writeBandwidth')}
                </span>
                <span className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {latestMetrics.io ? '0.0' : '0.0'} MB/s
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default PerformanceAnalytics
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { useLanguage } from '../../../hooks/useLanguage'
import { CephHealthData } from '../../../services/storageService'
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
  ChartOptions,
  RadialLinearScale
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend
)

interface Props {
  data: CephHealthData
  selectedDatacenter: string
}

const CephClusterHealth = ({ data }: Props) => {
  const { t } = useTranslation()
  const { theme } = useTheme()
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'
  const [performanceView, setPerformanceView] = useState<'iops' | 'throughput' | 'latency'>('iops')

  // Guard against undefined data
  if (!data || !data.performance) {
    return (
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <h2 className={`text-xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.cephHealth.title')}
        </h2>
        <p className={`text-center ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
          {t('common.noData')}
        </p>
      </div>
    )
  }

  const formatBytes = (bytes: number) => {
    const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB']
    let size = bytes
    let unitIndex = 0
    while (size >= 1024 && unitIndex < units.length - 1) {
      size /= 1024
      unitIndex++
    }
    return `${size?.toFixed(2)} ${units[unitIndex]}`
  }

  const getHealthBg = (status: string) => {
    switch (status) {
      case 'HEALTH_OK': return 'bg-green-100 dark:bg-green-900/20'
      case 'HEALTH_WARN': return 'bg-yellow-100 dark:bg-yellow-900/20'
      case 'HEALTH_ERR': return 'bg-red-100 dark:bg-red-900/20'
      default: return 'bg-gray-100 dark:bg-gray-900/20'
    }
  }

  const getHealthText = (status: string) => {
    switch (status) {
      case 'HEALTH_OK': return 'text-green-600 dark:text-green-400'
      case 'HEALTH_WARN': return 'text-yellow-600 dark:text-yellow-400'
      case 'HEALTH_ERR': return 'text-red-600 dark:text-red-400'
      default: return 'text-gray-600 dark:text-gray-400'
    }
  }

  // Performance metrics data
  const performanceData = {
    iops: [150000, 145000, 152000, 148000, 155000, 151000],
    throughput: [10000, 9800, 10200, 9900, 10300, 10100],
    latency: [2.5, 2.8, 2.3, 2.6, 2.4, 2.5]
  }

  const performanceChartData = {
    labels: ['1h ago', '45m ago', '30m ago', '15m ago', '5m ago', 'Now'],
    datasets: [{
      label: performanceView === 'iops' ? 'IOPS' : 
             performanceView === 'throughput' ? 'Throughput (MB/s)' : 
             'Latency (ms)',
      data: performanceData[performanceView],
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      fill: true,
      tension: 0.4
    }]
  }

  const lineOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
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
    },
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const value = context.parsed.y
            if (performanceView === 'iops') return `IOPS: ${value.toLocaleString()}`
            if (performanceView === 'throughput') return `Throughput: ${value.toLocaleString()} MB/s`
            return `Latency: ${value} ms`
          }
        }
      }
    }
  }

  // Pool utilization bar chart
  const poolChartData = {
    labels: (data?.pools || [])?.map(p => p?.name || 'Unknown'),
    datasets: [{
      label: t('infrastructure.storage.cephHealth.used'),
      data: (data?.pools || [])?.map(p => p?.used || 0),
      backgroundColor: '#3b82f6'
    }, {
      label: t('infrastructure.storage.cephHealth.available'),
      data: (data?.pools || [])?.map(p => (p?.size || 0) - (p?.used || 0)),
      backgroundColor: theme === 'dark' ? '#374151' : '#e5e7eb'
    }]
  }

  const barOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        stacked: true,
        ticks: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' }
        },
        grid: {
          display: false
        }
      },
      y: {
        stacked: true,
        ticks: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' },
          callback: (value) => formatBytes(value as number)
        },
        grid: {
          color: theme === 'dark' ? '#374151' : '#e5e7eb'
        }
      }
    },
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
            const value = context.parsed.y as number
            return `${context.dataset.label}: ${formatBytes(value)}`
          }
        }
      }
    }
  }

  const getDiskFailureColor = (probability: number) => {
    if (probability >= 80) return 'text-red-600 dark:text-red-400'
    if (probability >= 50) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-green-600 dark:text-green-400'
  }

  return (
    <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.cephHealth.title')}
        </h2>
        <div className={`px-4 py-2 rounded-lg font-semibold ${getHealthBg(data?.status || 'unknown')} ${getHealthText(data?.status || 'unknown')}`}>
          {data?.status || 'Unknown'}
        </div>
      </div>

      {/* Health Score and Status */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.cephHealth.healthScore')}
          </h3>
          <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {data?.healthScore || 0}%
          </p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.cephHealth.slaCompliance')}
          </h3>
          <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {data?.performance?.slaCompliance || 0}%
          </p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.cephHealth.replicationFactor')}
          </h3>
          <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {data?.replication?.factor || 0}x
          </p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.cephHealth.degradedObjects')}
          </h3>
          <p className={`text-2xl font-bold ${data.replication.degradedObjects > 0 ? 'text-yellow-600 dark:text-yellow-400' : 'text-green-600 dark:text-green-400'}`}>
            {data.replication.degradedObjects}
          </p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.cephHealth.misplacedObjects')}
          </h3>
          <p className={`text-2xl font-bold ${data.replication.misplacedObjects > 0 ? 'text-yellow-600 dark:text-yellow-400' : 'text-green-600 dark:text-green-400'}`}>
            {data.replication.misplacedObjects}
          </p>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className={`p-4 rounded-lg mb-6 ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.storage.cephHealth.performanceMetrics')}
          </h3>
          <div className="flex gap-2">
            {(['iops', 'throughput', 'latency'] as const)?.map((metric) => (
              <button
                key={metric}
                onClick={() => setPerformanceView(metric)}
                className={`px-3 py-1 text-sm rounded-md transition-colors ${
                  performanceView === metric
                    ? 'bg-blue-600 text-white'
                    : theme === 'dark'
                    ? 'bg-gray-600 text-gray-300 hover:bg-gray-500'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {t(`infrastructure.storage.cephHealth.${metric}`)}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div>
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('infrastructure.storage.cephHealth.currentIOPS')}
            </p>
            <p className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {data.performance.iops.toLocaleString()}
            </p>
          </div>
          <div>
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('infrastructure.storage.cephHealth.throughput')}
            </p>
            <p className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {data.performance.throughput.toLocaleString()} MB/s
            </p>
          </div>
          <div>
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('infrastructure.storage.cephHealth.latency')}
            </p>
            <p className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {data.performance.latency} ms
            </p>
          </div>
        </div>
        <div className="h-48">
          <Line data={performanceChartData} options={lineOptions} />
        </div>
      </div>

      {/* Pool Utilization */}
      <div className={`p-4 rounded-lg mb-6 ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.cephHealth.poolUtilization')}
        </h3>
        <div className="h-48">
          <Bar data={poolChartData} options={barOptions} />
        </div>
      </div>

      {/* Disk Failure Predictions */}
      <div className="mb-6">
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.cephHealth.diskPredictions')}
        </h3>
        <div className="space-y-3">
          {data.diskPredictions?.map((disk) => (
            <div
              key={disk.osdId}
              className={`p-4 rounded-lg border ${
                theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {disk.osdId} - {disk.diskSerial}
                  </p>
                  <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                    {t('infrastructure.storage.cephHealth.temperature')}: {disk.smartData.temperature}°C |
                    {t('infrastructure.storage.cephHealth.reallocatedSectors')}: {disk.smartData.reallocatedSectors}
                  </p>
                </div>
                <div className="text-right">
                  <p className={`text-lg font-bold ${getDiskFailureColor(disk.failureProbability)}`}>
                    {disk.failureProbability}%
                  </p>
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    {disk.daysToFailure} {t('infrastructure.storage.cephHealth.days')}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottlenecks and Recommendations */}
      <div>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.cephHealth.bottlenecks')}
        </h3>
        <div className="space-y-3">
          {data.bottlenecks?.map((bottleneck, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}
            >
              <h4 className={`font-medium mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {bottleneck.type}
              </h4>
              <p className={`text-sm mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {bottleneck.impact}
              </p>
              <p className={`text-sm text-blue-600 dark:text-blue-400`}>
                {t('infrastructure.storage.cephHealth.recommendation')}: {bottleneck.recommendation}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CephClusterHealth
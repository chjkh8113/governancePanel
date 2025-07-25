import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { useLanguage } from '../../../hooks/useLanguage'
import { StorageCapacityData } from '../../../services/storageService'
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
  data: StorageCapacityData
  refreshInterval: number
}

const StorageCapacityDashboard = ({ data, refreshInterval }: Props) => {
  const { t } = useTranslation()
  const { theme } = useTheme()
<<<<<<< HEAD
  const { language } = useLanguage()
  const isRTL = language === 'fa'
=======
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'
>>>>>>> origin/main
  const [lastUpdate, setLastUpdate] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(new Date())
    }, refreshInterval * 1000)
    return () => clearInterval(interval)
  }, [refreshInterval])

  const formatBytes = (bytes: number) => {
    const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB']
    let size = bytes
    let unitIndex = 0
    while (size >= 1024 && unitIndex < units.length - 1) {
      size /= 1024
      unitIndex++
    }
<<<<<<< HEAD
    return `${size.toFixed(2)} ${units[unitIndex]}`
=======
    return `${size?.toFixed(2)} ${units[unitIndex]}`
>>>>>>> origin/main
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational': return 'text-green-600 dark:text-green-400'
      case 'warning': return 'text-yellow-600 dark:text-yellow-400'
      case 'critical': return 'text-red-600 dark:text-red-400'
      default: return 'text-gray-600 dark:text-gray-400'
    }
  }

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'operational': return 'bg-green-100 dark:bg-green-900/20'
      case 'warning': return 'bg-yellow-100 dark:bg-yellow-900/20'
      case 'critical': return 'bg-red-100 dark:bg-red-900/20'
      default: return 'bg-gray-100 dark:bg-gray-900/20'
    }
  }

  const getUtilizationColor = (percentage: number) => {
    if (percentage >= data.thresholds.critical) return '#ef4444'
    if (percentage >= data.thresholds.warning) return '#f59e0b'
    return '#10b981'
  }

  // Utilization Doughnut Chart
  const utilizationChartData = {
    labels: [t('infrastructure.storage.used'), t('infrastructure.storage.available')],
    datasets: [{
      data: [data.usedCapacity, data.totalCapacity - data.usedCapacity],
      backgroundColor: [
        getUtilizationColor(data.utilizationPercentage),
        theme === 'dark' ? '#374151' : '#e5e7eb'
      ],
      borderWidth: 0
    }]
  }

  const doughnutOptions: ChartOptions<'doughnut'> = {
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
<<<<<<< HEAD
            const percentage = ((value / data.totalCapacity) * 100).toFixed(1)
=======
            const percentage = ((value / data.totalCapacity) * 100)?.toFixed(1)
>>>>>>> origin/main
            return `${context.label}: ${formatBytes(value)} (${percentage}%)`
          }
        }
      }
    }
  }

  // Datacenter Capacity Bar Chart
  const datacenterChartData = {
<<<<<<< HEAD
    labels: data.datacenters.map(dc => dc.name),
    datasets: [
      {
        label: t('infrastructure.storage.used'),
        data: data.datacenters.map(dc => dc.used),
        backgroundColor: data.datacenters.map(dc => getUtilizationColor(dc.utilization)),
=======
    labels: data.datacenters?.map(dc => dc.name),
    datasets: [
      {
        label: t('infrastructure.storage.used'),
        data: data.datacenters?.map(dc => dc.used),
        backgroundColor: data.datacenters?.map(dc => getUtilizationColor(dc.utilization)),
>>>>>>> origin/main
        borderRadius: 4
      },
      {
        label: t('infrastructure.storage.available'),
<<<<<<< HEAD
        data: data.datacenters.map(dc => dc.capacity - dc.used),
=======
        data: data.datacenters?.map(dc => dc.capacity - dc.used),
>>>>>>> origin/main
        backgroundColor: theme === 'dark' ? '#374151' : '#e5e7eb',
        borderRadius: 4
      }
    ]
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

  return (
    <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.capacityDashboard.title')}
        </h2>
        <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
          {t('common.lastUpdate')}: {lastUpdate.toLocaleTimeString()}
        </span>
      </div>

      {/* Main Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Total Capacity */}
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.capacityDashboard.totalCapacity')}
          </h3>
          <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {formatBytes(data.totalCapacity)}
          </p>
        </div>

        {/* Used Capacity */}
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.capacityDashboard.usedCapacity')}
          </h3>
          <p className={`text-2xl font-bold ${getUtilizationColor(data.utilizationPercentage)}`}>
            {formatBytes(data.usedCapacity)}
          </p>
          <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
<<<<<<< HEAD
            {data.utilizationPercentage.toFixed(1)}% {t('common.utilized')}
=======
            {data.utilizationPercentage?.toFixed(1)}% {t('common.utilized')}
>>>>>>> origin/main
          </p>
        </div>

        {/* Projected Exhaustion */}
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.capacityDashboard.projectedExhaustion')}
          </h3>
          <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {data.projectedExhaustion.date}
          </p>
          <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            {data.projectedExhaustion.confidence}% {t('common.confidence')}
          </p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Utilization Chart */}
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.storage.capacityDashboard.utilizationOverview')}
          </h3>
          <div className="h-64">
            <Doughnut data={utilizationChartData} options={doughnutOptions} />
          </div>
        </div>

        {/* Datacenter Capacity Chart */}
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.storage.capacityDashboard.datacenterCapacity')}
          </h3>
          <div className="h-64">
            <Bar data={datacenterChartData} options={barOptions} />
          </div>
        </div>
      </div>

      {/* Datacenters Detail Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
              <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('infrastructure.storage.capacityDashboard.datacenter')}
              </th>
              <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('infrastructure.storage.capacityDashboard.status')}
              </th>
              <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('infrastructure.storage.capacityDashboard.capacity')}
              </th>
              <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('infrastructure.storage.capacityDashboard.used')}
              </th>
              <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('infrastructure.storage.capacityDashboard.utilization')}
              </th>
              <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('infrastructure.storage.capacityDashboard.clusters')}
              </th>
            </tr>
          </thead>
          <tbody>
<<<<<<< HEAD
            {data.datacenters.map((dc) => (
=======
            {data.datacenters?.map((dc) => (
>>>>>>> origin/main
              <tr key={dc.id} className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                <td className={`px-4 py-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                  {dc.name}
                </td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusBg(dc.status)} ${getStatusColor(dc.status)}`}>
                    {t(`infrastructure.storage.status.${dc.status}`)}
                  </span>
                </td>
                <td className={`px-4 py-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                  {formatBytes(dc.capacity)}
                </td>
                <td className={`px-4 py-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                  {formatBytes(dc.used)}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center">
                    <div className="w-24 bg-gray-200 dark:bg-gray-600 rounded-full h-2 mr-2">
                      <div
                        className="h-2 rounded-full"
                        style={{
                          width: `${dc.utilization}%`,
                          backgroundColor: getUtilizationColor(dc.utilization)
                        }}
                      />
                    </div>
                    <span className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                      {dc.utilization}%
                    </span>
                  </div>
                </td>
                <td className={`px-4 py-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                  {dc.clusters.length}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Cost Trend */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.capacityDashboard.currentCostPerTB')}
          </h4>
          <p className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            ${data.costPerTB.current}
          </p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.capacityDashboard.projectedCostPerTB')}
          </h4>
          <p className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            ${data.costPerTB.projection}
          </p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.capacityDashboard.growthRate')}
          </h4>
          <p className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {data.projectedExhaustion.growthRate}% {t('common.monthly')}
          </p>
        </div>
      </div>
    </div>
  )
}

export default StorageCapacityDashboard
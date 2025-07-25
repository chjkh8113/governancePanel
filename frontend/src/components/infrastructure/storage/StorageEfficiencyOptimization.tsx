import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { useLanguage } from '../../../hooks/useLanguage'
import { StorageEfficiencyData } from '../../../services/storageService'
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
  data: StorageEfficiencyData
}

const StorageEfficiencyOptimization = ({ data }: Props) => {
  const { t } = useTranslation()
  const { theme } = useTheme()
<<<<<<< HEAD
  const { language } = useLanguage()
  const isRTL = language === 'fa'

  const formatBytes = (bytes: number) => {
=======
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'

  const formatBytes = (bytes: number) => {
    if (typeof bytes !== 'number' || bytes === undefined || bytes === null) {
      return '0 B'
    }
>>>>>>> origin/main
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

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  // Savings Overview Doughnut Chart
  const savingsChartData = {
    labels: [
      t('infrastructure.storage.efficiency.deduplication'),
      t('infrastructure.storage.efficiency.compression'),
      t('infrastructure.storage.efficiency.thinProvisioning')
    ],
    datasets: [{
      data: [
        data.deduplication.savedBytes,
        data.compression.savedBytes,
<<<<<<< HEAD
        (data.thinProvisioning.allocated - data.thinProvisioning.used)
=======
        (data.thinProvisioning.allocatedSpace - data.thinProvisioning.usedSpace)
>>>>>>> origin/main
      ],
      backgroundColor: ['#3b82f6', '#10b981', '#f59e0b'],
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
            return `${context.label}: ${formatBytes(value)}`
          }
        }
      }
    }
  }

  // Tiering Effectiveness Bar Chart
  const tieringChartData = {
    labels: [
      t('infrastructure.storage.efficiency.hotTier'),
      t('infrastructure.storage.efficiency.warmTier'),
      t('infrastructure.storage.efficiency.coldTier')
    ],
    datasets: [
      {
<<<<<<< HEAD
        label: t('infrastructure.storage.efficiency.size'),
        data: [
          data.tieringEffectiveness.hot.size,
          data.tieringEffectiveness.warm.size,
          data.tieringEffectiveness.cold.size
        ],
        backgroundColor: '#3b82f6'
      },
      {
        label: t('infrastructure.storage.efficiency.cost'),
        data: [
          data.tieringEffectiveness.hot.cost,
          data.tieringEffectiveness.warm.cost,
          data.tieringEffectiveness.cold.cost
        ],
        backgroundColor: '#ef4444'
=======
        label: t('infrastructure.storage.efficiency.utilization'),
        data: [
          data.tieringEffectiveness.hotTierUtilization,
          data.tieringEffectiveness.warmTierUtilization,
          data.tieringEffectiveness.coldTierUtilization
        ],
        backgroundColor: '#3b82f6'
>>>>>>> origin/main
      }
    ]
  }

  const barOptions: ChartOptions<'bar'> = {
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
          font: { family: isRTL ? 'Vazir' : 'inherit' },
          callback: (value) => {
            if (typeof value === 'number') {
<<<<<<< HEAD
              return value > 1000000 ? formatBytes(value) : formatCurrency(value)
=======
              return `${value}%`
>>>>>>> origin/main
            }
            return value
          }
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
            const label = context.dataset.label
            if (label?.includes(t('infrastructure.storage.efficiency.size'))) {
              return `${label}: ${formatBytes(value)}`
            }
            return `${label}: ${formatCurrency(value)}`
          }
        }
      }
    }
  }

  const getEffortColor = (effort: string) => {
    switch (effort) {
      case 'low': return 'text-green-600 dark:text-green-400'
      case 'medium': return 'text-yellow-600 dark:text-yellow-400'
      case 'high': return 'text-red-600 dark:text-red-400'
      default: return 'text-gray-600 dark:text-gray-400'
    }
  }

  const getEffortBg = (effort: string) => {
    switch (effort) {
      case 'low': return 'bg-green-100 dark:bg-green-900/20'
      case 'medium': return 'bg-yellow-100 dark:bg-yellow-900/20'
      case 'high': return 'bg-red-100 dark:bg-red-900/20'
      default: return 'bg-gray-100 dark:bg-gray-900/20'
    }
  }

  return (
    <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
      {/* Header */}
      <h2 className={`text-xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
        {t('infrastructure.storage.efficiency.title')}
      </h2>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Deduplication */}
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.efficiency.deduplication')}
          </h3>
          <div className="flex justify-between items-end">
            <div>
              <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {data.deduplication.ratio}:1
              </p>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {t('common.ratio')}
              </p>
            </div>
            <div className="text-right">
              <p className="text-green-600 dark:text-green-400 font-semibold">
                {formatBytes(data.deduplication.savedBytes)}
              </p>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {data.deduplication.savingsPercentage}% {t('common.saved')}
              </p>
            </div>
          </div>
        </div>

        {/* Compression */}
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.efficiency.compression')}
          </h3>
          <div className="flex justify-between items-end">
            <div>
              <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {data.compression.ratio}:1
              </p>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {t('common.ratio')}
              </p>
            </div>
            <div className="text-right">
              <p className="text-green-600 dark:text-green-400 font-semibold">
                {formatBytes(data.compression.savedBytes)}
              </p>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {data.compression.savingsPercentage}% {t('common.saved')}
              </p>
            </div>
          </div>
        </div>

        {/* Thin Provisioning */}
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.efficiency.thinProvisioning')}
          </h3>
          <div className="flex justify-between items-end">
            <div>
              <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {data.thinProvisioning.efficiency}%
              </p>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {t('common.efficiency')}
              </p>
            </div>
            <div className="text-right">
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
<<<<<<< HEAD
                {formatBytes(data.thinProvisioning.used)} / {formatBytes(data.thinProvisioning.allocated)}
=======
                {formatBytes(data.thinProvisioning.usedSpace)} / {formatBytes(data.thinProvisioning.allocatedSpace)}
>>>>>>> origin/main
              </p>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {t('infrastructure.storage.efficiency.usedVsAllocated')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Savings Overview */}
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.storage.efficiency.savingsOverview')}
          </h3>
          <div className="h-64">
            <Doughnut data={savingsChartData} options={doughnutOptions} />
          </div>
        </div>

        {/* Tiering Effectiveness */}
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.storage.efficiency.tieringEffectiveness')}
          </h3>
          <div className="h-64">
            <Bar data={tieringChartData} options={barOptions} />
          </div>
        </div>
      </div>

      {/* Orphaned Storage */}
      <div className="mb-6">
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.efficiency.orphanedStorage')}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.storage.efficiency.location')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.storage.efficiency.size')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.storage.efficiency.lastAccessed')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.storage.efficiency.estimatedCost')}
                </th>
              </tr>
            </thead>
            <tbody>
<<<<<<< HEAD
              {data.orphanedStorage.map((item, index) => (
=======
              {data.orphanedStorage?.map((item, index) => (
>>>>>>> origin/main
                <tr key={index} className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                  <td className={`px-4 py-3 font-mono text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                    {item.location}
                  </td>
                  <td className={`px-4 py-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                    {formatBytes(item.size)}
                  </td>
                  <td className={`px-4 py-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                    {new Date(item.lastAccessed).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3 text-red-600 dark:text-red-400 font-semibold">
                    {formatCurrency(item.estimatedCost)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recommendations */}
      <div>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.efficiency.recommendations')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
<<<<<<< HEAD
          {data.recommendations.map((rec, index) => (
=======
          {data.recommendations?.map((rec, index) => (
>>>>>>> origin/main
            <div
              key={index}
              className={`p-4 rounded-lg border ${
                theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <h4 className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
<<<<<<< HEAD
                  {rec.action}
=======
                  {rec.type}
>>>>>>> origin/main
                </h4>
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getEffortBg(rec.effort)} ${getEffortColor(rec.effort)}`}>
                  {t(`infrastructure.storage.efficiency.effort.${rec.effort}`)}
                </span>
              </div>
              <p className={`text-sm mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
<<<<<<< HEAD
                {rec.impact}
=======
                {rec.description}
>>>>>>> origin/main
              </p>
              <p className="text-green-600 dark:text-green-400 font-semibold">
                {t('infrastructure.storage.efficiency.potentialSavings')}: {formatCurrency(rec.potentialSavings)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default StorageEfficiencyOptimization
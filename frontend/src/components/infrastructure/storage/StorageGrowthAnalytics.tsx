import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { useLanguage } from '../../../hooks/useLanguage'
import { StorageGrowthData } from '../../../services/storageService'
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
  Filler
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

interface Props {
  data: StorageGrowthData
  dateRange: { start: string; end: string }
}

const StorageGrowthAnalytics = ({ data, dateRange }: Props) => {
  const { t } = useTranslation()
  const { theme } = useTheme()
<<<<<<< HEAD
  const { language } = useLanguage()
  const isRTL = language === 'fa'
=======
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'
>>>>>>> origin/main
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | '365d'>('30d')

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

  const getFilteredData = () => {
    const days = { '7d': 7, '30d': 30, '90d': 90, '365d': 365 }[timeRange]
    return data.historicalData.slice(-days)
  }

  const filteredData = getFilteredData()

  // Historical Growth Line Chart
  const growthChartData = {
<<<<<<< HEAD
    labels: filteredData.map(d => new Date(d.date).toLocaleDateString()),
    datasets: [
      {
        label: t('infrastructure.storage.growthAnalytics.usedCapacity'),
        data: filteredData.map(d => d.used),
=======
    labels: filteredData?.map(d => new Date(d.date).toLocaleDateString()),
    datasets: [
      {
        label: t('infrastructure.storage.growthAnalytics.usedCapacity'),
        data: filteredData?.map(d => d.used),
>>>>>>> origin/main
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: t('infrastructure.storage.growthAnalytics.totalCapacity'),
<<<<<<< HEAD
        data: filteredData.map(d => d.capacity),
=======
        data: filteredData?.map(d => d.capacity),
>>>>>>> origin/main
        borderColor: '#10b981',
        borderDash: [5, 5],
        backgroundColor: 'transparent',
        fill: false
      }
    ]
  }

  const lineOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        ticks: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' },
          maxRotation: 45,
          minRotation: 45
        },
        grid: {
          display: false
        }
      },
      y: {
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

  // Segment Growth Bar Chart
  const segmentChartData = {
<<<<<<< HEAD
    labels: data.segmentGrowth.map(s => s.segment),
    datasets: [
      {
        label: t('infrastructure.storage.growthAnalytics.currentUsage'),
        data: data.segmentGrowth.map(s => s.currentUsage),
=======
    labels: data.segmentGrowth?.map(s => s.segment),
    datasets: [
      {
        label: t('infrastructure.storage.growthAnalytics.currentUsage'),
        data: data.segmentGrowth?.map(s => s.currentUsage),
>>>>>>> origin/main
        backgroundColor: '#3b82f6'
      },
      {
        label: t('infrastructure.storage.growthAnalytics.projectedUsage'),
<<<<<<< HEAD
        data: data.segmentGrowth.map(s => s.projected),
=======
        data: data.segmentGrowth?.map(s => s.projected),
>>>>>>> origin/main
        backgroundColor: '#10b981'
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

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'text-green-600 dark:text-green-400'
    if (confidence >= 60) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-red-600 dark:text-red-400'
  }

  return (
    <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.growthAnalytics.title')}
        </h2>
        <div className="flex gap-2">
<<<<<<< HEAD
          {(['7d', '30d', '90d', '365d'] as const).map((range) => (
=======
          {(['7d', '30d', '90d', '365d'] as const)?.map((range) => (
>>>>>>> origin/main
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3 py-1 text-sm rounded-md transition-colors ${
                timeRange === range
                  ? 'bg-blue-600 text-white'
                  : theme === 'dark'
                  ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {t(`common.timeRange.${range}`)}
            </button>
          ))}
        </div>
      </div>

      {/* Predictions Grid */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.growthAnalytics.threeMonthPrediction')}
          </h3>
          <p className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {formatBytes(data.predictions.threeMonths.value)}
          </p>
          <p className={`text-sm mt-1 ${getConfidenceColor(data.predictions.threeMonths.confidence)}`}>
            {data.predictions.threeMonths.confidence}% {t('common.confidence')}
          </p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.growthAnalytics.sixMonthPrediction')}
          </h3>
          <p className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {formatBytes(data.predictions.sixMonths.value)}
          </p>
          <p className={`text-sm mt-1 ${getConfidenceColor(data.predictions.sixMonths.confidence)}`}>
            {data.predictions.sixMonths.confidence}% {t('common.confidence')}
          </p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.growthAnalytics.twelveMonthPrediction')}
          </h3>
          <p className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {formatBytes(data.predictions.twelveMonths.value)}
          </p>
          <p className={`text-sm mt-1 ${getConfidenceColor(data.predictions.twelveMonths.confidence)}`}>
            {data.predictions.twelveMonths.confidence}% {t('common.confidence')}
          </p>
        </div>
      </div>

      {/* Growth Chart */}
      <div className={`p-4 rounded-lg mb-6 ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.growthAnalytics.historicalGrowth')}
        </h3>
        <div className="h-64">
          <Line data={growthChartData} options={lineOptions} />
        </div>
      </div>

      {/* Segment Growth Chart */}
      <div className={`p-4 rounded-lg mb-6 ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.growthAnalytics.segmentGrowth')}
        </h3>
        <div className="h-48">
          <Bar data={segmentChartData} options={barOptions} />
        </div>
      </div>

      {/* Seasonal Patterns */}
      <div className="mb-6">
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.growthAnalytics.seasonalPatterns')}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
<<<<<<< HEAD
          {data.seasonalPatterns.map((pattern) => (
=======
          {data.seasonalPatterns?.map((pattern) => (
>>>>>>> origin/main
            <div
              key={pattern.month}
              className={`p-3 rounded-lg text-center ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}
            >
              <p className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {pattern.month}
              </p>
              <p className={`text-lg font-bold mt-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {pattern.averageGrowth}%
              </p>
              <p className={`text-xs mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                {t('infrastructure.storage.growthAnalytics.peakDays')}: {pattern.peakDays.join(', ')}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations */}
      <div>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.growthAnalytics.recommendations')}
        </h3>
        <div className="space-y-3">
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
              <div className="flex justify-between items-start">
                <div>
                  <h4 className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {rec.type}
                  </h4>
                  <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                    {rec.impact}
                  </p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    ${rec.cost.toLocaleString()}
                  </p>
                  <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                    {rec.timeline}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default StorageGrowthAnalytics
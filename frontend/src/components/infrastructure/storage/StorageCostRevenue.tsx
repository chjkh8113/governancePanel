import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { useLanguage } from '../../../hooks/useLanguage'
import { StorageFinancialData } from '../../../services/storageService'
import { Pie, Bar } from 'react-chartjs-2'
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
  data: StorageFinancialData
  selectedTier: string
}

const StorageCostRevenue = ({ data, selectedTier }: Props) => {
  const { t } = useTranslation()
  const { theme } = useTheme()
<<<<<<< HEAD
  const { language } = useLanguage()
  const isRTL = language === 'fa'
=======
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'
>>>>>>> origin/main

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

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

  // Cost Breakdown Pie Chart
  const costBreakdownData = {
    labels: [
      t('infrastructure.storage.costRevenue.hardware'),
      t('infrastructure.storage.costRevenue.power'),
      t('infrastructure.storage.costRevenue.cooling'),
      t('infrastructure.storage.costRevenue.maintenance'),
      t('infrastructure.storage.costRevenue.personnel')
    ],
    datasets: [{
      data: [
        data.costBreakdown.hardware,
        data.costBreakdown.power,
        data.costBreakdown.cooling,
        data.costBreakdown.maintenance,
        data.costBreakdown.personnel
      ],
      backgroundColor: [
        '#3b82f6',
        '#10b981',
        '#f59e0b',
        '#ef4444',
        '#8b5cf6'
      ],
      borderWidth: 0
    }]
  }

  const pieOptions: ChartOptions<'pie'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' },
          padding: 10
        }
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const value = context.parsed as number
<<<<<<< HEAD
            const percentage = ((value / data.totalCost) * 100).toFixed(1)
=======
            const percentage = ((value / data.totalCost) * 100)?.toFixed(1)
>>>>>>> origin/main
            return `${context.label}: ${formatCurrency(value)} (${percentage}%)`
          }
        }
      }
    }
  }

  // Tier Analysis Bar Chart
  const tierData = selectedTier === 'all' 
    ? data.tierAnalysis 
    : data.tierAnalysis.filter(t => t.tier.toLowerCase() === selectedTier)

  const tierChartData = {
<<<<<<< HEAD
    labels: tierData.map(t => t.tier),
    datasets: [
      {
        label: t('infrastructure.storage.costRevenue.revenue'),
        data: tierData.map(t => t.revenue),
=======
    labels: tierData?.map(t => t.tier),
    datasets: [
      {
        label: t('infrastructure.storage.costRevenue.revenue'),
        data: tierData?.map(t => t.revenue),
>>>>>>> origin/main
        backgroundColor: '#10b981'
      },
      {
        label: t('infrastructure.storage.costRevenue.cost'),
<<<<<<< HEAD
        data: tierData.map(t => t.cost),
=======
        data: tierData?.map(t => t.cost),
>>>>>>> origin/main
        backgroundColor: '#ef4444'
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
          callback: (value) => formatCurrency(value as number)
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
            return `${context.dataset.label}: ${formatCurrency(value)}`
          }
        }
      }
    }
  }

  const getMarginColor = (margin: number) => {
    if (margin >= 50) return 'text-green-600 dark:text-green-400'
    if (margin >= 30) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-red-600 dark:text-red-400'
  }

  return (
    <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
      {/* Header */}
      <h2 className={`text-xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
        {t('infrastructure.storage.costRevenue.title')}
      </h2>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.costRevenue.totalRevenue')}
          </h3>
          <p className={`text-xl font-bold text-green-600 dark:text-green-400`}>
            {formatCurrency(data.totalRevenue)}
          </p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.costRevenue.totalCost')}
          </h3>
          <p className={`text-xl font-bold text-red-600 dark:text-red-400`}>
            {formatCurrency(data.totalCost)}
          </p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.costRevenue.profit')}
          </h3>
          <p className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {formatCurrency(data.totalRevenue - data.totalCost)}
          </p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.costRevenue.profitMargin')}
          </h3>
          <p className={`text-xl font-bold ${getMarginColor(data.profitMargin)}`}>
            {data.profitMargin}%
          </p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Cost Breakdown Chart */}
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.storage.costRevenue.costBreakdown')}
          </h3>
          <div className="h-64">
            <Pie data={costBreakdownData} options={pieOptions} />
          </div>
        </div>

        {/* Tier Analysis Chart */}
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.storage.costRevenue.tierAnalysis')}
          </h3>
          <div className="h-64">
            <Bar data={tierChartData} options={barOptions} />
          </div>
        </div>
      </div>

      {/* Tier Details Table */}
      <div className="mb-6">
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.costRevenue.tierDetails')}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.storage.costRevenue.tier')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.storage.costRevenue.capacity')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.storage.costRevenue.revenue')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.storage.costRevenue.cost')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.storage.costRevenue.roi')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.storage.costRevenue.margin')}
                </th>
              </tr>
            </thead>
            <tbody>
<<<<<<< HEAD
              {tierData.map((tier) => (
=======
              {tierData?.map((tier) => (
>>>>>>> origin/main
                <tr key={tier.tier} className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                  <td className={`px-4 py-3 font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                    {tier.tier}
                  </td>
                  <td className={`px-4 py-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                    {formatBytes(tier.capacity)}
                  </td>
                  <td className={`px-4 py-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                    {formatCurrency(tier.revenue)}
                  </td>
                  <td className={`px-4 py-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                    {formatCurrency(tier.cost)}
                  </td>
                  <td className={`px-4 py-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
<<<<<<< HEAD
                    {tier.roi.toFixed(1)}%
=======
                    {tier.roi?.toFixed(1)}%
>>>>>>> origin/main
                  </td>
                  <td className={`px-4 py-3 ${getMarginColor(tier.margin)}`}>
                    {tier.margin}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Optimization Suggestions */}
      <div className="mb-6">
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.costRevenue.optimizations')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
<<<<<<< HEAD
          {data.optimizationSuggestions.map((suggestion, index) => (
=======
          {data.optimizationSuggestions?.map((suggestion, index) => (
>>>>>>> origin/main
            <div
              key={index}
              className={`p-4 rounded-lg border ${
                theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
              }`}
            >
              <h4 className={`font-medium mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {suggestion.title}
              </h4>
              <p className={`text-sm mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {suggestion.implementation}
              </p>
              <p className="text-green-600 dark:text-green-400 font-semibold">
                {t('infrastructure.storage.costRevenue.potentialSavings')}: {formatCurrency(suggestion.potentialSavings)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Underutilized Storage */}
      <div>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.costRevenue.underutilized')}
        </h3>
        <div className="space-y-3">
<<<<<<< HEAD
          {data.underutilized.map((item, index) => (
=======
          {data.underutilized?.map((item, index) => (
>>>>>>> origin/main
            <div
              key={index}
              className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {item.location}
                  </p>
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                    {formatBytes(item.capacity)} @ {item.utilization}% {t('common.utilization')}
                  </p>
                </div>
                <p className="text-red-600 dark:text-red-400 font-semibold">
                  {formatCurrency(item.monthlyCost)}/{t('common.month')}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default StorageCostRevenue
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { useLanguage } from '../../../hooks/useLanguage'
import { CustomerStorageData } from '../../../services/storageService'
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
  data: CustomerStorageData
  selectedSegment: string
}

const CustomerStorageDistribution = ({ data, selectedSegment }: Props) => {
  const { t } = useTranslation()
  const { theme } = useTheme()
<<<<<<< HEAD
  const { language } = useLanguage()
  const isRTL = language === 'fa'
=======
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'
>>>>>>> origin/main
  const [viewMode, setViewMode] = useState<'usage' | 'revenue'>('usage')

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

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getChurnRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'text-green-600 dark:text-green-400'
      case 'medium': return 'text-yellow-600 dark:text-yellow-400'
      case 'high': return 'text-red-600 dark:text-red-400'
      default: return 'text-gray-600 dark:text-gray-400'
    }
  }

  const getChurnRiskBg = (risk: string) => {
    switch (risk) {
      case 'low': return 'bg-green-100 dark:bg-green-900/20'
      case 'medium': return 'bg-yellow-100 dark:bg-yellow-900/20'
      case 'high': return 'bg-red-100 dark:bg-red-900/20'
      default: return 'bg-gray-100 dark:bg-gray-900/20'
    }
  }

<<<<<<< HEAD
  // Filter data based on selected segment
  const filteredCustomers = selectedSegment === 'all'
    ? data.topConsumers
    : data.topConsumers.filter(c => c.segment.toLowerCase() === selectedSegment)

  const filteredSegments = selectedSegment === 'all'
    ? data.segmentDistribution
    : data.segmentDistribution.filter(s => s.segment.toLowerCase() === selectedSegment)

  // Segment Distribution Pie Chart
  const segmentChartData = {
    labels: data.segmentDistribution.map(s => s.segment),
    datasets: [{
      data: data.segmentDistribution.map(s => 
        viewMode === 'usage' ? s.totalUsage : s.revenue
=======
  // Filter data based on selected segment with null checks
  const filteredCustomers = selectedSegment === 'all'
    ? (data?.topConsumers || [])
    : (data?.topConsumers || []).filter(c => c.segment?.toLowerCase() === selectedSegment)

  const filteredSegments = selectedSegment === 'all'
    ? (data?.segmentDistribution || [])
    : (data?.segmentDistribution || []).filter(s => s.segment?.toLowerCase() === selectedSegment)

  // Segment Distribution Pie Chart
  const segmentChartData = {
    labels: (data?.segmentDistribution || [])?.map(s => s?.segment || 'Unknown'),
    datasets: [{
      data: (data?.segmentDistribution || [])?.map(s => 
        viewMode === 'usage' ? (s?.totalUsage || 0) : (s?.revenue || 0)
>>>>>>> origin/main
      ),
      backgroundColor: [
        '#3b82f6',
        '#10b981',
        '#f59e0b',
        '#8b5cf6',
        '#ef4444'
      ],
      borderWidth: 0
    }]
  }

  const pieOptions: ChartOptions<'doughnut'> = {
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
            const total = (context.dataset.data as number[]).reduce((a, b) => a + b, 0)
<<<<<<< HEAD
            const percentage = ((value / total) * 100).toFixed(1)
=======
            const percentage = ((value / total) * 100)?.toFixed(1)
>>>>>>> origin/main
            const formattedValue = viewMode === 'usage' ? formatBytes(value) : formatCurrency(value)
            return `${context.label}: ${formattedValue} (${percentage}%)`
          }
        }
      }
    }
  }

  // Top Customers Bar Chart
  const topCustomersChartData = {
<<<<<<< HEAD
    labels: filteredCustomers.slice(0, 10).map(c => c.name),
    datasets: [{
      label: viewMode === 'usage' ? t('infrastructure.storage.customerDistribution.usage') : t('infrastructure.storage.customerDistribution.revenue'),
      data: filteredCustomers.slice(0, 10).map(c => viewMode === 'usage' ? c.usage : c.revenue),
      backgroundColor: filteredCustomers.slice(0, 10).map(c => {
        if (c.churnRisk === 'high') return '#ef4444'
        if (c.churnRisk === 'medium') return '#f59e0b'
=======
    labels: filteredCustomers.slice(0, 10)?.map(c => c?.name || 'Unknown'),
    datasets: [{
      label: viewMode === 'usage' ? t('infrastructure.storage.customerDistribution.usage') : t('infrastructure.storage.customerDistribution.revenue'),
      data: filteredCustomers.slice(0, 10)?.map(c => viewMode === 'usage' ? (c?.usage || 0) : (c?.revenue || 0)),
      backgroundColor: filteredCustomers.slice(0, 10)?.map(c => {
        if (c?.churnRisk === 'high') return '#ef4444'
        if (c?.churnRisk === 'medium') return '#f59e0b'
>>>>>>> origin/main
        return '#10b981'
      }),
      borderRadius: 4
    }]
  }

  const barOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: 'y',
    scales: {
      x: {
        ticks: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' },
          callback: (value) => viewMode === 'usage' ? formatBytes(value as number) : formatCurrency(value as number)
        },
        grid: {
          color: theme === 'dark' ? '#374151' : '#e5e7eb'
        }
      },
      y: {
        ticks: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' }
        },
        grid: {
          display: false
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
            const value = context.parsed.x as number
            return viewMode === 'usage' ? formatBytes(value) : formatCurrency(value)
          }
        }
      }
    }
  }

  return (
    <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.customerDistribution.title')}
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('usage')}
            className={`px-3 py-1 text-sm rounded-md transition-colors ${
              viewMode === 'usage'
                ? 'bg-blue-600 text-white'
                : theme === 'dark'
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {t('infrastructure.storage.customerDistribution.usage')}
          </button>
          <button
            onClick={() => setViewMode('revenue')}
            className={`px-3 py-1 text-sm rounded-md transition-colors ${
              viewMode === 'revenue'
                ? 'bg-blue-600 text-white'
                : theme === 'dark'
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {t('infrastructure.storage.customerDistribution.revenue')}
          </button>
        </div>
      </div>

      {/* Segment Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
<<<<<<< HEAD
        {filteredSegments.map((segment) => (
=======
        {filteredSegments?.map((segment) => (
>>>>>>> origin/main
          <div key={segment.segment} className={`p-3 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h3 className={`text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {segment.segment}
            </h3>
            <p className={`text-lg font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {segment.customerCount} {t('common.customers')}
            </p>
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {viewMode === 'usage' ? formatBytes(segment.totalUsage) : formatCurrency(segment.revenue)}
            </p>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Segment Distribution Chart */}
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.storage.customerDistribution.segmentBreakdown')}
          </h3>
          <div className="h-64">
            <Doughnut data={segmentChartData} options={pieOptions} />
          </div>
        </div>

        {/* Top Customers Chart */}
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.storage.customerDistribution.topCustomers')}
          </h3>
          <div className="h-64">
            <Bar data={topCustomersChartData} options={barOptions} />
          </div>
        </div>
      </div>

      {/* Customer Details Table */}
      <div className="mb-6">
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.customerDistribution.customerDetails')}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.storage.customerDistribution.customer')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.storage.customerDistribution.segment')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.storage.customerDistribution.usage')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.storage.customerDistribution.revenue')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.storage.customerDistribution.growth')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.storage.customerDistribution.churnRisk')}
                </th>
              </tr>
            </thead>
            <tbody>
<<<<<<< HEAD
              {filteredCustomers.slice(0, 10).map((customer) => (
=======
              {filteredCustomers.slice(0, 10)?.map((customer) => (
>>>>>>> origin/main
                <tr key={customer.id} className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                  <td className={`px-4 py-3 font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                    {customer.name}
                  </td>
                  <td className={`px-4 py-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                    {customer.segment}
                  </td>
                  <td className={`px-4 py-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                    {formatBytes(customer.usage)}
                  </td>
                  <td className={`px-4 py-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                    {formatCurrency(customer.revenue)}
                  </td>
                  <td className={`px-4 py-3 ${customer.growth > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    {customer.growth > 0 ? '+' : ''}{customer.growth}%
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getChurnRiskBg(customer.churnRisk)} ${getChurnRiskColor(customer.churnRisk)}`}>
                      {t(`infrastructure.storage.customerDistribution.risk.${customer.churnRisk}`)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quota Utilization */}
      <div>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.customerDistribution.quotaUtilization')}
        </h3>
        <div className="space-y-3">
<<<<<<< HEAD
          {data.quotaUtilization.slice(0, 5).map((quota) => {
            const customer = data.topConsumers.find(c => c.id === quota.customerId)
=======
          {(data?.quotaUtilization || []).slice(0, 5)?.map((quota) => {
            const customer = (data?.topConsumers || []).find(c => c?.id === quota?.customerId)
>>>>>>> origin/main
            return (
              <div key={quota.customerId} className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <div className="flex justify-between items-center mb-2">
                  <span className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {customer?.name}
                  </span>
                  <span className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
<<<<<<< HEAD
                    {formatBytes(quota.used)} / {formatBytes(quota.quota)}
=======
                    {formatBytes(quota?.used || 0)} / {formatBytes(quota?.quota || 0)}
>>>>>>> origin/main
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
<<<<<<< HEAD
                      quota.percentage >= 90 ? 'bg-red-500' : 
                      quota.percentage >= 70 ? 'bg-yellow-500' : 
                      'bg-green-500'
                    }`}
                    style={{ width: `${quota.percentage}%` }}
=======
                      (quota?.percentage || 0) >= 90 ? 'bg-red-500' : 
                      (quota?.percentage || 0) >= 70 ? 'bg-yellow-500' : 
                      'bg-green-500'
                    }`}
                    style={{ width: `${quota?.percentage || 0}%` }}
>>>>>>> origin/main
                  />
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
<<<<<<< HEAD
                    {quota.percentage.toFixed(1)}% {t('common.utilized')}
                  </span>
                  {quota.upsellOpportunity && (
=======
                    {(quota?.percentage || 0)?.toFixed(1)}% {t('common.utilized')}
                  </span>
                  {quota?.upsellOpportunity && (
>>>>>>> origin/main
                    <span className="text-sm text-blue-600 dark:text-blue-400">
                      {t('infrastructure.storage.customerDistribution.upsellOpportunity')}
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default CustomerStorageDistribution
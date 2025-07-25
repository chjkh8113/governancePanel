import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { useLanguage } from '../../../hooks/useLanguage'
import { TrafficOverviewData } from '../../../services/trafficService'
import { Line, Doughnut, Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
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
  ArcElement,
  BarElement,
  Title,
  Tooltip,
  Legend
)

interface Props {
  data: TrafficOverviewData
}

const ExecutiveTrafficOverview = ({ data }: Props) => {
  const { t } = useTranslation()
  const { theme } = useTheme()
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'
  const [lastUpdate, setLastUpdate] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(new Date())
    }, 30000) // Update every 30 seconds for real-time feel
    return () => clearInterval(interval)
  }, [])

  const formatBandwidth = (value: number, unit: string) => {
    return `${value?.toLocaleString()} ${unit}`
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value)
  }

  const getChangeColor = (change: number) => {
    if (change > 0) return 'text-green-600 dark:text-green-400'
    if (change < 0) return 'text-red-600 dark:text-red-400'
    return 'text-gray-600 dark:text-gray-400'
  }

  const getChangeIcon = (change: number) => {
    if (change > 0) return '↗'
    if (change < 0) return '↘'
    return '→'
  }

  // Internet vs Internal Traffic Chart
  const internetInternalChartData = {
    labels: [t('traffic.types.internet'), t('traffic.types.internal')],
    datasets: [{
      data: [data.internetVsInternal.internet.value, data.internetVsInternal.internal.value],
      backgroundColor: [
        theme === 'dark' ? '#3b82f6' : '#2563eb',
        theme === 'dark' ? '#10b981' : '#059669'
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
            const total = data.internetVsInternal.internet.value + data.internetVsInternal.internal.value
            const percentage = ((value / total) * 100)?.toFixed(1)
            return `${context.label}: ${formatBandwidth(value, 'Mbps')} (${percentage}%)`
          }
        }
      }
    }
  }

  // Peak Patterns Chart
  const peakPatternsData = {
    labels: data.peakPatterns.map(p => `${p.hour}:00`),
    datasets: [
      {
        label: t('traffic.overview.bandwidth'),
        data: data.peakPatterns.map(p => p.bandwidth),
        borderColor: theme === 'dark' ? '#3b82f6' : '#2563eb',
        backgroundColor: theme === 'dark' ? 'rgba(59, 130, 246, 0.1)' : 'rgba(37, 99, 235, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: t('traffic.overview.cost'),
        data: data.peakPatterns.map(p => p.cost),
        borderColor: theme === 'dark' ? '#10b981' : '#059669',
        backgroundColor: theme === 'dark' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(5, 150, 105, 0.1)',
        fill: true,
        tension: 0.4,
        yAxisID: 'y1'
      }
    ]
  }

  const lineOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index' as const,
      intersect: false,
    },
    scales: {
      x: {
        display: true,
        ticks: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' }
        },
        grid: {
          color: theme === 'dark' ? '#374151' : '#e5e7eb'
        }
      },
      y: {
        type: 'linear' as const,
        display: true,
        position: 'left' as const,
        ticks: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' },
          callback: (value) => `${value} Mbps`
        },
        grid: {
          color: theme === 'dark' ? '#374151' : '#e5e7eb'
        }
      },
      y1: {
        type: 'linear' as const,
        display: true,
        position: 'right' as const,
        ticks: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' },
          callback: (value) => `$${value}`
        },
        grid: {
          drawOnChartArea: false,
        },
      },
    },
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' }
        }
      }
    }
  }

  // Geographic Heat Map Bar Chart
  const geoHeatMapData = {
    labels: data.geographicHeatMap.map(location => location.location),
    datasets: [
      {
        label: t('traffic.overview.bandwidth'),
        data: data.geographicHeatMap.map(location => location.bandwidth),
        backgroundColor: theme === 'dark' ? '#3b82f6' : '#2563eb',
        borderRadius: 4
      },
      {
        label: t('traffic.overview.revenue'),
        data: data.geographicHeatMap.map(location => location.revenue / 1000), // Convert to thousands
        backgroundColor: theme === 'dark' ? '#10b981' : '#059669',
        borderRadius: 4,
        yAxisID: 'y1'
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
          callback: (value) => `${value} Mbps`
        },
        grid: {
          color: theme === 'dark' ? '#374151' : '#e5e7eb'
        }
      },
      y1: {
        type: 'linear' as const,
        display: true,
        position: 'right' as const,
        ticks: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' },
          callback: (value) => `$${value}K`
        },
        grid: {
          drawOnChartArea: false,
        },
      }
    },
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' }
        }
      }
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={`p-6 rounded-lg shadow-md ${
        theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
      }`}>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">
            {t('traffic.overview.title')}
          </h2>
          <span className={`text-sm ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            {t('common.lastUpdate')}: {lastUpdate.toLocaleTimeString()}
          </span>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Total Bandwidth */}
          <div className={`p-4 rounded-lg ${
            theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'
          }`}>
            <h3 className={`text-sm font-medium mb-1 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
            }`}>
              {t('traffic.overview.totalBandwidth')}
            </h3>
            <p className="text-2xl font-bold">
              {formatBandwidth(data.totalBandwidth.value, data.totalBandwidth.unit)}
            </p>
            <div className={`flex items-center mt-1 text-sm ${getChangeColor(data.totalBandwidth.percentChange)}`}>
              <span className="mr-1">{getChangeIcon(data.totalBandwidth.percentChange)}</span>
              <span>{data.totalBandwidth.percentChange?.toFixed(1)}%</span>
            </div>
          </div>

          {/* Internet Traffic */}
          <div className={`p-4 rounded-lg ${
            theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'
          }`}>
            <h3 className={`text-sm font-medium mb-1 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
            }`}>
              {t('traffic.overview.internetTraffic')}
            </h3>
            <p className="text-2xl font-bold">
              {formatBandwidth(data.internetVsInternal.internet.value, 'Mbps')}
            </p>
            <p className={`text-sm mt-1 ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}>
              {t('traffic.overview.revenue')}: {formatCurrency(data.internetVsInternal.internet.revenue)}
            </p>
          </div>

          {/* 95th Percentile Billing */}
          <div className={`p-4 rounded-lg ${
            theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'
          }`}>
            <h3 className={`text-sm font-medium mb-1 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
            }`}>
              {t('traffic.overview.billing95th')}
            </h3>
            <p className="text-2xl font-bold">
              {formatBandwidth(data.billing95thPercentile.current, 'Mbps')}
            </p>
            <p className={`text-sm mt-1 ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}>
              {t('traffic.overview.revenue')}: {formatCurrency(data.billing95thPercentile.revenue)}
            </p>
          </div>

          {/* Projected 95th */}
          <div className={`p-4 rounded-lg ${
            theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'
          }`}>
            <h3 className={`text-sm font-medium mb-1 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
            }`}>
              {t('traffic.overview.projected95th')}
            </h3>
            <p className="text-2xl font-bold">
              {formatBandwidth(data.billing95thPercentile.projected, 'Mbps')}
            </p>
            <div className={`text-sm mt-1 ${getChangeColor(
              ((data.billing95thPercentile.projected - data.billing95thPercentile.current) / data.billing95thPercentile.current) * 100
            )}`}>
              <span className="mr-1">{getChangeIcon(
                ((data.billing95thPercentile.projected - data.billing95thPercentile.current) / data.billing95thPercentile.current) * 100
              )}</span>
              <span>
                {(((data.billing95thPercentile.projected - data.billing95thPercentile.current) / data.billing95thPercentile.current) * 100)?.toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row 1: Internet vs Internal Traffic */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Internet vs Internal Split */}
        <div className={`p-6 rounded-lg shadow-md ${
          theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
        }`}>
          <h3 className="text-lg font-semibold mb-4">
            {t('traffic.overview.internetVsInternal')}
          </h3>
          <div className="h-64 mb-4">
            <Doughnut data={internetInternalChartData} options={doughnutOptions} />
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>
                {t('traffic.overview.cost')}:
              </p>
              <p className="font-semibold">
                {formatCurrency(data.internetVsInternal.internet.cost + data.internetVsInternal.internal.cost)}
              </p>
            </div>
            <div>
              <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>
                {t('traffic.overview.revenue')}:
              </p>
              <p className="font-semibold">
                {formatCurrency(data.internetVsInternal.internet.revenue + data.internetVsInternal.internal.revenue)}
              </p>
            </div>
          </div>
        </div>

        {/* Geographic Distribution */}
        <div className={`p-6 rounded-lg shadow-md ${
          theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
        }`}>
          <h3 className="text-lg font-semibold mb-4">
            {t('traffic.overview.geographicDistribution')}
          </h3>
          <div className="h-64">
            <Bar data={geoHeatMapData} options={barOptions} />
          </div>
        </div>
      </div>

      {/* Charts Row 2: Peak Patterns */}
      <div className={`p-6 rounded-lg shadow-md ${
        theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
      }`}>
        <h3 className="text-lg font-semibold mb-4">
          {t('traffic.overview.peakPatterns')}
        </h3>
        <div className="h-80">
          <Line data={peakPatternsData} options={lineOptions} />
        </div>
      </div>

      {/* Geographic Heat Map Details Table */}
      <div className={`p-6 rounded-lg shadow-md ${
        theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
      }`}>
        <h3 className="text-lg font-semibold mb-4">
          {t('traffic.overview.datacenterDetails')}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b ${
                theme === 'dark' ? 'border-gray-700' : 'border-gray-200'
              }`}>
                <th className={`px-4 py-3 text-left text-sm font-medium ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {t('traffic.overview.location')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {t('traffic.overview.datacenter')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {t('traffic.overview.bandwidth')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {t('traffic.overview.cost')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {t('traffic.overview.revenue')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {t('traffic.overview.margin')}
                </th>
              </tr>
            </thead>
            <tbody>
              {data.geographicHeatMap.map((location, index) => {
                const margin = ((location.revenue - location.cost) / location.revenue) * 100
                return (
                  <tr key={index} className={`border-b ${
                    theme === 'dark' ? 'border-gray-700' : 'border-gray-200'
                  }`}>
                    <td className={`px-4 py-3 ${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-900'
                    }`}>
                      {location.location}
                    </td>
                    <td className={`px-4 py-3 ${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-900'
                    }`}>
                      {location.datacenter}
                    </td>
                    <td className={`px-4 py-3 ${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-900'
                    }`}>
                      {formatBandwidth(location.bandwidth, 'Mbps')}
                    </td>
                    <td className={`px-4 py-3 ${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-900'
                    }`}>
                      {formatCurrency(location.cost)}
                    </td>
                    <td className={`px-4 py-3 ${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-900'
                    }`}>
                      {formatCurrency(location.revenue)}
                    </td>
                    <td className={`px-4 py-3 ${getChangeColor(margin)}`}>
                      {margin?.toFixed(1)}%
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default ExecutiveTrafficOverview
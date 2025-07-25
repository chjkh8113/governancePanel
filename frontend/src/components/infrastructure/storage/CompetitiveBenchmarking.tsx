import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { useLanguage } from '../../../hooks/useLanguage'
import { MarketPositionData } from '../../../services/storageService'
import { Radar, Bar, Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions
} from 'chart.js'

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

interface Props {
  data: MarketPositionData
}

const CompetitiveBenchmarking = ({ data }: Props) => {
  const { t } = useTranslation()
  const { theme } = useTheme()
<<<<<<< HEAD
  const { language } = useLanguage()
  const isRTL = language === 'fa'
=======
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'
>>>>>>> origin/main
  const [viewMode, setViewMode] = useState<'features' | 'pricing'>('features')

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  // Feature Comparison Radar Chart
  const featureChartData = {
    labels: [
      t('infrastructure.storage.competitive.performance'),
      t('infrastructure.storage.competitive.reliability'),
      t('infrastructure.storage.competitive.cost'),
      t('infrastructure.storage.competitive.support')
    ],
    datasets: [
      {
        label: t('infrastructure.storage.competitive.ourPosition'),
        data: [
<<<<<<< HEAD
          data.features.performance.us,
          data.features.reliability.us,
          data.features.cost.us,
          data.features.support.us
=======
          data?.features?.performance?.us || 0,
          data?.features?.reliability?.us || 0,
          data?.features?.cost?.us || 0,
          data?.features?.support?.us || 0
>>>>>>> origin/main
        ],
        backgroundColor: 'rgba(59, 130, 246, 0.2)',
        borderColor: '#3b82f6',
        borderWidth: 2
      },
      {
        label: t('infrastructure.storage.competitive.marketLeader'),
        data: [
<<<<<<< HEAD
          data.features.performance.marketLeader,
          data.features.reliability.marketLeader,
          data.features.cost.marketLeader,
          data.features.support.marketLeader
=======
          data?.features?.performance?.marketLeader || 0,
          data?.features?.reliability?.marketLeader || 0,
          data?.features?.cost?.marketLeader || 0,
          data?.features?.support?.marketLeader || 0
>>>>>>> origin/main
        ],
        backgroundColor: 'rgba(16, 185, 129, 0.2)',
        borderColor: '#10b981',
        borderWidth: 2
      }
    ]
  }

  const radarOptions: ChartOptions<'radar'> = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      r: {
        min: 0,
        max: 100,
        ticks: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' }
        },
        grid: {
          color: theme === 'dark' ? '#374151' : '#e5e7eb'
        },
        pointLabels: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { 
            family: isRTL ? 'Vazir' : 'inherit',
            size: 12
          }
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
      }
    }
  }

  // Pricing Comparison Bar Chart
  const pricingChartData = {
    labels: [
      t('infrastructure.storage.competitive.ourCompany'),
<<<<<<< HEAD
      ...data.pricing.competitors.map(c => c.name)
=======
      ...data.pricing.competitors?.map(c => c.name)
>>>>>>> origin/main
    ],
    datasets: [{
      label: t('infrastructure.storage.competitive.pricePerTB'),
      data: [
        data.pricing.ourPrice,
<<<<<<< HEAD
        ...data.pricing.competitors.map(c => c.price)
=======
        ...data.pricing.competitors?.map(c => c.price)
>>>>>>> origin/main
      ],
      backgroundColor: [
        '#3b82f6',
        '#ef4444',
        '#f59e0b',
        '#10b981'
      ]
    }]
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
        display: false
      },
      tooltip: {
        callbacks: {
          label: (context) => formatCurrency(context.parsed.y)
        }
      }
    }
  }

  // Market Share Trend Line Chart
  const marketShareChartData = {
    labels: ['Q1', 'Q2', 'Q3', 'Q4', 'Current'],
    datasets: [{
      label: t('infrastructure.storage.competitive.marketShare'),
      data: data.marketShare.trend,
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
          font: { family: isRTL ? 'Vazir' : 'inherit' },
          callback: (value) => `${value}%`
        },
        grid: {
          color: theme === 'dark' ? '#374151' : '#e5e7eb'
        }
      }
    },
    plugins: {
      legend: {
        display: false
      }
    }
  }

  const getRatingColor = (rating: number) => {
    if (rating >= 4.5) return 'text-green-600 dark:text-green-400'
    if (rating >= 4.0) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-red-600 dark:text-red-400'
  }

  return (
    <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.competitive.title')}
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('features')}
            className={`px-3 py-1 text-sm rounded-md transition-colors ${
              viewMode === 'features'
                ? 'bg-blue-600 text-white'
                : theme === 'dark'
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {t('infrastructure.storage.competitive.features')}
          </button>
          <button
            onClick={() => setViewMode('pricing')}
            className={`px-3 py-1 text-sm rounded-md transition-colors ${
              viewMode === 'pricing'
                ? 'bg-blue-600 text-white'
                : theme === 'dark'
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {t('infrastructure.storage.competitive.pricing')}
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.competitive.marketShare')}
          </h3>
          <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {data.marketShare.percentage}%
          </p>
          <p className={`text-sm mt-1 ${data.marketShare.growth > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
            {data.marketShare.growth > 0 ? '+' : ''}{data.marketShare.growth}% {t('common.growth')}
          </p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.competitive.marketPosition')}
          </h3>
          <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            #{data.pricing.position}
          </p>
          <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            {t('infrastructure.storage.competitive.byPrice')}
          </p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.competitive.customerSatisfaction')}
          </h3>
          <p className={`text-2xl font-bold ${getRatingColor(data.customerSatisfaction.score)}`}>
            {data.customerSatisfaction.score}/5
          </p>
          <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            NPS: {data.customerSatisfaction.nps}
          </p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.competitive.priceVsMarket')}
          </h3>
<<<<<<< HEAD
          <p className={`text-2xl font-bold ${data.pricing.ourPrice < data.pricing.marketAverage ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
            {((data.pricing.ourPrice / data.pricing.marketAverage - 1) * 100).toFixed(0)}%
          </p>
          <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            {data.pricing.ourPrice < data.pricing.marketAverage ? t('common.belowAverage') : t('common.aboveAverage')}
=======
          <p className={`text-2xl font-bold ${(data?.pricing?.ourPrice || 0) < (data?.pricing?.marketAverage || 1) ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
            {(((data?.pricing?.ourPrice || 0) / (data?.pricing?.marketAverage || 1) - 1) * 100).toFixed(0)}%
          </p>
          <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            {(data?.pricing?.ourPrice || 0) < (data?.pricing?.marketAverage || 1) ? t('common.belowAverage') : t('common.aboveAverage')}
>>>>>>> origin/main
          </p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Feature Comparison / Pricing Chart */}
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {viewMode === 'features' 
              ? t('infrastructure.storage.competitive.featureComparison')
              : t('infrastructure.storage.competitive.pricingComparison')
            }
          </h3>
          <div className="h-64">
            {viewMode === 'features' ? (
              <Radar data={featureChartData} options={radarOptions} />
            ) : (
              <Bar data={pricingChartData} options={barOptions} />
            )}
          </div>
        </div>

        {/* Market Share Trend */}
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.storage.competitive.marketShareTrend')}
          </h3>
          <div className="h-64">
            <Line data={marketShareChartData} options={lineOptions} />
          </div>
        </div>
      </div>

      {/* Competitor Features */}
      {viewMode === 'pricing' && (
        <div className="mb-6">
          <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.storage.competitive.competitorFeatures')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
<<<<<<< HEAD
            {data.pricing.competitors.map((competitor) => (
=======
            {data.pricing.competitors?.map((competitor) => (
>>>>>>> origin/main
              <div
                key={competitor.name}
                className={`p-4 rounded-lg border ${
                  theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
                }`}
              >
                <h4 className={`font-medium mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {competitor.name}
                </h4>
                <p className={`text-lg font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {formatCurrency(competitor.price)}/TB
                </p>
                <ul className={`text-sm space-y-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
<<<<<<< HEAD
                  {competitor.features.map((feature, index) => (
=======
                  {competitor.features?.map((feature, index) => (
>>>>>>> origin/main
                    <li key={index}>• {feature}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Customer Reviews */}
      <div className="mb-6">
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.competitive.customerReviews')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
<<<<<<< HEAD
          {data.customerSatisfaction.reviews.map((review) => (
=======
          {data.customerSatisfaction.reviews?.map((review) => (
>>>>>>> origin/main
            <div
              key={review.source}
              className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}
            >
              <div className="flex justify-between items-center">
                <h4 className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {review.source}
                </h4>
                <span className={`text-lg font-bold ${getRatingColor(review.rating)}`}>
                  {review.rating}/5
                </span>
              </div>
              <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {review.count} {t('common.reviews')}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Innovation Status */}
      <div>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.competitive.innovationStatus')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`font-medium mb-2 text-green-600 dark:text-green-400`}>
              {t('infrastructure.storage.competitive.adopted')}
            </h4>
            <ul className={`text-sm space-y-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
<<<<<<< HEAD
              {data.innovation.adoptedTechnologies.map((tech, index) => (
=======
              {data.innovation.adoptedTechnologies?.map((tech, index) => (
>>>>>>> origin/main
                <li key={index}>• {tech}</li>
              ))}
            </ul>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`font-medium mb-2 text-blue-600 dark:text-blue-400`}>
              {t('infrastructure.storage.competitive.inPipeline')}
            </h4>
            <ul className={`text-sm space-y-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
<<<<<<< HEAD
              {data.innovation.inPipeline.map((tech, index) => (
=======
              {data.innovation.inPipeline?.map((tech, index) => (
>>>>>>> origin/main
                <li key={index}>• {tech}</li>
              ))}
            </ul>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`font-medium mb-2 text-yellow-600 dark:text-yellow-400`}>
              {t('infrastructure.storage.competitive.competitorTech')}
            </h4>
            <ul className={`text-sm space-y-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
<<<<<<< HEAD
              {data.innovation.competitorTech.map((tech, index) => (
=======
              {data.innovation.competitorTech?.map((tech, index) => (
>>>>>>> origin/main
                <li key={index}>• {tech}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CompetitiveBenchmarking
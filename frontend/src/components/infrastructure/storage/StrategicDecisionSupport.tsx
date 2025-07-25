import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { useLanguage } from '../../../hooks/useLanguage'
import { StrategicData } from '../../../services/storageService'
import { Radar, Bar } from 'react-chartjs-2'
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
  data: StrategicData
  allData: any // Full storage data for comprehensive analysis
}

const StrategicDecisionSupport = ({ data, allData }: Props) => {
  const { t } = useTranslation()
  const { theme } = useTheme()
<<<<<<< HEAD
  const { language } = useLanguage()
  const isRTL = language === 'fa'
=======
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'
>>>>>>> origin/main
  const [selectedDecision, setSelectedDecision] = useState(0)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'text-red-600 dark:text-red-400'
      case 'high': return 'text-orange-600 dark:text-orange-400'
      case 'medium': return 'text-yellow-600 dark:text-yellow-400'
      default: return 'text-gray-600 dark:text-gray-400'
    }
  }

  const getPriorityBg = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-100 dark:bg-red-900/20'
      case 'high': return 'bg-orange-100 dark:bg-orange-900/20'
      case 'medium': return 'bg-yellow-100 dark:bg-yellow-900/20'
      default: return 'bg-gray-100 dark:bg-gray-900/20'
    }
  }

  // Vendor Comparison Radar Chart
  const vendorChartData = {
    labels: [
      t('infrastructure.storage.strategic.performance'),
      t('infrastructure.storage.strategic.reliability'),
      t('infrastructure.storage.strategic.support'),
      t('infrastructure.storage.strategic.cost')
    ],
<<<<<<< HEAD
    datasets: data.vendorScores.map((vendor, index) => ({
=======
    datasets: data.vendorScores?.map((vendor, index) => ({
>>>>>>> origin/main
      label: vendor.vendor,
      data: [
        vendor.performance,
        vendor.reliability,
        vendor.support,
        vendor.cost
      ],
      backgroundColor: `rgba(${index * 50 + 50}, ${130 - index * 30}, ${246 - index * 40}, 0.2)`,
      borderColor: `rgb(${index * 50 + 50}, ${130 - index * 30}, ${246 - index * 40})`,
      borderWidth: 2
    }))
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

  // Profitability Analysis Bar Chart
  const profitabilityChartData = {
    labels: [
      t('infrastructure.storage.strategic.currentMargin'),
      t('infrastructure.storage.strategic.projectedMargin'),
      t('infrastructure.storage.strategic.industryAverage')
    ],
    datasets: [{
      label: t('infrastructure.storage.strategic.profitMargin'),
      data: [
        data.profitabilityAnalysis.currentMargin,
        data.profitabilityAnalysis.projectedMargin,
        45 // Industry average
      ],
      backgroundColor: [
        '#3b82f6',
        '#10b981',
        '#6b7280'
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
        max: 100,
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

  const getReadinessColor = (score: number) => {
    if (score >= 80) return 'text-green-600 dark:text-green-400'
    if (score >= 60) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-red-600 dark:text-red-400'
  }

  // Calculate executive summary metrics
  const executiveSummary = {
    capacityUtilization: allData.capacity.utilizationPercentage,
    monthlyGrowthRate: allData.capacity.projectedExhaustion.growthRate,
    healthScore: allData.cephHealth.healthScore,
    profitMargin: allData.financial.profitMargin,
    marketShare: allData.marketPosition.marketShare.percentage,
    complianceScore: allData.compliance.availability.current
  }

  return (
    <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
      {/* Header */}
      <h2 className={`text-2xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
        {t('infrastructure.storage.strategic.title')}
      </h2>

      {/* Executive Summary */}
      <div className="mb-6">
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.strategic.executiveSummary')}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className={`p-3 rounded-lg text-center ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('infrastructure.storage.strategic.utilization')}
            </p>
            <p className={`text-xl font-bold mt-1 ${executiveSummary.capacityUtilization > 80 ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
              {executiveSummary.capacityUtilization}%
            </p>
          </div>
          <div className={`p-3 rounded-lg text-center ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('infrastructure.storage.strategic.growthRate')}
            </p>
            <p className={`text-xl font-bold mt-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {executiveSummary.monthlyGrowthRate}%
            </p>
          </div>
          <div className={`p-3 rounded-lg text-center ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('infrastructure.storage.strategic.health')}
            </p>
            <p className={`text-xl font-bold mt-1 ${getReadinessColor(executiveSummary.healthScore)}`}>
              {executiveSummary.healthScore}%
            </p>
          </div>
          <div className={`p-3 rounded-lg text-center ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('infrastructure.storage.strategic.profitMargin')}
            </p>
            <p className={`text-xl font-bold mt-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {executiveSummary.profitMargin}%
            </p>
          </div>
          <div className={`p-3 rounded-lg text-center ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('infrastructure.storage.strategic.marketShare')}
            </p>
            <p className={`text-xl font-bold mt-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {executiveSummary.marketShare}%
            </p>
          </div>
          <div className={`p-3 rounded-lg text-center ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('infrastructure.storage.strategic.compliance')}
            </p>
            <p className={`text-xl font-bold mt-1 ${getReadinessColor(executiveSummary.complianceScore)}`}>
              {executiveSummary.complianceScore}%
            </p>
          </div>
        </div>
      </div>

      {/* Critical Decisions */}
      <div className="mb-6">
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.strategic.criticalDecisions')}
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="space-y-3">
<<<<<<< HEAD
            {data.decisions.map((decision, index) => (
=======
            {data.decisions?.map((decision, index) => (
>>>>>>> origin/main
              <div
                key={index}
                onClick={() => setSelectedDecision(index)}
                className={`p-4 rounded-lg border cursor-pointer transition-all ${
                  selectedDecision === index
                    ? theme === 'dark' 
                      ? 'bg-blue-900/20 border-blue-600' 
                      : 'bg-blue-50 border-blue-400'
                    : theme === 'dark'
                    ? 'bg-gray-700 border-gray-600 hover:bg-gray-600'
                    : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                        {decision.title}
                      </h4>
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getPriorityBg(decision.priority)} ${getPriorityColor(decision.priority)}`}>
                        {t(`infrastructure.storage.strategic.priority.${decision.priority}`)}
                      </span>
                    </div>
                    <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                      {decision.impact}
                    </p>
                  </div>
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                    {new Date(decision.deadline).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`font-medium mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {t('infrastructure.storage.strategic.decisionOptions')}
            </h4>
            {data.decisions[selectedDecision] && (
              <div className="space-y-2">
<<<<<<< HEAD
                {data.decisions[selectedDecision].options.map((option, index) => (
=======
                {data.decisions[selectedDecision].options?.map((option, index) => (
>>>>>>> origin/main
                  <div
                    key={index}
                    className={`p-3 rounded-lg ${theme === 'dark' ? 'bg-gray-600' : 'bg-white'}`}
                  >
                    <p className={`text-sm ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>
                      {index + 1}. {option}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Vendor Comparison */}
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.storage.strategic.vendorComparison')}
          </h3>
          <div className="h-64">
            <Radar data={vendorChartData} options={radarOptions} />
          </div>
          <div className="mt-4 space-y-2">
<<<<<<< HEAD
            {data.vendorScores.map((vendor) => (
=======
            {data.vendorScores?.map((vendor) => (
>>>>>>> origin/main
              <div key={vendor.vendor} className="flex justify-between items-center">
                <span className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {vendor.vendor}
                </span>
                <span className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
<<<<<<< HEAD
                  {vendor.overall.toFixed(1)}%
=======
                  {vendor.overall?.toFixed(1)}%
>>>>>>> origin/main
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Profitability Analysis */}
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.storage.strategic.profitabilityAnalysis')}
          </h3>
          <div className="h-64">
            <Bar data={profitabilityChartData} options={barOptions} />
          </div>
          <div className="mt-4">
            <p className={`text-sm mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.storage.strategic.breakEvenPoint')}: 
              <span className={`font-medium ml-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {formatCurrency(data.profitabilityAnalysis.breakEvenPoint)}
              </span>
            </p>
            <div className="space-y-1">
<<<<<<< HEAD
              {data.profitabilityAnalysis.recommendations.map((rec, index) => (
=======
              {data.profitabilityAnalysis.recommendations?.map((rec, index) => (
>>>>>>> origin/main
                <p key={index} className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  • {rec}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Migration Readiness */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.storage.strategic.migrationReadiness')}
          </h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {t('infrastructure.storage.strategic.readinessScore')}
                </span>
                <span className={`font-medium ${getReadinessColor(data.migrationReadiness.readinessScore)}`}>
                  {data.migrationReadiness.readinessScore}%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${
                    data.migrationReadiness.readinessScore >= 80 ? 'bg-green-500' :
                    data.migrationReadiness.readinessScore >= 60 ? 'bg-yellow-500' :
                    'bg-red-500'
                  }`}
                  style={{ width: `${data.migrationReadiness.readinessScore}%` }}
                />
              </div>
            </div>
            <div>
              <p className={`text-sm mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.storage.strategic.currentVersion')}: {data.migrationReadiness.currentVersion}
              </p>
              <p className={`text-sm mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.storage.strategic.targetVersion')}: {data.migrationReadiness.targetVersion}
              </p>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.storage.strategic.timeline')}: {data.migrationReadiness.timeline}
              </p>
            </div>
            <div>
              <p className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {t('infrastructure.storage.strategic.blockers')}:
              </p>
              <ul className={`text-sm space-y-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
<<<<<<< HEAD
                {data.migrationReadiness.blockers.map((blocker, index) => (
=======
                {data.migrationReadiness.blockers?.map((blocker, index) => (
>>>>>>> origin/main
                  <li key={index}>• {blocker}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Expansion Options */}
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.storage.strategic.expansionOptions')}
          </h3>
          <p className={`text-sm mb-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.strategic.requiredCapacity')}: {formatCurrency(data.expansionAnalysis.requiredCapacity)}
          </p>
          <div className="space-y-3">
<<<<<<< HEAD
            {data.expansionAnalysis.options.map((option, index) => (
=======
            {data.expansionAnalysis.options?.map((option, index) => (
>>>>>>> origin/main
              <div
                key={index}
                className={`p-3 rounded-lg border ${
                  theme === 'dark' ? 'bg-gray-600 border-gray-500' : 'bg-white border-gray-200'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {option.location}
                  </h4>
                  <div className="text-right">
                    <p className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                      {formatCurrency(option.cost)}
                    </p>
                    <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                      {option.timeline}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className={`text-green-600 dark:text-green-400`}>
                      {t('infrastructure.storage.strategic.pros')}:
                    </p>
                    <ul className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
<<<<<<< HEAD
                      {option.pros.map((pro, i) => (
=======
                      {option.pros?.map((pro, i) => (
>>>>>>> origin/main
                        <li key={i}>• {pro}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className={`text-red-600 dark:text-red-400`}>
                      {t('infrastructure.storage.strategic.cons')}:
                    </p>
                    <ul className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
<<<<<<< HEAD
                      {option.cons.map((con, i) => (
=======
                      {option.cons?.map((con, i) => (
>>>>>>> origin/main
                        <li key={i}>• {con}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default StrategicDecisionSupport
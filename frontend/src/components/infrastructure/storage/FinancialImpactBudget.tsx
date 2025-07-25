import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { useLanguage } from '../../../hooks/useLanguage'
import { BudgetData } from '../../../services/storageService'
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
  data: BudgetData
  dateRange: { start: string; end: string }
}

const FinancialImpactBudget = ({ data, dateRange }: Props) => {
  const { t } = useTranslation()
  const { theme } = useTheme()
<<<<<<< HEAD
  const { language } = useLanguage()
  const isRTL = language === 'fa'
=======
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'
>>>>>>> origin/main
  const [viewMode, setViewMode] = useState<'capex' | 'opex' | 'combined'>('combined')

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

  const getVarianceColor = (variance: number) => {
    if (variance > 0) return 'text-green-600 dark:text-green-400' // Under budget
    if (variance > -10) return 'text-yellow-600 dark:text-yellow-400' // Slightly over
    return 'text-red-600 dark:text-red-400' // Significantly over
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 dark:text-red-400'
      case 'medium': return 'text-yellow-600 dark:text-yellow-400'
      case 'low': return 'text-green-600 dark:text-green-400'
      default: return 'text-gray-600 dark:text-gray-400'
    }
  }

  const getPriorityBg = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 dark:bg-red-900/20'
      case 'medium': return 'bg-yellow-100 dark:bg-yellow-900/20'
      case 'low': return 'bg-green-100 dark:bg-green-900/20'
      default: return 'bg-gray-100 dark:bg-gray-900/20'
    }
  }

  // Budget Overview Doughnut Chart
  const budgetData = viewMode === 'capex' ? data.capex : 
                     viewMode === 'opex' ? data.opex :
                     {
                       budget: data.capex.budget + data.opex.budget,
                       spent: data.capex.spent + data.opex.spent,
                       remaining: data.capex.remaining + data.opex.remaining,
                       variance: ((data.capex.spent + data.opex.spent) / (data.capex.budget + data.opex.budget) - 1) * 100
                     }

  const budgetChartData = {
    labels: [
      t('infrastructure.storage.budget.spent'),
      t('infrastructure.storage.budget.remaining')
    ],
    datasets: [{
      data: [budgetData.spent, budgetData.remaining],
      backgroundColor: [
        budgetData.variance > 0 ? '#ef4444' : '#3b82f6',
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
            const percentage = ((value / budgetData.budget) * 100).toFixed(1)
=======
            const percentage = ((value / budgetData.budget) * 100)?.toFixed(1)
>>>>>>> origin/main
            return `${context.label}: ${formatCurrency(value)} (${percentage}%)`
          }
        }
      }
    }
  }

  // Expansion Scenarios Bar Chart
  const scenariosChartData = {
<<<<<<< HEAD
    labels: data.expansionScenarios.map(s => s.name),
    datasets: [
      {
        label: t('infrastructure.storage.budget.cost'),
        data: data.expansionScenarios.map(s => s.cost),
=======
    labels: data.expansionScenarios?.map(s => s.name),
    datasets: [
      {
        label: t('infrastructure.storage.budget.cost'),
        data: data.expansionScenarios?.map(s => s.cost),
>>>>>>> origin/main
        backgroundColor: '#ef4444'
      },
      {
        label: t('infrastructure.storage.budget.expectedReturn'),
<<<<<<< HEAD
        data: data.expansionScenarios.map(s => (s.cost * s.roi / 100)),
=======
        data: data.expansionScenarios?.map(s => (s.cost * s.roi / 100)),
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

  return (
    <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.budget.title')}
        </h2>
        <div className="flex gap-2">
<<<<<<< HEAD
          {(['combined', 'capex', 'opex'] as const).map((mode) => (
=======
          {(['combined', 'capex', 'opex'] as const)?.map((mode) => (
>>>>>>> origin/main
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`px-3 py-1 text-sm rounded-md transition-colors ${
                viewMode === mode
                  ? 'bg-blue-600 text-white'
                  : theme === 'dark'
                  ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {t(`infrastructure.storage.budget.${mode}`)}
            </button>
          ))}
        </div>
      </div>

      {/* Budget Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Budget Chart */}
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.storage.budget.overview')} - {t(`infrastructure.storage.budget.${viewMode}`)}
          </h3>
          <div className="h-64">
            <Doughnut data={budgetChartData} options={doughnutOptions} />
          </div>
          <div className="mt-4 text-center">
            <p className={`text-2xl font-bold ${getVarianceColor(budgetData.variance)}`}>
<<<<<<< HEAD
              {budgetData.variance > 0 ? '+' : ''}{budgetData.variance.toFixed(1)}%
=======
              {budgetData.variance > 0 ? '+' : ''}{budgetData.variance?.toFixed(1)}%
>>>>>>> origin/main
            </p>
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('infrastructure.storage.budget.variance')}
            </p>
          </div>
        </div>

        {/* Budget Details */}
        <div className="space-y-4">
          {/* CAPEX */}
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`font-medium mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {t('infrastructure.storage.budget.capex')}
            </h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {t('infrastructure.storage.budget.budget')}
                </span>
                <span className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {formatCurrency(data.capex.budget)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {t('infrastructure.storage.budget.spent')}
                </span>
                <span className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {formatCurrency(data.capex.spent)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {t('infrastructure.storage.budget.remaining')}
                </span>
                <span className={`font-medium ${getVarianceColor(data.capex.variance)}`}>
                  {formatCurrency(data.capex.remaining)}
                </span>
              </div>
            </div>
          </div>

          {/* OPEX */}
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`font-medium mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {t('infrastructure.storage.budget.opex')}
            </h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {t('infrastructure.storage.budget.budget')}
                </span>
                <span className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {formatCurrency(data.opex.budget)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {t('infrastructure.storage.budget.spent')}
                </span>
                <span className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {formatCurrency(data.opex.spent)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {t('infrastructure.storage.budget.remaining')}
                </span>
                <span className={`font-medium ${getVarianceColor(data.opex.variance)}`}>
                  {formatCurrency(data.opex.remaining)}
                </span>
              </div>
            </div>
          </div>

          {/* Disruption Impact */}
          <div className={`p-4 rounded-lg border border-red-200 dark:border-red-800 ${theme === 'dark' ? 'bg-red-900/20' : 'bg-red-50'}`}>
            <h4 className={`font-medium mb-2 text-red-600 dark:text-red-400`}>
              {t('infrastructure.storage.budget.disruptionImpact')}
            </h4>
            <div className="space-y-1">
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.storage.budget.potentialRevenueLoss')}: 
                <span className="font-medium text-red-600 dark:text-red-400 ml-2">
                  {formatCurrency(data.disruptionImpact.potentialRevenueLoss)}
                </span>
              </p>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.storage.budget.affectedCustomers')}: 
                <span className="font-medium ml-2">{data.disruptionImpact.affectedCustomers}</span>
              </p>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.storage.budget.estimatedDowntime')}: 
                <span className="font-medium ml-2">{data.disruptionImpact.estimatedDowntime}h</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Expansion Scenarios */}
      <div className={`p-4 rounded-lg mb-6 ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.budget.expansionScenarios')}
        </h3>
        <div className="h-64 mb-4">
          <Bar data={scenariosChartData} options={barOptions} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
<<<<<<< HEAD
          {data.expansionScenarios.map((scenario) => (
=======
          {data.expansionScenarios?.map((scenario) => (
>>>>>>> origin/main
            <div
              key={scenario.name}
              className={`p-4 rounded-lg border ${
                theme === 'dark' ? 'bg-gray-600 border-gray-500' : 'bg-white border-gray-200'
              }`}
            >
              <h4 className={`font-medium mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {scenario.name}
              </h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    {t('infrastructure.storage.budget.cost')}
                  </p>
                  <p className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {formatCurrency(scenario.cost)}
                  </p>
                </div>
                <div>
                  <p className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    {t('infrastructure.storage.budget.capacity')}
                  </p>
                  <p className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {formatBytes(scenario.additionalCapacity)}
                  </p>
                </div>
                <div>
                  <p className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    {t('infrastructure.storage.budget.roi')}
                  </p>
                  <p className={`font-medium text-green-600 dark:text-green-400`}>
                    {scenario.roi}%
                  </p>
                </div>
                <div>
                  <p className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    {t('infrastructure.storage.budget.payback')}
                  </p>
                  <p className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {scenario.paybackPeriod} {t('common.months')}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Investment Recommendations */}
      <div>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.budget.investmentRecommendations')}
        </h3>
        <div className="space-y-3">
<<<<<<< HEAD
          {data.investmentRecommendations.map((rec, index) => (
=======
          {data.investmentRecommendations?.map((rec, index) => (
>>>>>>> origin/main
            <div
              key={index}
              className={`p-4 rounded-lg border ${
                theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
              }`}
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                      {rec.category}
                    </h4>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getPriorityBg(rec.priority)} ${getPriorityColor(rec.priority)}`}>
                      {t(`infrastructure.storage.budget.priority.${rec.priority}`)}
                    </span>
                  </div>
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                    {rec.justification}
                  </p>
                </div>
                <p className={`text-lg font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'} ml-4`}>
                  {formatCurrency(rec.amount)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default FinancialImpactBudget
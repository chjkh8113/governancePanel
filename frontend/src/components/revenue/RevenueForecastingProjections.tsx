import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Brain, AlertTriangle, CheckCircle, Settings } from 'lucide-react'
import { RevenueForecast } from '../../services/mockTotalRevenueData'
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Area, AreaChart, Line } from 'recharts'

interface RevenueForecastingProjectionsProps {
  data: RevenueForecast
  isLoading: boolean
}

type ScenarioType = 'best' | 'expected' | 'worst'
type TimeHorizon = 'nextMonth' | 'quarterEnd' | 'yearEnd'

const RevenueForecastingProjections = ({ data, isLoading }: RevenueForecastingProjectionsProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'
  const [selectedScenario, setSelectedScenario] = useState<ScenarioType>('expected')
  const [timeHorizon, setTimeHorizon] = useState<TimeHorizon>('quarterEnd')
  const [showConfidenceInterval, setShowConfidenceInterval] = useState(true)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
      notation: Math.abs(amount) >= 1000000 ? 'compact' : 'standard'
    }).format(amount)
  }

  const formatPercentage = (value: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'percent',
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }).format(value / 100)
  }

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-6"></div>
          <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded"></div>
        </div>
      </div>
    )
  }

  const getHorizonData = () => {
    switch (timeHorizon) {
      case 'nextMonth':
        return data.nextMonth
      case 'quarterEnd':
        return data.quarterEnd
      case 'yearEnd':
        return data.yearEnd
      default:
        return data.quarterEnd
    }
  }

  const horizonData = getHorizonData()

  // Prepare chart data - simulated monthly projections
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
  const baseValue = horizonData ? horizonData.value / (timeHorizon === 'nextMonth' ? 1 : timeHorizon === 'quarterEnd' ? 3 : 12) : 0
  const forecastChartData = months.map((month, index) => ({
    month,
    revenue: baseValue * (1 + index * 0.02),
    upperBound: baseValue * (1 + index * 0.02) * (1 + (1 - (horizonData?.confidence || 0.8)) * 0.2),
    lowerBound: baseValue * (1 + index * 0.02) * (1 - (1 - (horizonData?.confidence || 0.8)) * 0.2),
    historical: index < 3 ? baseValue * 0.95 : null
  }))

  // Prepare factors data for visualization
  const factorsImpact = horizonData ? horizonData.factors.map((factor: string) => ({
    name: factor,
    impact: Math.random() * 20 - 10, // Simulated impact
    probability: 0.7 + Math.random() * 0.2 // Simulated probability
  })) : []

  const getScenarioColor = (type: ScenarioType) => {
    switch (type) {
      case 'best': return 'text-green-600 bg-green-100 dark:bg-green-900'
      case 'expected': return 'text-blue-600 bg-blue-100 dark:bg-blue-900'
      case 'worst': return 'text-red-600 bg-red-100 dark:bg-red-900'
    }
  }

  const getAccuracyColor = (accuracy: number) => {
    if (accuracy >= 90) return 'text-green-600'
    if (accuracy >= 80) return 'text-yellow-600'
    return 'text-red-600'
  }

  const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }> }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-3 rounded shadow-lg border border-gray-200 dark:border-gray-700">
          {payload.map((entry, index) => (
            <div key={index} className="text-sm">
              <span style={{ color: entry.color }}>{entry.name}: </span>
              <span className="font-medium">{formatCurrency(entry.value)}</span>
            </div>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
          <Brain className="text-blue-600 dark:text-blue-400" size={20} />
          {t('totalRevenue.forecast.title')}
        </h3>

        <div className="flex items-center gap-2">
          {/* Time Horizon Selector */}
          <select
            value={timeHorizon}
            onChange={(e) => setTimeHorizon(e.target.value as TimeHorizon)}
            className="px-3 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="nextMonth">{t('totalRevenue.forecast.nextMonth')}</option>
            <option value="quarterEnd">{t('totalRevenue.forecast.nextQuarter')}</option>
            <option value="yearEnd">{t('totalRevenue.forecast.nextYear')}</option>
          </select>

          {/* Confidence Interval Toggle */}
          <button
            onClick={() => setShowConfidenceInterval(!showConfidenceInterval)}
            className={`p-2 rounded-lg transition-colors ${
              showConfidenceInterval 
                ? 'bg-blue-100 dark:bg-blue-900 text-blue-600' 
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
            }`}
            title={t('totalRevenue.forecast.confidenceInterval')}
          >
            <Settings size={16} />
          </button>
        </div>
      </div>

      {/* Scenario Selector */}
      <div className="flex gap-2 mb-6">
        {(['best', 'expected', 'worst'] as ScenarioType[]).map((type) => (
          <button
            key={type}
            onClick={() => setSelectedScenario(type)}
            className={`flex-1 px-4 py-3 rounded-lg transition-all ${
              selectedScenario === type
                ? getScenarioColor(type)
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            <div className="text-sm font-medium">{t(`totalRevenue.forecast.scenarios.${type}`)}</div>
            <div className="text-lg font-bold mt-1">{formatCurrency(data.scenarios[type].value)}</div>
            <div className="text-xs opacity-75 mt-1">
              {t('totalRevenue.forecast.probability')}: {formatPercentage(data.scenarios[type].probability)}
            </div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Forecast Chart */}
        <div className="lg:col-span-2">
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
              {t('totalRevenue.forecast.projection')}
            </h4>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={forecastChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={isRTL ? '#374151' : '#E5E7EB'} />
                  <XAxis 
                    dataKey="month" 
                    tick={{ fontSize: 12 }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 12 }}
                    tickLine={false}
                    tickFormatter={(value) => `$${value / 1000000}M`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  
                  {/* Historical Data */}
                  <Line
                    type="monotone"
                    dataKey="historical"
                    stroke="#6B7280"
                    strokeWidth={2}
                    name={t('totalRevenue.forecast.historical')}
                    dot={false}
                  />
                  
                  {/* Forecast */}
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#3B82F6"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name={t('totalRevenue.forecast.projected')}
                    dot={false}
                  />
                  
                  {/* Confidence Interval */}
                  {showConfidenceInterval && (
                    <Area
                      type="monotone"
                      dataKey="upperBound"
                      stackId="1"
                      stroke="none"
                      fill="#3B82F6"
                      fillOpacity={0.1}
                      name={t('totalRevenue.forecast.upperBound')}
                    />
                  )}
                  {showConfidenceInterval && (
                    <Area
                      type="monotone"
                      dataKey="lowerBound"
                      stackId="2"
                      stroke="none"
                      fill="#3B82F6"
                      fillOpacity={0.1}
                      name={t('totalRevenue.forecast.lowerBound')}
                    />
                  )}
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Confidence Level */}
            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">
                {t('totalRevenue.forecast.confidenceLevel')}
              </span>
              <span className="font-medium text-gray-900 dark:text-white">
                {horizonData?.confidenceInterval || 0}%
              </span>
            </div>
          </div>
        </div>

        {/* Factors & Assumptions */}
        <div className="space-y-4">
          {/* Key Factors */}
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              {t('totalRevenue.forecast.keyFactors')}
            </h4>
            <div className="space-y-2">
              {factorsImpact.map((factor) => (
                <div key={factor.name} className="text-sm">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-gray-600 dark:text-gray-400">{factor.name}</span>
                    <span className={`font-medium ${
                      factor.impact > 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {factor.impact > 0 ? '+' : ''}{factor.impact}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1">
                    <div
                      className={`h-1 rounded-full ${
                        factor.impact > 0 ? 'bg-green-600' : 'bg-red-600'
                      }`}
                      style={{ width: `${factor.probability}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Assumptions */}
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              {t('totalRevenue.forecast.assumptions')}
            </h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              {(horizonData?.assumptions || []).map((assumption, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle size={14} className="text-green-500 mt-0.5 flex-shrink-0" />
                  <span>{assumption}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Model Accuracy */}
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              {t('totalRevenue.forecast.modelAccuracy')}
            </h4>
            <div className="text-center">
              <p className={`text-3xl font-bold ${getAccuracyColor(data.modelAccuracy.currentAccuracy)}`}>
                {data.modelAccuracy.currentAccuracy}%
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                {t('totalRevenue.forecast.historicalAccuracy')}
              </p>
            </div>
            <div className="mt-3 space-y-1 text-xs text-gray-600 dark:text-gray-400">
              <div className="flex justify-between">
                <span>{t('totalRevenue.forecast.mape')}:</span>
                <span className="font-medium">{horizonData ? Math.round((1 - horizonData.confidence) * 100) : 0}%</span>
              </div>
              <div className="flex justify-between">
                <span>{t('totalRevenue.forecast.rmse')}:</span>
                <span className="font-medium">{horizonData ? formatCurrency(horizonData.value * 0.05) : formatCurrency(0)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="mt-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="text-blue-600 dark:text-blue-400 mt-0.5" size={20} />
          <div>
            <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
              {t('totalRevenue.forecast.recommendations')}
            </h4>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <li>• {t('totalRevenue.forecast.recommendationFocus')}</li>
              <li>• {t('totalRevenue.forecast.recommendationOptimize')}</li>
              <li>• {t('totalRevenue.forecast.recommendationMonitor')}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RevenueForecastingProjections
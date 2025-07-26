import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { useLanguage } from '../../../hooks/useLanguage'
import { Server, FailurePrediction, generateFailurePredictions } from '../../../data/mockServerData'

interface Props {
  servers: Server[]
}

const HardwareFailureManagement = ({ servers }: Props) => {
  const { t } = useTranslation('common')
  const { theme } = useTheme()
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'
  
  const [predictions, setPredictions] = useState<FailurePrediction[]>([])
  const [filterSeverity, setFilterSeverity] = useState<string>('all')
  const [selectedPrediction, setSelectedPrediction] = useState<FailurePrediction | null>(null)

  useEffect(() => {
    const failurePredictions = generateFailurePredictions(servers)
    setPredictions(failurePredictions)
  }, [servers])

  const getSeverityColor = (severity: FailurePrediction['severity']) => {
    const colors = {
      low: { bg: 'bg-gray-100 dark:bg-gray-900/20', text: 'text-gray-600 dark:text-gray-400' },
      medium: { bg: 'bg-yellow-100 dark:bg-yellow-900/20', text: 'text-yellow-600 dark:text-yellow-400' },
      high: { bg: 'bg-orange-100 dark:bg-orange-900/20', text: 'text-orange-600 dark:text-orange-400' },
      critical: { bg: 'bg-red-100 dark:bg-red-900/20', text: 'text-red-600 dark:text-red-400' }
    }
    return colors[severity]
  }

  const getProbabilityColor = (probability: number) => {
    if (probability >= 75) return 'text-red-600 dark:text-red-400'
    if (probability >= 50) return 'text-orange-600 dark:text-orange-400'
    if (probability >= 25) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-gray-600 dark:text-gray-400'
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'increasing': return '↑'
      case 'decreasing': return '↓'
      case 'stable': return '→'
      default: return '→'
    }
  }

  const filteredPredictions = predictions.filter(p => 
    filterSeverity === 'all' || p.severity === filterSeverity
  )

  const getFailureMetrics = () => {
    const critical = predictions.filter(p => p.severity === 'critical').length
    const high = predictions.filter(p => p.severity === 'high').length
    const medium = predictions.filter(p => p.severity === 'medium').length
    const low = predictions.filter(p => p.severity === 'low').length
    const imminent = predictions.filter(p => p.estimatedTimeToFailure <= 7).length
    
    return { critical, high, medium, low, imminent, total: predictions.length }
  }

  const metrics = getFailureMetrics()

  return (
    <div className={`space-y-6 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Failure Metrics Overview */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.servers.failures.overview')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.failures.total')}
            </h4>
            <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {metrics.total}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.failures.critical')}
            </h4>
            <p className={`text-2xl font-bold text-red-600`}>
              {metrics.critical}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.failures.high')}
            </h4>
            <p className={`text-2xl font-bold text-orange-600`}>
              {metrics.high}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.failures.medium')}
            </h4>
            <p className={`text-2xl font-bold text-yellow-600`}>
              {metrics.medium}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.failures.low')}
            </h4>
            <p className={`text-2xl font-bold text-gray-600`}>
              {metrics.low}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.failures.imminent')}
            </h4>
            <p className={`text-2xl font-bold text-red-600`}>
              {metrics.imminent}
            </p>
          </div>
        </div>
      </div>

      {/* Failure Predictions */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.servers.failures.predictions')}
          </h3>
          <select
            value={filterSeverity}
            onChange={(e) => setFilterSeverity(e.target.value)}
            className={`px-4 py-2 rounded-lg border ${
              theme === 'dark' 
                ? 'bg-gray-700 border-gray-600 text-white' 
                : 'bg-white border-gray-300 text-gray-900'
            } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
          >
            <option value="all">{t('common.allSeverities')}</option>
            <option value="critical">{t('infrastructure.servers.failures.severity.critical')}</option>
            <option value="high">{t('infrastructure.servers.failures.severity.high')}</option>
            <option value="medium">{t('infrastructure.servers.failures.severity.medium')}</option>
            <option value="low">{t('infrastructure.servers.failures.severity.low')}</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.failures.server')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.failures.component')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.failures.probability')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.failures.timeToFailure')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.failures.severity')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.failures.recommendation')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.failures.actions')}
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredPredictions.map((prediction) => {
                const server = servers.find(s => s.id === prediction.serverId)
                const severityColors = getSeverityColor(prediction.severity)
                return (
                  <tr key={`${prediction.serverId}-${prediction.componentId}`} 
                      className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                    <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                      {server?.hostname || 'Unknown'}
                    </td>
                    <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                      <div>
                        <p className="font-medium">{prediction.component}</p>
                        <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                          {prediction.componentId}
                        </p>
                      </div>
                    </td>
                    <td className={`px-4 py-3 text-sm font-medium ${getProbabilityColor(prediction.failureProbability)}`}>
                      {prediction.failureProbability}%
                    </td>
                    <td className={`px-4 py-3 text-sm ${
                      prediction.estimatedTimeToFailure <= 7 ? 'text-red-600 font-semibold' : 
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-900'
                    }`}>
                      {prediction.estimatedTimeToFailure} {t('common.days')}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${severityColors.bg} ${severityColors.text}`}>
                        {t(`infrastructure.servers.failures.severity.${prediction.severity}`)}
                      </span>
                    </td>
                    <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                      {prediction.recommendedAction}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => setSelectedPrediction(prediction)}
                        className={`text-sm ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'} hover:underline mr-2`}
                      >
                        {t('common.details')}
                      </button>
                      {prediction.severity === 'critical' && (
                        <button className={`text-sm ${theme === 'dark' ? 'text-red-400' : 'text-red-600'} hover:underline`}>
                          {t('infrastructure.servers.failures.createTicket')}
                        </button>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Prediction Details Modal */}
      {selectedPrediction && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`p-6 rounded-lg shadow-xl max-w-2xl w-full ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {t('infrastructure.servers.failures.predictionDetails')}
              </h3>
              <button
                onClick={() => setSelectedPrediction(null)}
                className={`text-2xl ${theme === 'dark' ? 'text-gray-400 hover:text-gray-300' : 'text-gray-600 hover:text-gray-700'}`}
              >
                ×
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {t('infrastructure.servers.failures.symptoms')}
                </h4>
                <ul className={`list-disc list-inside space-y-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {selectedPrediction.symptoms.map((symptom, index) => (
                    <li key={index}>{symptom}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {t('infrastructure.servers.failures.dataPoints')}
                </h4>
                <div className="space-y-2">
                  {selectedPrediction.dataPoints.map((dataPoint, index) => (
                    <div key={index} className={`p-3 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
                      <div className="flex justify-between items-center">
                        <span className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                          {dataPoint.metric}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className={`font-medium ${
                            dataPoint.value > dataPoint.threshold ? 'text-red-600' : 'text-green-600'
                          }`}>
                            {dataPoint.value}
                          </span>
                          <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                            / {dataPoint.threshold}
                          </span>
                          <span className="text-lg">{getTrendIcon(dataPoint.trend)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default HardwareFailureManagement
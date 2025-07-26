import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { CapacityPlanningData } from '../../../services/trafficService'

interface Props {
  data: CapacityPlanningData
}

const NetworkCapacityPlanning = ({ data }: Props) => {
  const { t } = useTranslation()
  const { theme } = useTheme()

  return (
    <div className={`p-6 rounded-lg shadow-md ${
      theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
    }`}>
      <h2 className="text-2xl font-bold mb-4">
        {t('traffic.capacityPlanning.title')}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className="text-lg font-semibold mb-2">3 Month Prediction</h3>
          <p className="text-2xl font-bold">{data.demandPrediction.threeMonths.value} Mbps</p>
          <p className="text-sm">Confidence: {data.demandPrediction.threeMonths.confidence}%</p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className="text-lg font-semibold mb-2">6 Month Prediction</h3>
          <p className="text-2xl font-bold">{data.demandPrediction.sixMonths.value} Mbps</p>
          <p className="text-sm">Confidence: {data.demandPrediction.sixMonths.confidence}%</p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className="text-lg font-semibold mb-2">12 Month Prediction</h3>
          <p className="text-2xl font-bold">{data.demandPrediction.twelveMonths.value} Mbps</p>
          <p className="text-sm">Confidence: {data.demandPrediction.twelveMonths.confidence}%</p>
        </div>
      </div>
    </div>
  )
}

export default NetworkCapacityPlanning
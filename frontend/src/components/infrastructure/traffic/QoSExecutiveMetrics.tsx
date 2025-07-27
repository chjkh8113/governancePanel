// import { useTranslation } from 'react-i18next' // TODO: implement translations
import { useTheme } from '../../../hooks/useTheme'
import { QoSMetricsData } from '../../../services/trafficService'

interface Props {
  data: QoSMetricsData
}

const QoSExecutiveMetrics = ({ data }: Props) => {
  // // const { t } = useTranslation() // TODO: implement translations // TODO: implement translations
  const { theme } = useTheme()

  return (
    <div className={`p-6 rounded-lg shadow-md ${
      theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
    }`}>
      <h2 className="text-2xl font-bold mb-4">
        QoS Executive Metrics
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className="text-lg font-semibold mb-2">Packet Loss</h3>
          <p className="text-2xl font-bold">{data.performanceMetrics.packetLoss.current}%</p>
          <p className="text-sm">Target: {data.performanceMetrics.packetLoss.target}%</p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className="text-lg font-semibold mb-2">Latency</h3>
          <p className="text-2xl font-bold">{data.performanceMetrics.latency.current}ms</p>
          <p className="text-sm">Target: {data.performanceMetrics.latency.target}ms</p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className="text-lg font-semibold mb-2">Customer Satisfaction</h3>
          <p className="text-2xl font-bold">{data.customerSatisfaction.score}/100</p>
          <p className="text-sm">Revenue Impact: ${data.customerSatisfaction.impactOnRevenue?.toLocaleString()}</p>
        </div>
      </div>
    </div>
  )
}

export default QoSExecutiveMetrics
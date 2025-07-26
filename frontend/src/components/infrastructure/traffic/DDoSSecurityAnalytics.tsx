// import { useTranslation } from 'react-i18next' // TODO: implement translations
import { useTheme } from '../../../hooks/useTheme'
import { DDoSSecurityData } from '../../../services/trafficService'

interface Props {
  data: DDoSSecurityData
}

const DDoSSecurityAnalytics = ({ data }: Props) => {
  // // const { t } = useTranslation() // TODO: implement translations // TODO: implement translations
  const { theme } = useTheme()

  return (
    <div className={`p-6 rounded-lg shadow-md ${
      theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
    }`}>
      <h2 className="text-2xl font-bold mb-4">
        DDoS & Security Analytics
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className="text-lg font-semibold mb-2">Active Attacks</h3>
          <p className="text-2xl font-bold">{data.realtimeAttacks.length}</p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className="text-lg font-semibold mb-2">Clean Traffic Ratio</h3>
          <p className="text-2xl font-bold">{data.cleanTrafficRatio.ratio}%</p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className="text-lg font-semibold mb-2">Revenue Protected</h3>
          <p className="text-2xl font-bold">${data.revenueLossPrevention.prevented?.toLocaleString()}</p>
        </div>
      </div>
    </div>
  )
}

export default DDoSSecurityAnalytics
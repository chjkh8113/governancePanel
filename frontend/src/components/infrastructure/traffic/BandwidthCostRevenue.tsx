import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { BandwidthCostData } from '../../../services/trafficService'

interface Props {
  data: BandwidthCostData
}

const BandwidthCostRevenue = ({ data }: Props) => {
  const { t } = useTranslation()
  const { theme } = useTheme()

  return (
    <div className={`p-6 rounded-lg shadow-md ${
      theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
    }`}>
      <h2 className="text-2xl font-bold mb-4">
        {t('traffic.bandwidthCost.title')}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            Cost per Mbps
          </h3>
          <p className="text-2xl font-bold">${data.costMetrics.costPerMbps.current}</p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            Total Revenue
          </h3>
          <p className="text-2xl font-bold">${data.revenueMetrics.totalRevenue?.toLocaleString()}</p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            Profit Margin
          </h3>
          <p className="text-2xl font-bold">{data.revenueMetrics.profitMargin}%</p>
        </div>
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            Overage Revenue
          </h3>
          <p className="text-2xl font-bold">${data.overageRevenue.current?.toLocaleString()}</p>
        </div>
      </div>
    </div>
  )
}

export default BandwidthCostRevenue
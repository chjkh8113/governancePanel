import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { CustomerTrafficData } from '../../../services/trafficService'

interface Props {
  data: CustomerTrafficData
}

const CustomerTrafficProfiling = ({ data }: Props) => {
  const { t } = useTranslation()
  const { theme } = useTheme()

  return (
    <div className={`p-6 rounded-lg shadow-md ${
      theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
    }`}>
      <h2 className="text-2xl font-bold mb-4">
        {t('traffic.customerProfiling.title')}
      </h2>
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Top Bandwidth Consumers</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.topConsumers.slice(0, 6).map((customer) => (
            <div key={customer.id} className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <h4 className="font-semibold">{customer.name}</h4>
              <p className="text-sm">{customer.bandwidth} Mbps</p>
              <p className="text-sm">${customer.revenue?.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CustomerTrafficProfiling
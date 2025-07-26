// import { useTranslation } from 'react-i18next' // TODO: implement translations
import { useTheme } from '../../../hooks/useTheme'
import { RegionalTrafficData } from '../../../services/trafficService'

interface Props {
  data: RegionalTrafficData
}

const RegionalInternationalTraffic = ({ data: _data }: Props) => {
  const { theme } = useTheme()

  return (
    <div className={`p-6 rounded-lg shadow-md ${
      theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
    }`}>
      <h2 className="text-2xl font-bold mb-4">
        Regional & International Traffic
      </h2>
      <p>Component implementation in progress...</p>
    </div>
  )
}

export default RegionalInternationalTraffic
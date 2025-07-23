import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Filter, Server } from 'lucide-react'
import { fetchServicesData, ServicesData } from '../services/mockServicesData'

const ServicesDashboard = () => {
  const { t } = useTranslation()
  const [selectedPeriod, setSelectedPeriod] = useState('current')
  const [isLoading, setIsLoading] = useState(true)
  const [servicesData, setServicesData] = useState<ServicesData | null>(null)

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true)
      try {
        const data = await fetchServicesData(selectedPeriod)
        setServicesData(data)
      } catch (error) {
        console.error('Failed to load services data:', error)
      } finally {
        setIsLoading(false)
      }
    }
    
    loadData()
  }, [selectedPeriod])

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Server className="text-blue-600" size={28} />
            {t('services.dashboard.title')}
          </h1>
          <p className="text-gray-600 mt-1">
            {t('services.dashboard.subtitle')}
          </p>
        </div>
        
        {/* Period Selector */}
        <div className="flex items-center gap-4">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="current">{t('services.periods.current')}</option>
            <option value="monthly">{t('services.periods.monthly')}</option>
            <option value="quarterly">{t('services.periods.quarterly')}</option>
            <option value="yearly">{t('services.periods.yearly')}</option>
          </select>
          
          <button className="p-2 text-gray-600 hover:text-gray-900">
            <Filter size={20} />
          </button>
        </div>
      </div>

      {/* Main Content - Placeholder for now */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {isLoading ? (
          <div className="lg:col-span-12 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
              <div className="h-32 bg-gray-200 rounded"></div>
            </div>
          </div>
        ) : (
          <div className="lg:col-span-12 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <p className="text-gray-500">Services dashboard components will be added here</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ServicesDashboard
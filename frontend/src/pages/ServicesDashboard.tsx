import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Filter, Server } from 'lucide-react'
import { fetchServicesData, ServicesData } from '../services/mockServicesData'
import ActiveServicesSummary from '../components/ActiveServicesSummary'
import ServiceTypeDistribution from '../components/ServiceTypeDistribution'
import ServiceLifecycleAnalytics from '../components/ServiceLifecycleAnalytics'
import ServicePerformanceTrends from '../components/ServicePerformanceTrends'
import ResourceRevenueImpact from '../components/ResourceRevenueImpact'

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

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Active Services Summary - 4 columns */}
        <div className="lg:col-span-4">
          <ActiveServicesSummary 
            data={servicesData?.activeServices || {
              total: 0,
              monthlyChange: 0,
              monthlyChangePercentage: 0,
              status: { running: 0, provisioning: 0, suspended: 0, total: 0 },
              capacityUtilization: 0
            }}
            isLoading={isLoading}
          />
        </div>

        {/* Service Type Distribution - 4 columns */}
        <div className="lg:col-span-4">
          <ServiceTypeDistribution
            serviceTypes={servicesData?.serviceTypes || []}
            isLoading={isLoading}
          />
        </div>

        {/* Service Lifecycle Analytics - 4 columns */}
        <div className="lg:col-span-4">
          <ServiceLifecycleAnalytics
            lifecycle={servicesData?.lifecycle || {
              newProvisions: 0,
              upgrades: 0,
              downgrades: 0,
              cancellations: 0,
              netChange: 0
            }}
            ageDistribution={servicesData?.ageDistribution || {
              new: 0,
              shortTerm: 0,
              mediumTerm: 0,
              longTerm: 0
            }}
            isLoading={isLoading}
          />
        </div>

        {/* Service Performance Trends - Full width */}
        <div className="lg:col-span-12">
          <ServicePerformanceTrends
            trends={servicesData?.trends || []}
            isLoading={isLoading}
          />
        </div>

        {/* Resource & Revenue Impact - Full width */}
        <div className="lg:col-span-12">
          <ResourceRevenueImpact
            resources={servicesData?.resources || {
              cpu: { total: 0, used: 0, utilization: 0 },
              memory: { total: 0, used: 0, utilization: 0 },
              storage: { total: 0, used: 0, utilization: 0 },
              bandwidth: { total: 0, used: 0, utilization: 0 }
            }}
            financial={servicesData?.financial || {
              monthlyRevenue: 0,
              averageRevenuePerService: 0,
              revenueByType: {
                vps: 0,
                storage: 0,
                networking: 0,
                backup: 0,
                managed: 0
              },
              monthlyGrowth: 0,
              churnImpact: 0
            }}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  )
}

export default ServicesDashboard
import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Filter } from 'lucide-react'
import { dataAttrs } from '../utils/dataAttributes'
import RevenuePerformanceCard from '../components/RevenuePerformanceCard'
import DailyRevenueChart from '../components/DailyRevenueChart'
import RevenueBreakdown from '../components/RevenueBreakdown'
import RevenueHealthIndicators from '../components/RevenueHealthIndicators'
import ComparativePerformance from '../components/ComparativePerformance'
import { fetchRevenueData, RevenueMetrics, DailyRevenue, HealthIndicators, ComparativeMetrics } from '../services/mockRevenueData'

interface RevenueData {
  dailyData: DailyRevenue[]
  metrics: RevenueMetrics
  healthIndicators: HealthIndicators
  comparativeMetrics: ComparativeMetrics
  lastUpdated: string
}

const RevenueDashboard = () => {
  const { t } = useTranslation()
  const [selectedPeriod, setSelectedPeriod] = useState('mtd') // month-to-date
  const [isLoading, setIsLoading] = useState(true)
  const [revenueData, setRevenueData] = useState<RevenueData | null>(null)

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true)
      try {
        const data = await fetchRevenueData(selectedPeriod)
        setRevenueData(data)
      } catch (error) {
        console.error('Failed to load revenue data:', error)
      } finally {
        setIsLoading(false)
      }
    }
    
    loadData()
  }, [selectedPeriod])

  return (
    <div className="p-6 space-y-6" {...dataAttrs({ page: 'revenue-dashboard' })}>
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">
            {t('revenue.dashboard.title')}
          </h1>
          <p className="text-text-secondary mt-1">
            {t('revenue.dashboard.subtitle')}
          </p>
        </div>
        
        {/* Period Selector */}
        <div className="flex items-center gap-4">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-4 py-2 border border-border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-interactive-focus bg-bg-primary text-text-primary"
          >
            <option value="today">{t('revenue.periods.today')}</option>
            <option value="wtd">{t('revenue.periods.weekToDate')}</option>
            <option value="mtd">{t('revenue.periods.monthToDate')}</option>
            <option value="qtd">{t('revenue.periods.quarterToDate')}</option>
            <option value="ytd">{t('revenue.periods.yearToDate')}</option>
          </select>
          
          <button className="p-2 text-text-secondary hover:text-text-primary">
            <Filter size={20} />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Revenue Performance Card - Full Width */}
        <div className="lg:col-span-12">
          <RevenuePerformanceCard 
            metrics={revenueData?.metrics || {} as RevenueMetrics} 
            isLoading={isLoading} 
          />
        </div>

        {/* Daily Revenue Chart - 8 columns */}
        <div className="lg:col-span-8">
          <DailyRevenueChart
            dailyData={revenueData?.dailyData || []}
            monthlyTarget={revenueData?.metrics.monthlyTarget || 0}
            isLoading={isLoading}
          />
        </div>

        {/* Revenue Breakdown - 4 columns */}
        <div className="lg:col-span-4">
          <RevenueBreakdown
            dailyData={revenueData?.dailyData || []}
            isLoading={isLoading}
          />
        </div>

        {/* Health Indicators - 6 columns */}
        <div className="lg:col-span-6">
          <RevenueHealthIndicators
            healthIndicators={revenueData?.healthIndicators || {} as HealthIndicators}
            isLoading={isLoading}
          />
        </div>

        {/* Comparative Performance - 6 columns */}
        <div className="lg:col-span-6">
          <ComparativePerformance
            comparativeMetrics={revenueData?.comparativeMetrics || {} as ComparativeMetrics}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  )
}

export default RevenueDashboard
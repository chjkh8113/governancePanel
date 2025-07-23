import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { DollarSign, TrendingUp, Calendar, Filter } from 'lucide-react'

const RevenueDashboard = () => {
  const { t, i18n } = useTranslation()
  const [selectedPeriod, setSelectedPeriod] = useState('mtd') // month-to-date
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [selectedPeriod])

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {t('revenue.dashboard.title')}
          </h1>
          <p className="text-gray-600 mt-1">
            {t('revenue.dashboard.subtitle')}
          </p>
        </div>
        
        {/* Period Selector */}
        <div className="flex items-center gap-4">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="today">{t('revenue.periods.today')}</option>
            <option value="wtd">{t('revenue.periods.weekToDate')}</option>
            <option value="mtd">{t('revenue.periods.monthToDate')}</option>
            <option value="qtd">{t('revenue.periods.quarterToDate')}</option>
            <option value="ytd">{t('revenue.periods.yearToDate')}</option>
          </select>
          
          <button className="p-2 text-gray-600 hover:text-gray-900">
            <Filter size={20} />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Revenue Performance Card - Full Width */}
        <div className="lg:col-span-12">
          {/* Revenue Performance Card will go here */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold mb-4">
              {t('revenue.performance.title')}
            </h2>
            {isLoading ? (
              <div className="animate-pulse">
                <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            ) : (
              <div>Revenue Performance Card Content</div>
            )}
          </div>
        </div>

        {/* Daily Revenue Chart - 8 columns */}
        <div className="lg:col-span-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold mb-4">
              {t('revenue.dailyChart.title')}
            </h2>
            {isLoading ? (
              <div className="animate-pulse">
                <div className="h-64 bg-gray-200 rounded"></div>
              </div>
            ) : (
              <div className="h-64">Daily Revenue Chart</div>
            )}
          </div>
        </div>

        {/* Revenue Breakdown - 4 columns */}
        <div className="lg:col-span-4">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold mb-4">
              {t('revenue.breakdown.title')}
            </h2>
            {isLoading ? (
              <div className="animate-pulse space-y-3">
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded"></div>
              </div>
            ) : (
              <div>Revenue Breakdown Content</div>
            )}
          </div>
        </div>

        {/* Health Indicators - 6 columns */}
        <div className="lg:col-span-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold mb-4">
              {t('revenue.health.title')}
            </h2>
            {isLoading ? (
              <div className="animate-pulse grid grid-cols-2 gap-4">
                <div className="h-20 bg-gray-200 rounded"></div>
                <div className="h-20 bg-gray-200 rounded"></div>
                <div className="h-20 bg-gray-200 rounded"></div>
                <div className="h-20 bg-gray-200 rounded"></div>
              </div>
            ) : (
              <div>Health Indicators Content</div>
            )}
          </div>
        </div>

        {/* Comparative Performance - 6 columns */}
        <div className="lg:col-span-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold mb-4">
              {t('revenue.comparative.title')}
            </h2>
            {isLoading ? (
              <div className="animate-pulse space-y-3">
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded"></div>
              </div>
            ) : (
              <div>Comparative Performance Content</div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default RevenueDashboard
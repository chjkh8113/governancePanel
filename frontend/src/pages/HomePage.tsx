import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { apiService } from '../services/api'
import TaskLocationsMap from '../components/TaskLocationsMap'
import NeedsActionList from '../components/NeedsActionList'
import TasksOverview from '../components/TasksOverview'
import EmployeeEntryChart from '../components/EmployeeEntryChart'
import ExtendedContentArea from '../components/ExtendedContentArea'
import EmployeesList from '../components/EmployeesList'
import { useLanguage } from '../hooks/useLanguage'

function HomePage() {
  const [message, setMessage] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const { t } = useTranslation()
  const { isRTL } = useLanguage()

  useEffect(() => {
    const fetchMessage = async () => {
      try {
        const data = await apiService.getHealth()
        setMessage(data.message)
      } catch (error) {
        setMessage(t('common.status.failed'))
      } finally {
        setLoading(false)
      }
    }

    fetchMessage()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])


  return (
    <div className={`space-y-4 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Header Section */}
      <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-4 lg:p-6">
        <div className={`flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 ${
          isRTL ? 'text-right' : 'text-left'
        }`}>
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-text-primary mb-2">
              {t('common.dashboard.title')}
            </h1>
            <p className="text-text-secondary">
              {t('common.dashboard.subtitle')}
            </p>
          </div>
          <div className="mt-4 lg:mt-0">
            <div className="flex items-center gap-2">
              {loading ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
              ) : (
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              )}
              <span className="text-sm text-text-secondary">
                {t('common.dashboard.online-status')}: {loading ? t('common.status.checking') : message === 'API is healthy' ? t('common.status.online') : t('common.status.offline')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Wireframe Layout Structure */}
      <div className="grid grid-cols-1 gap-4">
        
        {/* Top Section - 3 Equal Cards */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <TaskLocationsMap />
          <NeedsActionList />
          <TasksOverview />
        </div>

        {/* Main Content Grid - 2fr 1fr Layout */}
        <div className={`grid grid-cols-1 xl:grid-cols-3 gap-4 ${isRTL ? 'xl:flex-row-reverse' : ''}`}>
          
          {/* Left Column (2fr) - Employee Entry Chart - moves to right in RTL */}
          <div className={`xl:col-span-2 ${isRTL ? 'xl:order-2' : 'xl:order-1'}`}>
            <EmployeeEntryChart />
          </div>
          
          {/* Right Column (1fr) - Extended Content & Employees List - moves to left in RTL */}
          <div className={`xl:col-span-1 space-y-4 ${isRTL ? 'xl:order-1' : 'xl:order-2'}`}>
            <ExtendedContentArea />
            <EmployeesList />
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage
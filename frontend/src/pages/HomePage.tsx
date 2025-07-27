import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { apiService } from '../services/api'
import { dataAttrs } from '../utils/dataAttributes'
import TaskLocationsMap from '../components/TaskLocationsMap'
import NeedsActionList from '../components/NeedsActionList'
import TasksOverview from '../components/TasksOverview'
import EmployeeEntryChart from '../components/EmployeeEntryChart'
import ExtendedContentArea from '../components/ExtendedContentArea'
import EmployeesList from '../components/EmployeesList'
import { useLanguage } from '../hooks/useLanguage'
import { useError } from '../hooks/useError'
import { SectionErrorBoundary } from '../components/ErrorBoundary'
import { NetworkStatus } from '../components/ErrorStates'

function HomePage() {
  const [message, setMessage] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [healthError, setHealthError] = useState<string | null>(null)
  const [lastHealthCheck, setLastHealthCheck] = useState<number>(Date.now())
  const { t } = useTranslation()
  const { isRTL } = useLanguage()
  const { state: errorState } = useError()

  const checkHealth = async () => {
    try {
      setLoading(true)
      setHealthError(null)
      const data = await apiService.getHealth()
      setMessage(data?.message || 'API is healthy')
      setLastHealthCheck(Date.now())
    } catch (error: unknown) {
      const apiError = error as { message?: string }
      const errorMessage = apiError?.message || t('common.status.failed')
      setMessage('')
      setHealthError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    checkHealth()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Determine connection status
  const isHealthy = !healthError && message === 'API is healthy'


  return (
    <div className={`space-y-4 ${isRTL ? 'rtl' : 'ltr'}`} {...dataAttrs({ page: 'home' })}>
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
          <div className="mt-4 lg:mt-0 flex items-center gap-4">
            <div className="flex items-center gap-2">
              {loading ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
              ) : (
                <div className={`w-2 h-2 rounded-full ${
                  isHealthy ? 'bg-green-500' : 'bg-red-500'
                }`}></div>
              )}
              <span className="text-sm text-text-secondary">
                {t('common.dashboard.online-status')}: {
                  loading ? t('common.status.checking') : 
                  isHealthy ? t('common.status.online') : 
                  t('common.status.offline')
                }
              </span>
              {healthError && !loading && (
                <button
                  onClick={checkHealth}
                  className="text-xs text-blue-600 hover:text-blue-700 underline"
                  title={t('common.dashboard.retry-connection')}
                >
                  {t('common.dashboard.retry')}
                </button>
              )}
            </div>
            
            <NetworkStatus 
              isOnline={errorState.isOnline && isHealthy}
              lastCheck={lastHealthCheck}
              onRefresh={checkHealth}
            />
          </div>
        </div>
      </div>

      {/* Wireframe Layout Structure */}
      <div className="grid grid-cols-1 gap-4">
        
        {/* Top Section - 3 Equal Cards with individual error boundaries */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <SectionErrorBoundary showRetry={true} showNavigation={false}>
            <TaskLocationsMap />
          </SectionErrorBoundary>
          
          <SectionErrorBoundary showRetry={true} showNavigation={false}>
            <NeedsActionList />
          </SectionErrorBoundary>
          
          <SectionErrorBoundary showRetry={true} showNavigation={false}>
            <TasksOverview />
          </SectionErrorBoundary>
        </div>

        {/* Main Content Grid - 2fr 1fr Layout */}
        <div className={`grid grid-cols-1 xl:grid-cols-3 gap-4 ${isRTL ? 'xl:flex-row-reverse' : ''}`}>
          
          {/* Left Column (2fr) - Employee Entry Chart - moves to right in RTL */}
          <div className={`xl:col-span-2 ${isRTL ? 'xl:order-2' : 'xl:order-1'}`}>
            <SectionErrorBoundary showRetry={true} showNavigation={false}>
              <EmployeeEntryChart />
            </SectionErrorBoundary>
          </div>
          
          {/* Right Column (1fr) - Extended Content & Employees List - moves to left in RTL */}
          <div className={`xl:col-span-1 space-y-4 ${isRTL ? 'xl:order-1' : 'xl:order-2'}`}>
            <SectionErrorBoundary showRetry={true} showNavigation={false}>
              <ExtendedContentArea />
            </SectionErrorBoundary>
            
            <SectionErrorBoundary showRetry={true} showNavigation={false}>
              <EmployeesList />
            </SectionErrorBoundary>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage
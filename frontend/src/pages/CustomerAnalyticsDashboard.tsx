import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '../hooks/useLanguage'

// Import customer analytics components
import ActiveCustomerCounter from '../components/customers/ActiveCustomerCounter'
import CustomerStatusCards from '../components/customers/CustomerStatusCards'
import GrowthVelocityMeter from '../components/customers/GrowthVelocityMeter'
import CustomerFlowDiagram from '../components/customers/CustomerFlowDiagram'
import CohortAnalysisGrid from '../components/customers/CohortAnalysisGrid'
import GeographicDistribution from '../components/customers/GeographicDistribution'
import TrendPredictor from '../components/customers/TrendPredictor'
import SegmentPerformance from '../components/customers/SegmentPerformance'
import DailyActivityTimeline from '../components/customers/DailyActivityTimeline'
import HealthScoreDashboard from '../components/customers/HealthScoreDashboard'

// Import mock data
import customerMetrics from '../data/customers/mockCustomerMetrics.json'
import statusBreakdown from '../data/customers/mockStatusBreakdown.json'
import growthVelocity from '../data/customers/mockGrowthVelocity.json'
import customerFlow from '../data/customers/mockCustomerFlow.json'
import cohortAnalysis from '../data/customers/mockCohortAnalysis.json'
import geographicData from '../data/customers/mockGeographicData.json'
import predictions from '../data/customers/mockPredictions.json'
import segmentPerformance from '../data/customers/mockSegmentPerformance.json'
import dailyActivity from '../data/customers/mockDailyActivity.json'
import healthScores from '../data/customers/mockHealthScores.json'

interface DashboardState {
  selectedDateRange: string
  selectedSegment: string | null
  realTimeUpdates: boolean
  lastUpdated: Date
}

const CustomerAnalyticsDashboard: React.FC = () => {
  const { t } = useTranslation()
  const { isRTL } = useLanguage()

  const [dashboardState, setDashboardState] = useState<DashboardState>({
    selectedDateRange: 'this-month',
    selectedSegment: null,
    realTimeUpdates: true,
    lastUpdated: new Date()
  })

  const [isLoading, setIsLoading] = useState(false)

  // Real-time updates simulation every 10 seconds
  useEffect(() => {
    if (!dashboardState.realTimeUpdates) return

    const interval = setInterval(() => {
      setDashboardState(prev => ({
        ...prev,
        lastUpdated: new Date()
      }))
      
      // Simulate data refresh
      console.log('Customer analytics data refreshed at:', new Date())
    }, 10000)

    return () => clearInterval(interval)
  }, [dashboardState.realTimeUpdates])

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const handleDateRangeChange = (range: string) => {
    console.warn('Date range change not implemented', range);
  }

  const handleSegmentFilter = (segment: string | null) => {
    setDashboardState(prev => ({ ...prev, selectedSegment: segment }))
  }

  const toggleRealTimeUpdates = () => {
    setDashboardState(prev => ({ 
      ...prev, 
      realTimeUpdates: !prev.realTimeUpdates 
    }))
  }

  const handleRefresh = async () => {
    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setDashboardState(prev => ({ ...prev, lastUpdated: new Date() }))
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-50 compact-ui">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {t('common.customers.analytics-dashboard')}
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                {t('common.customers.comprehensive-insights')}
              </p>
            </div>
            
            <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              {/* Real-time indicator */}
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${dashboardState.realTimeUpdates ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
                <span className="text-sm text-gray-600">
                  {dashboardState.realTimeUpdates ? t('common.customers.live') : t('common.customers.paused')}
                </span>
              </div>
              
              {/* Last updated */}
              <div className="text-xs text-gray-500">
                {t('common.customers.last-updated')}: {dashboardState.lastUpdated.toLocaleTimeString(isRTL ? 'fa-IR' : 'en-US')}
              </div>
              
              {/* Controls */}
              <button
                onClick={toggleRealTimeUpdates}
                className={`px-3 py-1 text-xs rounded-md border ${
                  dashboardState.realTimeUpdates 
                    ? 'bg-green-50 text-green-700 border-green-200' 
                    : 'bg-gray-50 text-gray-700 border-gray-200'
                }`}
              >
                {dashboardState.realTimeUpdates ? t('common.customers.pause-updates') : t('common.customers.start-updates')}
              </button>
              
              <button
                onClick={handleRefresh}
                disabled={isLoading}
                className="px-3 py-1 text-xs bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
              >
                {isLoading ? t('common.customers.refreshing') : t('common.customers.refresh')}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          
          {/* Row 1: Active Customer Counter & Status Cards */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-1">
              <ActiveCustomerCounter 
                data={customerMetrics as unknown as never}
                isRealTime={dashboardState.realTimeUpdates}
              />
            </div>
            <div className="xl:col-span-2">
              <CustomerStatusCards
                data={statusBreakdown as unknown as never}
                onSegmentClick={handleSegmentFilter}
                selectedSegment={dashboardState.selectedSegment}
              />
            </div>
          </div>

          {/* Row 2: Growth Velocity & Customer Flow */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <GrowthVelocityMeter data={growthVelocity.growthVelocity} />
            <CustomerFlowDiagram 
              data={customerFlow.customerFlow}
              selectedPeriod={dashboardState.selectedDateRange}
            />
          </div>

          {/* Row 3: Cohort Analysis & Geographic Distribution */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <CohortAnalysisGrid data={cohortAnalysis.cohortAnalysis} />
            <GeographicDistribution data={geographicData.geographic} />
          </div>

          {/* Row 4: Trend Predictor & Segment Performance */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <TrendPredictor data={predictions.predictions} />
            <SegmentPerformance 
              data={segmentPerformance}
              selectedSegment={dashboardState.selectedSegment}
            />
          </div>

          {/* Row 5: Daily Activity Timeline & Health Score Dashboard */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <DailyActivityTimeline 
              data={dailyActivity as unknown as never}
              dateRange={dashboardState.selectedDateRange}
            />
            <HealthScoreDashboard data={healthScores as unknown as never} />
          </div>
          
        </div>
      </div>
    </div>
  )
}

export default CustomerAnalyticsDashboard
import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Download, Share2, RefreshCw, Settings } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import { formatLocalizedDateTime } from '../utils/dateLocalization'

// Import dashboard components (will be created)
import HealthScoreWidget from '../components/dashboard/HealthScoreWidget'
import ComparisonWidget from '../components/dashboard/ComparisonWidget'
import KPIGrid from '../components/dashboard/KPIGrid'
import TimeSeriesChart from '../components/dashboard/TimeSeriesChart'
import GrowthAnalysisChart from '../components/dashboard/GrowthAnalysisChart'
import AlertTimeline from '../components/dashboard/AlertTimeline'
import ExecutiveSummary from '../components/dashboard/ExecutiveSummary'
import TrendHeatmap from '../components/dashboard/TrendHeatmap'
import QuickFilters from '../components/dashboard/QuickFilters'

// Import mock data
import healthData from '../data/mockHealthScores.json'
import kpiData from '../data/mockKPIs.json'
import timeSeriesData from '../data/mockTimeSeriesData.json'
import alertsData from '../data/mockAlerts.json'
import comparisonData from '../data/mockComparisons.json'
import heatmapData from '../data/mockHeatmapData.json'
import summaryData from '../data/mockExecutiveSummary.json'

interface DashboardState {
  selectedTimeRange: string
  selectedComparison: string
  selectedMetrics: string[]
  autoRefresh: boolean
  lastUpdated: Date
}

// Using unknown for temporary type safety bypass

const CurrentStatusHistoricalReports: React.FC = () => {
  const { t } = useTranslation()
  const { isRTL } = useLanguage()

  const [dashboardState, setDashboardState] = useState<DashboardState>({
    selectedTimeRange: 'last30days',
    selectedComparison: 'thisMonthVsLastMonth',
    selectedMetrics: ['revenue', 'activeCustomers'],
    autoRefresh: true,
    lastUpdated: new Date()
  })

  const [isLoading, setIsLoading] = useState(false)
  const [showExportModal, setShowExportModal] = useState(false)

  // Simulate real-time updates every 30 seconds
  useEffect(() => {
    if (!dashboardState.autoRefresh) return

    const interval = setInterval(() => {
      setDashboardState(prev => ({
        ...prev,
        lastUpdated: new Date()
      }))
      
      // Here we would normally fetch fresh data
      console.log('Dashboard data refreshed at:', new Date())
    }, 30000)

    return () => clearInterval(interval)
  }, [dashboardState.autoRefresh])

  const handleTimeRangeChange = (range: string) => {
    setDashboardState(prev => ({ ...prev, selectedTimeRange: range }))
  }

  const handleComparisonChange = (comparison: string) => {
    setDashboardState(prev => ({ ...prev, selectedComparison: comparison }))
  }

  const handleMetricToggle = (metric: string) => {
    setDashboardState(prev => ({
      ...prev,
      selectedMetrics: prev.selectedMetrics.includes(metric)
        ? prev.selectedMetrics.filter(m => m !== metric)
        : [...prev.selectedMetrics, metric]
    }))
  }

  const handleRefresh = async () => {
    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setDashboardState(prev => ({ ...prev, lastUpdated: new Date() }))
    setIsLoading(false)
  }

  const handleExport = (format: 'excel' | 'pdf' | 'png') => {
    // Export functionality would be implemented here
    console.log(`Exporting dashboard as ${format}`)
    setShowExportModal(false)
  }

  return (
    <div className="min-h-screen bg-bg-secondary compact-ui">
      {/* Header */}
      <div className="bg-bg-primary shadow-sm border-b border-border-primary px-4 py-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-text-primary">
              {t('common.navigation.main-menu-submenu.current-status')}
            </h1>
            <p className="text-sm text-text-secondary mt-1">
              {t('common.dashboard-page.comprehensive-intelligence')}
            </p>
            <p className="text-xs text-text-tertiary mt-1">
              {t('common.dashboard-page.last-updated')}: {formatLocalizedDateTime(dashboardState.lastUpdated, isRTL ? 'fa' : 'en')}
            </p>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={handleRefresh}
              disabled={isLoading}
              className="compact-btn-sm bg-interactive-primary text-white rounded-md hover:bg-interactive-hover disabled:opacity-50 flex items-center gap-2"
            >
              <RefreshCw className={`icon-xs ${isLoading ? 'animate-spin' : ''}`} />
              {t('common.buttons.refresh')}
            </button>
            
            <button
              onClick={() => setShowExportModal(true)}
              className="compact-btn-sm border border-border-secondary text-text-secondary rounded-md hover:bg-bg-secondary flex items-center gap-2"
            >
              <Download className="icon-xs" />
              {t('common.buttons.export')}
            </button>
            
            <button className="compact-btn-sm border border-border-secondary text-text-secondary rounded-md hover:bg-bg-secondary flex items-center gap-2">
              <Share2 className="icon-xs" />
              {t('common.buttons.share')}
            </button>
            
            <button
              onClick={() => setDashboardState(prev => ({ ...prev, autoRefresh: !prev.autoRefresh }))}
              className={`compact-btn-sm rounded-md flex items-center gap-2 ${
                dashboardState.autoRefresh 
                  ? 'bg-status-success/10 text-status-success border border-status-success/30' 
                  : 'border border-border-secondary text-text-secondary hover:bg-bg-secondary'
              }`}
            >
              <Settings className="icon-xs" />
              {dashboardState.autoRefresh ? t('common.buttons.auto-on') : t('common.buttons.auto-off')}
            </button>
          </div>
        </div>
      </div>

      {/* Quick Filters */}
      <div className="px-4 py-3 bg-bg-primary border-b border-border-primary">
        <QuickFilters
          selectedTimeRange={dashboardState.selectedTimeRange}
          onTimeRangeChange={handleTimeRangeChange}
        />
      </div>

      {/* Dashboard Content */}
      <div className="p-4 space-y-6">
        {/* Row 1: Health Score & Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <HealthScoreWidget 
              data={healthData.healthScores}
              subScores={healthData.subScores as unknown as never}
            />
          </div>
          <div>
            <ComparisonWidget
              data={comparisonData.comparisons[dashboardState.selectedComparison as keyof typeof comparisonData.comparisons] as unknown as never}
              onComparisonChange={handleComparisonChange}
            />
          </div>
        </div>

        {/* Row 2: KPI Grid */}
        <KPIGrid 
          metrics={kpiData.kpiMetrics as unknown as never}
          categories={kpiData.categories}
        />

        {/* Row 3: Time Series Chart */}
        <TimeSeriesChart
          data={timeSeriesData.timeSeriesData}
          metrics={timeSeriesData.metrics}
          selectedMetrics={dashboardState.selectedMetrics}
          onMetricToggle={handleMetricToggle}
        />

        {/* Row 4: Growth Analysis & Alert Timeline */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <GrowthAnalysisChart
              data={comparisonData.growthAnalysis as unknown as never}
            />
          </div>
          <div>
            <AlertTimeline
              alerts={alertsData.alerts as unknown as never}
              severityLevels={alertsData.severityLevels}
            />
          </div>
        </div>

        {/* Row 5: Executive Summary */}
        <ExecutiveSummary
          data={summaryData.executiveSummary as unknown as never}
        />

        {/* Row 6: Trend Heatmap */}
        <TrendHeatmap
          data={heatmapData.heatmapData}
          metricOptions={heatmapData.metricOptions}
        />
      </div>

      {/* Export Modal */}
      {showExportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-bg-primary rounded-lg shadow-xl max-w-md w-full">
            <div className="p-6">
              <h3 className="text-lg font-medium text-text-primary mb-4">
                {t('common.dashboard-page.export.modal-title')}
              </h3>
              <div className="space-y-3">
                <button
                  onClick={() => handleExport('excel')}
                  className="w-full text-left px-4 py-2 border border-border-primary rounded-md hover:bg-bg-secondary"
                >
                  <div className="font-medium">{t('common.dashboard-page.export.excel-title')}</div>
                  <div className="text-sm text-text-tertiary">{t('common.dashboard-page.export.excel-description')}</div>
                </button>
                <button
                  onClick={() => handleExport('pdf')}
                  className="w-full text-left px-4 py-2 border border-border-primary rounded-md hover:bg-bg-secondary"
                >
                  <div className="font-medium">{t('common.dashboard-page.export.pdf-title')}</div>
                  <div className="text-sm text-text-tertiary">{t('common.dashboard-page.export.pdf-description')}</div>
                </button>
                <button
                  onClick={() => handleExport('png')}
                  className="w-full text-left px-4 py-2 border border-border-primary rounded-md hover:bg-bg-secondary"
                >
                  <div className="font-medium">{t('common.dashboard-page.export.png-title')}</div>
                  <div className="text-sm text-text-tertiary">{t('common.dashboard-page.export.png-description')}</div>
                </button>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() => setShowExportModal(false)}
                  className="compact-btn text-text-secondary border border-border-secondary rounded-md hover:bg-bg-secondary"
                >
                  {t('common.buttons.cancel')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CurrentStatusHistoricalReports
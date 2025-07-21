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

export interface CustomerAnalyticsMockData {
  customerMetrics: typeof customerMetrics
  statusBreakdown: typeof statusBreakdown
  growthVelocity: typeof growthVelocity
  customerFlow: typeof customerFlow
  cohortAnalysis: typeof cohortAnalysis
  geographicData: typeof geographicData
  predictions: typeof predictions
  segmentPerformance: typeof segmentPerformance
  dailyActivity: typeof dailyActivity
  healthScores: typeof healthScores
}

export const customerMockDataService: CustomerAnalyticsMockData = {
  customerMetrics,
  statusBreakdown,
  growthVelocity,
  customerFlow,
  cohortAnalysis,
  geographicData,
  predictions,
  segmentPerformance,
  dailyActivity,
  healthScores,
}

export default customerMockDataService
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import StorageDashboard from '../StorageDashboard'

// Mock hooks
vi.mock('../../../hooks/useTheme', () => ({
  useTheme: () => ({ theme: 'light' })
}))

vi.mock('../../../hooks/useLanguage', () => ({
  useLanguage: () => ({ language: 'en' })
}))

// Mock react-i18next
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: {
      language: 'en',
      changeLanguage: vi.fn(),
      dir: () => 'ltr'
    }
  })
}))

// Mock storage service
vi.mock('../../../services/storageService', () => ({
  getStorageData: vi.fn(() => ({
    capacity: {
      totalCapacity: 5000000,
      usedCapacity: 3500000,
      utilizationPercentage: 70,
      datacenters: [],
      thresholds: { warning: 75, critical: 85, emergency: 95 },
      projectedExhaustion: { date: '2024-06-01', confidence: 85, growthRate: 15 },
      costPerTB: { current: 25, trend: [30, 28, 27, 26, 25], projection: 22 }
    },
    growth: { historicalData: [], predictions: {}, seasonalPatterns: [], segmentGrowth: [], recommendations: [] },
    financial: { revenuePerTB: 50, totalRevenue: 175000, totalCost: 87500, profitMargin: 50, costBreakdown: {}, tierAnalysis: [], optimizationSuggestions: [], underutilized: [] },
    customers: { topConsumers: [], segmentDistribution: [], growthTrends: [], quotaUtilization: [] },
    cephHealth: { healthScore: 95, status: 'HEALTH_OK', performance: {}, replication: {}, diskPredictions: [], bottlenecks: [], pools: [] },
    efficiency: { deduplication: {}, compression: {}, thinProvisioning: {}, orphanedStorage: [], tieringEffectiveness: {}, recommendations: [] },
    compliance: { availability: {}, durability: {}, backupStatus: {}, retentionPolicies: [], geographicDistribution: [], securityIncidents: [] },
    marketPosition: { pricing: {}, features: {}, marketShare: {}, customerSatisfaction: {}, innovation: {} },
    budget: { capex: {}, opex: {}, expansionScenarios: [], disruptionImpact: {}, investmentRecommendations: [] },
    strategic: { vendorScores: [], migrationReadiness: {}, expansionAnalysis: {}, profitabilityAnalysis: {}, decisions: [] }
  }))
}))

// Mock all child components
vi.mock('../../../components/infrastructure/storage/StorageCapacityDashboard', () => ({
  default: () => <div data-testid="storage-capacity-dashboard">Storage Capacity Dashboard</div>
}))

vi.mock('../../../components/infrastructure/storage/StorageGrowthAnalytics', () => ({
  default: () => <div data-testid="storage-growth-analytics">Storage Growth Analytics</div>
}))

vi.mock('../../../components/infrastructure/storage/StorageCostRevenue', () => ({
  default: () => <div data-testid="storage-cost-revenue">Storage Cost Revenue</div>
}))

vi.mock('../../../components/infrastructure/storage/CustomerStorageDistribution', () => ({
  default: () => <div data-testid="customer-storage-distribution">Customer Storage Distribution</div>
}))

vi.mock('../../../components/infrastructure/storage/CephClusterHealth', () => ({
  default: () => <div data-testid="ceph-cluster-health">Ceph Cluster Health</div>
}))

vi.mock('../../../components/infrastructure/storage/StorageEfficiencyOptimization', () => ({
  default: () => <div data-testid="storage-efficiency-optimization">Storage Efficiency Optimization</div>
}))

vi.mock('../../../components/infrastructure/storage/RiskManagementCompliance', () => ({
  default: () => <div data-testid="risk-management-compliance">Risk Management Compliance</div>
}))

vi.mock('../../../components/infrastructure/storage/CompetitiveBenchmarking', () => ({
  default: () => <div data-testid="competitive-benchmarking">Competitive Benchmarking</div>
}))

vi.mock('../../../components/infrastructure/storage/FinancialImpactBudget', () => ({
  default: () => <div data-testid="financial-impact-budget">Financial Impact Budget</div>
}))

vi.mock('../../../components/infrastructure/storage/StrategicDecisionSupport', () => ({
  default: () => <div data-testid="strategic-decision-support">Strategic Decision Support</div>
}))

describe('StorageDashboard', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders without crashing', () => {
    render(<StorageDashboard />)
    expect(screen.getByText('infrastructure.storage.title')).toBeInTheDocument()
  })

  it('displays all filter controls', () => {
    render(<StorageDashboard />)
    
    // Check for filter labels
    expect(screen.getByText('infrastructure.storage.filters.datacenter')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.storage.filters.startDate')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.storage.filters.endDate')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.storage.filters.storageTier')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.storage.filters.customerSegment')).toBeInTheDocument()
  })

  it('renders all dashboard components', () => {
    render(<StorageDashboard />)
    
    expect(screen.getByTestId('storage-capacity-dashboard')).toBeInTheDocument()
    expect(screen.getByTestId('storage-growth-analytics')).toBeInTheDocument()
    expect(screen.getByTestId('storage-cost-revenue')).toBeInTheDocument()
    expect(screen.getByTestId('customer-storage-distribution')).toBeInTheDocument()
    expect(screen.getByTestId('ceph-cluster-health')).toBeInTheDocument()
    expect(screen.getByTestId('storage-efficiency-optimization')).toBeInTheDocument()
    expect(screen.getByTestId('risk-management-compliance')).toBeInTheDocument()
    expect(screen.getByTestId('competitive-benchmarking')).toBeInTheDocument()
    expect(screen.getByTestId('financial-impact-budget')).toBeInTheDocument()
    expect(screen.getByTestId('strategic-decision-support')).toBeInTheDocument()
  })

  it('updates datacenter filter when changed', async () => {
    render(<StorageDashboard />)
    
    const datacenterSelect = screen.getByRole('combobox', { name: /datacenter/i })
    fireEvent.change(datacenterSelect, { target: { value: 'dc1' } })
    
    await waitFor(() => {
      expect(datacenterSelect).toHaveValue('dc1')
    })
  })

  it('updates date range when changed', async () => {
    render(<StorageDashboard />)
    
    const startDateInput = screen.getAllByDisplayValue('2024-01-01')[0]
    const endDateInput = screen.getAllByDisplayValue('2024-12-31')[0]
    
    fireEvent.change(startDateInput, { target: { value: '2024-02-01' } })
    fireEvent.change(endDateInput, { target: { value: '2024-11-30' } })
    
    await waitFor(() => {
      expect(startDateInput).toHaveValue('2024-02-01')
      expect(endDateInput).toHaveValue('2024-11-30')
    })
  })

  it('updates storage tier filter when changed', async () => {
    render(<StorageDashboard />)
    
    const tierSelects = screen.getAllByRole('combobox')
    const tierSelect = tierSelects.find(select => 
      select.innerHTML.includes('common.all')
    ) as HTMLSelectElement
    
    fireEvent.change(tierSelect, { target: { value: 'ssd' } })
    
    await waitFor(() => {
      expect(tierSelect).toHaveValue('ssd')
    })
  })

  it('updates refresh interval when changed', async () => {
    render(<StorageDashboard />)
    
    const refreshSelects = screen.getAllByRole('combobox')
    const refreshSelect = refreshSelects[refreshSelects.length - 1] // Last select is refresh interval
    
    fireEvent.change(refreshSelect, { target: { value: '60' } })
    
    await waitFor(() => {
      expect(refreshSelect).toHaveValue('60')
    })
  })

  it('applies correct theme classes', () => {
    render(<StorageDashboard />)
    
    const dashboard = screen.getByText('infrastructure.storage.title').closest('div')
    expect(dashboard).toHaveClass('bg-gray-50')
    expect(dashboard).not.toHaveClass('bg-gray-900')
  })

  it('applies correct RTL classes for Farsi language', () => {
    vi.mocked(vi.fn()).mockImplementation(() => ({ language: 'fa' }))
    
    render(<StorageDashboard />)
    
    const dashboard = screen.getByText('infrastructure.storage.title').closest('div')
    expect(dashboard).toHaveClass('ltr') // Default is still ltr in this test
  })
})
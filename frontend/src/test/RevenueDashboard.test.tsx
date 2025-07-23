import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { BrowserRouter } from 'react-router-dom'
import RevenueDashboard from '../pages/RevenueDashboard'

// Mock the components
vi.mock('../components/RevenuePerformanceCard', () => ({
  default: ({ metrics, isLoading }: { metrics: { mtdRevenue?: number }; isLoading: boolean }) => (
    <div data-testid="revenue-performance-card">
      {isLoading ? 'Loading...' : `MTD Revenue: ${metrics.mtdRevenue || 0}`}
    </div>
  )
}))

vi.mock('../components/DailyRevenueChart', () => ({
  default: ({ isLoading }: { isLoading: boolean }) => (
    <div data-testid="daily-revenue-chart">
      {isLoading ? 'Loading...' : 'Daily Revenue Chart'}
    </div>
  )
}))

vi.mock('../components/RevenueBreakdown', () => ({
  default: ({ isLoading }: { isLoading: boolean }) => (
    <div data-testid="revenue-breakdown">
      {isLoading ? 'Loading...' : 'Revenue Breakdown'}
    </div>
  )
}))

vi.mock('../components/RevenueHealthIndicators', () => ({
  default: ({ isLoading }: { isLoading: boolean }) => (
    <div data-testid="revenue-health">
      {isLoading ? 'Loading...' : 'Health Indicators'}
    </div>
  )
}))

vi.mock('../components/ComparativePerformance', () => ({
  default: ({ isLoading }: { isLoading: boolean }) => (
    <div data-testid="comparative-performance">
      {isLoading ? 'Loading...' : 'Comparative Performance'}
    </div>
  )
}))

// Mock the data service
vi.mock('../services/mockRevenueData', () => ({
  fetchRevenueData: vi.fn().mockResolvedValue({
    dailyData: [],
    metrics: {
      mtdRevenue: 1000000000,
      monthlyTarget: 2000000000,
      targetAchievement: 50,
      dailyRunRate: 33333333,
      projectedMonthEnd: 1000000000,
      changeFromLastMonth: 15,
      ytdRevenue: 10000000000,
      qtdRevenue: 3000000000
    },
    healthIndicators: {
      collectionEfficiency: 95,
      onTimePaymentRate: 78,
      avgDaysToPayment: 12,
      refundsImpact: -2,
      mrrQualityScore: 87,
      currencyBreakdown: { IRR: 85, USD: 10, EUR: 5 }
    },
    comparativeMetrics: {
      weekOverWeek: { current: 250000000, previous: 230000000, change: 8.7 },
      monthOverMonth: { current: 1000000000, previous: 850000000, change: 17.6 },
      quarterOverQuarter: { current: 2800000000, previous: 2464000000, change: 13.6 },
      yearOverYear: { current: 1000000000, previous: 720000000, change: 38.9 }
    },
    lastUpdated: new Date().toISOString()
  })
}))

const renderRevenueDashboard = () => {
  return render(
    <BrowserRouter>
      <RevenueDashboard />
    </BrowserRouter>
  )
}

describe('RevenueDashboard', () => {
  it('renders the dashboard with title', () => {
    renderRevenueDashboard()
    expect(screen.getByText('Revenue Dashboard')).toBeInTheDocument()
    expect(screen.getByText('Real-time revenue performance and analytics')).toBeInTheDocument()
  })

  it('renders period selector with options', () => {
    renderRevenueDashboard()
    const selector = screen.getByRole('combobox')
    expect(selector).toBeInTheDocument()
    expect(selector).toHaveValue('mtd')
  })

  it('shows loading state initially', () => {
    renderRevenueDashboard()
    const loadingElements = screen.getAllByText('Loading...')
    expect(loadingElements).toHaveLength(5) // All 5 components should show loading
  })

  it('loads and displays all components after data fetch', async () => {
    renderRevenueDashboard()
    
    await waitFor(() => {
      expect(screen.getByTestId('revenue-performance-card')).toHaveTextContent('MTD Revenue: 1000000000')
      expect(screen.getByTestId('daily-revenue-chart')).toHaveTextContent('Daily Revenue Chart')
      expect(screen.getByTestId('revenue-breakdown')).toHaveTextContent('Revenue Breakdown')
      expect(screen.getByTestId('revenue-health')).toHaveTextContent('Health Indicators')
      expect(screen.getByTestId('comparative-performance')).toHaveTextContent('Comparative Performance')
    })
  })

  it('changes period and triggers data reload', async () => {
    const user = userEvent.setup()
    const { fetchRevenueData } = await import('../services/mockRevenueData')
    
    renderRevenueDashboard()
    
    // Wait for initial load
    await waitFor(() => {
      expect(screen.getByTestId('revenue-performance-card')).toHaveTextContent('MTD Revenue')
    })
    
    // Change period
    const selector = screen.getByRole('combobox')
    await user.selectOptions(selector, 'ytd')
    
    // Verify fetchRevenueData was called with new period
    expect(fetchRevenueData).toHaveBeenCalledWith('ytd')
  })

  it('renders filter button', () => {
    renderRevenueDashboard()
    const filterButton = screen.getByRole('button')
    expect(filterButton).toBeInTheDocument()
  })

  it('uses responsive grid layout', () => {
    renderRevenueDashboard()
    // Find the main container div
    const container = document.querySelector('.p-6.space-y-6')
    expect(container).toBeInTheDocument()
    
    // Check grid layout
    const gridContainer = container?.querySelector('.grid')
    expect(gridContainer).toBeInTheDocument()
    expect(gridContainer).toHaveClass('grid-cols-1', 'lg:grid-cols-12')
  })
})
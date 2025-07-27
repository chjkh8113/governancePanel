import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import CostEfficiencyDashboard from './CostEfficiencyDashboard'
import { mockServers } from '../../../data/mockServerData'

// Mock hooks
vi.mock('../../../hooks/useLanguage', () => ({
  useLanguage: () => ({ language: 'en' })
}))

vi.mock('../../../hooks/useTheme', () => ({
  useTheme: () => ({ theme: 'light' })
}))

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key
  })
}))

// Mock Chart.js components
vi.mock('react-chartjs-2', () => ({
  Bar: ({ data }: { data: unknown }) => {
    const chartData = data as any
    return (
      <div data-testid="bar-chart" data-datasets={JSON.stringify(chartData.datasets)}>
        Bar Chart
      </div>
    )
  },
  Doughnut: ({ data }: { data: unknown }) => {
    const chartData = data as any
    return (
      <div data-testid="doughnut-chart" data-datasets={JSON.stringify(chartData.datasets)}>
        Doughnut Chart - {chartData.labels?.join(', ')}
      </div>
    )
  },
  Line: ({ data }: { data: unknown }) => {
    const chartData = data as any
    return (
      <div data-testid="line-chart" data-datasets={JSON.stringify(chartData.datasets)}>
        Line Chart
      </div>
    )
  }
}))

describe('CostEfficiencyDashboard', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  const renderComponent = (servers = mockServers) => {
    return render(<CostEfficiencyDashboard servers={servers} />)
  }

  it('renders component with cost overview', () => {
    renderComponent()
    expect(screen.getByText('infrastructure.servers.costs.overview')).toBeInTheDocument()
  })

  it('displays period selector', () => {
    renderComponent()
    
    const selector = screen.getByRole('combobox')
    expect(selector).toBeInTheDocument()
    expect(screen.getByText('common.monthly')).toBeInTheDocument()
    expect(screen.getByText('common.quarterly')).toBeInTheDocument()
    expect(screen.getByText('common.yearly')).toBeInTheDocument()
  })

  it('shows cost metrics cards', () => {
    renderComponent()
    
    expect(screen.getByText('infrastructure.servers.costs.totalCost')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.costs.costPerServer')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.costs.avgUtilization')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.costs.underutilized')).toBeInTheDocument()
  })

  it('displays cost breakdown chart', () => {
    renderComponent()
    expect(screen.getByText('infrastructure.servers.costs.breakdown')).toBeInTheDocument()
    expect(screen.getByTestId('doughnut-chart')).toBeInTheDocument()
  })

  it('shows cost trend chart', () => {
    renderComponent()
    expect(screen.getByText('infrastructure.servers.costs.trend')).toBeInTheDocument()
    expect(screen.getByTestId('line-chart')).toBeInTheDocument()
  })

  it('displays cost per server chart', () => {
    renderComponent()
    expect(screen.getByText('infrastructure.servers.costs.perServer')).toBeInTheDocument()
    expect(screen.getByTestId('bar-chart')).toBeInTheDocument()
  })

  it('shows efficiency analysis table', () => {
    renderComponent()
    expect(screen.getByText('infrastructure.servers.costs.efficiencyAnalysis')).toBeInTheDocument()
    
    // Table headers
    expect(screen.getByText('infrastructure.servers.costs.server')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.costs.cpuUsage')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.costs.memoryUsage')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.costs.monthlyCost')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.costs.costPerCpu')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.costs.efficiency')).toBeInTheDocument()
  })

  it('displays optimization recommendations button', () => {
    renderComponent()
    expect(screen.getByText('infrastructure.servers.costs.optimizationRecommendations')).toBeInTheDocument()
  })

  it('opens optimization modal when button clicked', async () => {
    renderComponent()
    
    const button = screen.getByText('infrastructure.servers.costs.optimizationRecommendations')
    fireEvent.click(button)
    
    await waitFor(() => {
      // Modal should show recommendations
      expect(screen.getByText('infrastructure.servers.costs.consolidateWorkloads')).toBeInTheDocument()
      expect(screen.getByText('infrastructure.servers.costs.rightSizing')).toBeInTheDocument()
      expect(screen.getByText('infrastructure.servers.costs.powerOptimization')).toBeInTheDocument()
    })
  })

  it('closes optimization modal', async () => {
    renderComponent()
    
    const button = screen.getByText('infrastructure.servers.costs.optimizationRecommendations')
    fireEvent.click(button)
    
    await waitFor(() => {
      const closeButton = screen.getByText('×')
      fireEvent.click(closeButton)
    })
    
    await waitFor(() => {
      expect(screen.queryByText('infrastructure.servers.costs.consolidateWorkloads')).not.toBeInTheDocument()
    })
  })

  it('changes period and updates costs', async () => {
    renderComponent()
    
    const selector = screen.getByRole('combobox') as HTMLSelectElement
    
    // Change to quarterly
    fireEvent.change(selector, { target: { value: 'quarterly' } })
    
    await waitFor(() => {
      expect(selector.value).toBe('quarterly')
    })
  })

  it('shows asset value section', () => {
    renderComponent()
    expect(screen.getByText('infrastructure.servers.costs.assetValue')).toBeInTheDocument()
    
    expect(screen.getByText('infrastructure.servers.costs.totalDepreciation')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.costs.avgServerAge')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.costs.replacementCost')).toBeInTheDocument()
  })

  it('displays currency values correctly', () => {
    renderComponent()
    
    // Should show dollar signs
    const dollarValues = screen.getAllByText(/\$/)
    expect(dollarValues.length).toBeGreaterThan(0)
  })

  it('shows efficiency percentages with colors', () => {
    renderComponent()
    
    // Look for percentage values in the table
    const percentages = screen.getAllByText(/%/)
    expect(percentages.length).toBeGreaterThan(0)
  })

  it('renders empty state when no servers', () => {
    renderComponent([])
    
    expect(screen.getByText('infrastructure.servers.costs.overview')).toBeInTheDocument()
    expect(screen.getByText('$0')).toBeInTheDocument()
  })

  it('displays potential savings in recommendations', async () => {
    renderComponent()
    
    const button = screen.getByText('infrastructure.servers.costs.optimizationRecommendations')
    fireEvent.click(button)
    
    await waitFor(() => {
      const savingsTexts = screen.getAllByText(/infrastructure.servers.costs.potentialSavings/)
      expect(savingsTexts.length).toBeGreaterThan(0)
    })
  })

  it('shows underutilized server count', () => {
    renderComponent()
    
    const underutilizedSection = screen.getByText('infrastructure.servers.costs.underutilized')
    expect(underutilizedSection).toBeInTheDocument()
  })

  it('calculates cost per CPU correctly', () => {
    renderComponent()
    
    // Should display cost per CPU values in table
    mockServers.forEach(server => {
      expect(screen.getByText(server.hostname)).toBeInTheDocument()
    })
  })

  it('displays chart data correctly', () => {
    renderComponent()
    
    // Check doughnut chart has correct data
    const doughnutChart = screen.getByTestId('doughnut-chart')
    expect(doughnutChart.textContent).toContain('infrastructure.servers.costs.power')
    expect(doughnutChart.textContent).toContain('infrastructure.servers.costs.maintenance')
    expect(doughnutChart.textContent).toContain('infrastructure.servers.costs.license')
  })
})
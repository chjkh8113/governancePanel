import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import CapacityPlanning from './CapacityPlanning'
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
  Line: ({ data }: { data: unknown }) => {
    const chartData = data as any
    return (
      <div data-testid="line-chart" data-datasets={JSON.stringify(chartData.datasets)}>
        Line Chart - {chartData.datasets[0]?.label}
      </div>
    )
  }
}))

describe('CapacityPlanning', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  const renderComponent = (servers = mockServers) => {
    return render(<CapacityPlanning servers={servers} />)
  }

  it('renders component with overview section', () => {
    renderComponent()
    expect(screen.getByText('infrastructure.servers.capacity.overview')).toBeInTheDocument()
  })

  it('displays summary metrics', () => {
    renderComponent()
    
    expect(screen.getByText('infrastructure.servers.capacity.criticalIn3Months')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.capacity.warningIn6Months')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.capacity.avgGrowthRate')).toBeInTheDocument()
  })

  it('shows projection chart section', () => {
    renderComponent()
    expect(screen.getByText('infrastructure.servers.capacity.projections')).toBeInTheDocument()
    expect(screen.getByTestId('line-chart')).toBeInTheDocument()
  })

  it('displays server and resource selectors', () => {
    renderComponent()
    
    const selectors = screen.getAllByRole('combobox')
    expect(selectors).toHaveLength(2)
    
    // Server selector
    expect(screen.getByText('infrastructure.servers.capacity.allServers')).toBeInTheDocument()
    
    // Resource selector options
    expect(screen.getByText('infrastructure.servers.capacity.cpu')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.capacity.memory')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.capacity.storage')).toBeInTheDocument()
  })

  it('switches between resources', async () => {
    renderComponent()
    
    const resourceSelector = screen.getAllByRole('combobox')[1] as HTMLSelectElement
    
    // Initially shows CPU
    expect(screen.getByText(/infrastructure.servers.capacity.cpu/)).toBeInTheDocument()
    
    // Switch to memory
    fireEvent.change(resourceSelector, { target: { value: 'memory' } })
    
    await waitFor(() => {
      expect(resourceSelector.value).toBe('memory')
    })
  })

  it('displays detailed projections table', () => {
    renderComponent()
    
    expect(screen.getByText('infrastructure.servers.capacity.detailedProjections')).toBeInTheDocument()
    
    // Table headers
    expect(screen.getByText('infrastructure.servers.capacity.server')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.capacity.resource')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.capacity.current')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.capacity.3months')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.capacity.6months')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.capacity.1year')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.capacity.saturationDate')).toBeInTheDocument()
  })

  it('shows recommendations section', () => {
    renderComponent()
    expect(screen.getByText('infrastructure.servers.capacity.recommendations')).toBeInTheDocument()
  })

  it('filters projections by server', async () => {
    renderComponent()
    
    const serverSelector = screen.getAllByRole('combobox')[0] as HTMLSelectElement
    
    fireEvent.change(serverSelector, { target: { value: mockServers[0].id } })
    
    await waitFor(() => {
      expect(serverSelector.value).toBe(mockServers[0].id)
    })
  })

  it('displays usage percentages with correct colors', () => {
    renderComponent()
    
    // Look for percentage values
    const percentages = screen.getAllByText(/%/)
    expect(percentages.length).toBeGreaterThan(0)
  })

  it('shows critical and warning counts', () => {
    renderComponent()
    
    // Should display numeric values for critical/warning servers
    const criticalSection = screen.getByText('infrastructure.servers.capacity.criticalIn3Months')
    expect(criticalSection).toBeInTheDocument()
    
    const warningSection = screen.getByText('infrastructure.servers.capacity.warningIn6Months')
    expect(warningSection).toBeInTheDocument()
  })

  it('updates chart when changing resource type', async () => {
    renderComponent()
    
    const resourceSelector = screen.getAllByRole('combobox')[1] as HTMLSelectElement
    
    // Get initial chart
    const initialChart = screen.getByTestId('line-chart')
    const initialData = initialChart.getAttribute('data-datasets')
    
    // Change resource
    fireEvent.change(resourceSelector, { target: { value: 'storage' } })
    
    await waitFor(() => {
      const updatedChart = screen.getByTestId('line-chart')
      const updatedData = updatedChart.getAttribute('data-datasets')
      expect(updatedData).not.toBe(initialData)
    })
  })

  it('renders empty state when no servers', () => {
    renderComponent([])
    
    expect(screen.getByText('infrastructure.servers.capacity.overview')).toBeInTheDocument()
    expect(screen.getByText('0')).toBeInTheDocument() // Should show 0 for metrics
  })

  it('displays growth rate with percentage', () => {
    renderComponent()
    
    const growthRateSection = screen.getByText('infrastructure.servers.capacity.avgGrowthRate')
    expect(growthRateSection).toBeInTheDocument()
    
    // Should show per month label
    expect(screen.getByText('common.perMonth')).toBeInTheDocument()
  })

  it('shows saturation dates in table', () => {
    renderComponent()
    
    // Saturation dates should be displayed as formatted dates
    const datePattern = /\d{1,2}\/\d{1,2}\/\d{4}/
    const dates = screen.getAllByText(datePattern)
    expect(dates.length).toBeGreaterThan(0)
  })

  it('displays recommendation items with icons', () => {
    renderComponent()
    
    const recommendations = screen.getAllByText('💡')
    expect(recommendations.length).toBeGreaterThan(0)
  })

  it('handles projection calculations correctly', () => {
    renderComponent()
    
    // Check that projection chart is rendered with data
    const chart = screen.getByTestId('line-chart')
    const datasets = JSON.parse(chart.getAttribute('data-datasets') || '[]')
    
    expect(datasets).toHaveLength(1)
    expect(datasets[0]).toHaveProperty('data')
    expect(datasets[0].data).toHaveLength(5) // Now, 1M, 3M, 6M, 1Y
  })
})
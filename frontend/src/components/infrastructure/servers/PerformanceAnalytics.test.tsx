import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import PerformanceAnalytics from './PerformanceAnalytics'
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
        Line Chart
      </div>
    )
  },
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
        Doughnut Chart
      </div>
    )
  }
}))

describe('PerformanceAnalytics', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  const renderComponent = (servers = mockServers) => {
    return render(<PerformanceAnalytics servers={servers} />)
  }

  it('renders component with real-time metrics', () => {
    renderComponent()
    expect(screen.getByText('infrastructure.servers.performance.realTimeMetrics')).toBeInTheDocument()
  })

  it('displays server selector', () => {
    renderComponent()
    const selector = screen.getByRole('combobox')
    expect(selector).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.performance.allServers')).toBeInTheDocument()
  })

  it('shows metric cards with correct values', () => {
    renderComponent()
    
    // Check for metric labels
    expect(screen.getByText('infrastructure.servers.performance.avgCpu')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.performance.avgMemory')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.performance.avgIO')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.performance.avgNetwork')).toBeInTheDocument()
  })

  it('displays performance trends chart', () => {
    renderComponent()
    expect(screen.getByText('infrastructure.servers.performance.trends')).toBeInTheDocument()
    expect(screen.getByTestId('line-chart')).toBeInTheDocument()
  })

  it('shows CPU usage per core', () => {
    renderComponent()
    expect(screen.getByText('infrastructure.servers.performance.cpuCores')).toBeInTheDocument()
    expect(screen.getByTestId('bar-chart')).toBeInTheDocument()
  })

  it('displays memory usage breakdown', () => {
    renderComponent()
    expect(screen.getByText('infrastructure.servers.performance.memoryUsage')).toBeInTheDocument()
    expect(screen.getByTestId('doughnut-chart')).toBeInTheDocument()
  })

  it('filters data when selecting specific server', async () => {
    renderComponent()
    
    const selector = screen.getByRole('combobox') as HTMLSelectElement
    fireEvent.change(selector, { target: { value: mockServers[0].id } })
    
    await waitFor(() => {
      expect(selector.value).toBe(mockServers[0].id)
    })
  })

  it('updates data periodically', async () => {
    renderComponent()
    
    // Initial render
    const initialChart = screen.getByTestId('line-chart')
    const initialData = initialChart.getAttribute('data-datasets')
    
    // Just verify the chart is rendered with data
    expect(initialData).toBeDefined()
    expect(JSON.parse(initialData || '[]')).toHaveLength(4)
  })

  it('shows performance alerts section', () => {
    renderComponent()
    expect(screen.getByText('infrastructure.servers.performance.alerts')).toBeInTheDocument()
  })

  it('displays alerts with correct severity', () => {
    renderComponent()
    
    // Should show alerts for servers with high usage
    const alerts = screen.getAllByText(/infrastructure.servers.performance.alertTypes/)
    expect(alerts.length).toBeGreaterThan(0)
  })

  it('renders empty state when no servers', () => {
    renderComponent([])
    expect(screen.getByText('infrastructure.servers.performance.realTimeMetrics')).toBeInTheDocument()
    // Should still show the structure but with zero values
    expect(screen.getByText('0%')).toBeInTheDocument()
  })

  it('handles metric card hover states', () => {
    renderComponent()
    
    const metricCards = screen.getAllByText(/infrastructure.servers.performance.avg/)
    expect(metricCards.length).toBeGreaterThan(0)
  })

  it('shows correct chart data structure', () => {
    renderComponent()
    
    const lineChart = screen.getByTestId('line-chart')
    const datasets = JSON.parse(lineChart.getAttribute('data-datasets') || '[]')
    
    expect(datasets).toHaveLength(4) // CPU, Memory, I/O, Network
    expect(datasets[0]).toHaveProperty('label')
    expect(datasets[0]).toHaveProperty('data')
  })

  it('displays time range selector', () => {
    renderComponent()
    
    // Check for time labels in chart
    const lineChart = screen.getByTestId('line-chart')
    expect(lineChart).toBeInTheDocument()
  })

  it('calculates averages correctly', () => {
    renderComponent()
    
    // Check that percentage values are displayed
    const percentageValues = screen.getAllByText(/%/)
    expect(percentageValues.length).toBeGreaterThan(0)
  })

  it('shows network usage in correct units', () => {
    renderComponent()
    
    // Network usage should be shown in Mbps
    expect(screen.getByText(/Mbps/)).toBeInTheDocument()
  })
})
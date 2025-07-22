import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import React from 'react'
import RevenueChart from '../components/RevenueChart'
import { getMockRevenueData } from '../data/mockRevenueData'

// Mock recharts components to avoid canvas/SVG rendering issues in tests
vi.mock('recharts', () => ({
  ResponsiveContainer: ({ children }: { children: React.ReactNode }) => <div data-testid="responsive-container">{children}</div>,
  AreaChart: ({ children }: { children: React.ReactNode }) => <div data-testid="area-chart">{children}</div>,
  LineChart: ({ children }: { children: React.ReactNode }) => <div data-testid="line-chart">{children}</div>,
  Area: () => <div data-testid="area" />,
  Line: () => <div data-testid="line" />,
  XAxis: () => <div data-testid="x-axis" />,
  YAxis: () => <div data-testid="y-axis" />,
  CartesianGrid: () => <div data-testid="cartesian-grid" />,
  Tooltip: () => <div data-testid="tooltip" />,
  Legend: () => <div data-testid="legend" />
}))

const mockData = getMockRevenueData('monthly')

describe('RevenueChart', () => {
  const defaultProps = {
    data: mockData,
    timeFilter: 'monthly' as const,
    showComparison: true,
    height: 400,
    onTimeFilterChange: vi.fn(),
    loading: false,
    error: null
  }

  it('renders without crashing', () => {
    render(<RevenueChart {...defaultProps} />)
    expect(screen.getByText('Revenue Analytics')).toBeInTheDocument()
  })

  it('displays loading state when loading is true', () => {
    render(<RevenueChart {...defaultProps} loading={true} />)
    expect(screen.getByText('Loading chart data...')).toBeInTheDocument()
  })

  it('displays error state when error is provided', () => {
    const errorMessage = 'Failed to load data'
    render(<RevenueChart {...defaultProps} error={errorMessage} />)
    expect(screen.getByText('Failed to load chart')).toBeInTheDocument()
    expect(screen.getByText(errorMessage)).toBeInTheDocument()
  })

  it('displays empty state when no data is provided', () => {
    render(<RevenueChart {...defaultProps} data={[]} />)
    expect(screen.getByText('No data available')).toBeInTheDocument()
    expect(screen.getByText('Try selecting a different time period')).toBeInTheDocument()
  })

  it('renders all time filter buttons', () => {
    render(<RevenueChart {...defaultProps} />)
    
    expect(screen.getByText('Daily')).toBeInTheDocument()
    expect(screen.getByText('Weekly')).toBeInTheDocument()
    expect(screen.getByText('Monthly')).toBeInTheDocument()
    expect(screen.getByText('Quarterly')).toBeInTheDocument()
    expect(screen.getByText('Yearly')).toBeInTheDocument()
  })

  it('highlights the current time filter', () => {
    render(<RevenueChart {...defaultProps} timeFilter="weekly" />)
    
    const weeklyButton = screen.getByText('Weekly')
    const monthlyButton = screen.getByText('Monthly')
    
    // Weekly should be highlighted (have specific semantic classes)
    expect(weeklyButton.className).toContain('bg-bg-primary text-text-accent')
    
    // Monthly should not be highlighted (uses secondary text)
    expect(monthlyButton.className).toContain('text-text-secondary')
  })

  it('calls onTimeFilterChange when time filter button is clicked', () => {
    const onTimeFilterChangeMock = vi.fn()
    render(<RevenueChart {...defaultProps} onTimeFilterChange={onTimeFilterChangeMock} />)
    
    const dailyButton = screen.getByText('Daily')
    fireEvent.click(dailyButton)
    
    expect(onTimeFilterChangeMock).toHaveBeenCalledWith('daily')
  })

  it('renders chart controls', () => {
    render(<RevenueChart {...defaultProps} />)
    
    expect(screen.getByText('Chart Type:')).toBeInTheDocument()
    expect(screen.getByText('Show Comparison')).toBeInTheDocument()
    expect(screen.getByText('Grid Lines')).toBeInTheDocument()
    expect(screen.getByText('Export')).toBeInTheDocument()
  })

  it('allows switching between chart types', () => {
    render(<RevenueChart {...defaultProps} />)
    
    const chartTypeSelect = screen.getByDisplayValue('Area')
    expect(chartTypeSelect).toBeInTheDocument()
    
    fireEvent.change(chartTypeSelect, { target: { value: 'line' } })
    expect(chartTypeSelect).toHaveValue('line')
  })

  it('renders summary statistics', () => {
    render(<RevenueChart {...defaultProps} />)
    
    expect(screen.getByText('Current Total')).toBeInTheDocument()
    expect(screen.getByText('Previous Total')).toBeInTheDocument()
    expect(screen.getByText('Average')).toBeInTheDocument()
    expect(screen.getByText('Data Points')).toBeInTheDocument()
    expect(screen.getByText(mockData.length.toString())).toBeInTheDocument()
  })

  it('hides previous total when showComparison is false', () => {
    render(<RevenueChart {...defaultProps} showComparison={false} />)
    
    expect(screen.getByText('Current Total')).toBeInTheDocument()
    expect(screen.queryByText('Previous Total')).not.toBeInTheDocument()
  })

  it('renders chart components', () => {
    render(<RevenueChart {...defaultProps} />)
    
    expect(screen.getByTestId('responsive-container')).toBeInTheDocument()
    expect(screen.getByTestId('area-chart')).toBeInTheDocument()
    expect(screen.getByTestId('x-axis')).toBeInTheDocument()
    expect(screen.getByTestId('y-axis')).toBeInTheDocument()
    expect(screen.getByTestId('tooltip')).toBeInTheDocument()
    expect(screen.getByTestId('legend')).toBeInTheDocument()
  })

  it('renders grid when showGrid is enabled', () => {
    render(<RevenueChart {...defaultProps} />)
    
    // Grid should be shown by default
    expect(screen.getByTestId('cartesian-grid')).toBeInTheDocument()
    
    // Toggle grid off
    const gridCheckbox = screen.getByLabelText('Grid Lines')
    fireEvent.click(gridCheckbox)
    
    // Grid should still be in DOM but the checkbox state changes
    expect(gridCheckbox).not.toBeChecked()
  })

  it('renders comparison checkbox', () => {
    render(<RevenueChart {...defaultProps} />)
    
    const comparisonCheckbox = screen.getByLabelText('Show Comparison')
    expect(comparisonCheckbox).toBeInTheDocument()
    expect(comparisonCheckbox).toBeChecked()
  })

  it('displays proper height', () => {
    const customHeight = 500
    render(<RevenueChart {...defaultProps} height={customHeight} />)
    
    const chartContainer = screen.getByTestId('responsive-container').parentElement
    expect(chartContainer).toHaveStyle(`height: ${customHeight}px`)
  })

  it('renders header with title and description', () => {
    render(<RevenueChart {...defaultProps} />)
    
    expect(screen.getByText('Revenue Analytics')).toBeInTheDocument()
    expect(screen.getByText('Track revenue trends with comparative analysis')).toBeInTheDocument()
  })

  it('displays export button', () => {
    render(<RevenueChart {...defaultProps} />)
    
    const exportButton = screen.getByText('Export')
    expect(exportButton).toBeInTheDocument()
    
    // Should be clickable (though functionality is placeholder)
    fireEvent.click(exportButton)
  })
})
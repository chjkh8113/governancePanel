import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import RevenuePerformanceCard from '../components/RevenuePerformanceCard'
import { RevenueMetrics } from '../services/mockRevenueData'

const mockMetrics: RevenueMetrics = {
  mtdRevenue: 1250000000,
  monthlyTarget: 2000000000,
  targetAchievement: 62.5,
  dailyRunRate: 41666667,
  projectedMonthEnd: 1250000000,
  changeFromLastMonth: 15.5,
  ytdRevenue: 12500000000,
  qtdRevenue: 3750000000
}

describe('RevenuePerformanceCard', () => {
  it('renders loading state', () => {
    render(<RevenuePerformanceCard metrics={mockMetrics} isLoading={true} />)
    const animatePulse = document.querySelector('.animate-pulse')
    expect(animatePulse).toBeInTheDocument()
  })

  it('renders performance metrics when loaded', () => {
    render(<RevenuePerformanceCard metrics={mockMetrics} isLoading={false} />)
    
    // Check title
    expect(screen.getByText('Revenue Performance')).toBeInTheDocument()
    
    // Check metric labels
    expect(screen.getByText('MTD Revenue')).toBeInTheDocument()
    expect(screen.getByText('Target Achieved')).toBeInTheDocument()
    expect(screen.getByText('Daily Run Rate')).toBeInTheDocument()
    expect(screen.getByText('Projected Month End')).toBeInTheDocument()
    // vs Last Month appears multiple times
    const vsLastMonthElements = screen.getAllByText('vs Last Month')
    expect(vsLastMonthElements.length).toBeGreaterThan(0)
  })

  it('displays formatted currency values', () => {
    render(<RevenuePerformanceCard metrics={mockMetrics} isLoading={false} />)
    
    // Check for formatted currency - use getAllByText since the value appears multiple times
    const currencyElements = screen.getAllByText('IRR 1,250,000,000')
    expect(currencyElements.length).toBeGreaterThan(0)
  })

  it('shows correct target achievement percentage', () => {
    render(<RevenuePerformanceCard metrics={mockMetrics} isLoading={false} />)
    
    // The percentage appears in progress section - use getAllByText since it might appear multiple times
    const percentageElements = screen.getAllByText('62.5%')
    expect(percentageElements.length).toBeGreaterThan(0)
  })

  it('displays positive change indicator', () => {
    render(<RevenuePerformanceCard metrics={mockMetrics} isLoading={false} />)
    
    // The component shows the exact change percentage - use getAllByText since it might appear multiple times
    const changeElements = screen.getAllByText('+15.5%')
    expect(changeElements.length).toBeGreaterThan(0)
  })

  it('shows progress bar with correct width', () => {
    render(<RevenuePerformanceCard metrics={mockMetrics} isLoading={false} />)
    
    // Find progress bar by looking for the element with width style
    const progressBar = document.querySelector('[style*="width: 62.5%"]')
    expect(progressBar).toBeInTheDocument()
  })

  it('applies correct color coding based on target achievement', () => {
    // Test low achievement (red)
    const lowMetrics = { ...mockMetrics, targetAchievement: 50 }
    const { rerender } = render(<RevenuePerformanceCard metrics={lowMetrics} isLoading={false} />)
    let progressBar = document.querySelector('.bg-red-500')
    expect(progressBar).toBeInTheDocument()
    
    // Test medium achievement (yellow)
    const mediumMetrics = { ...mockMetrics, targetAchievement: 85 }
    rerender(<RevenuePerformanceCard metrics={mediumMetrics} isLoading={false} />)
    progressBar = document.querySelector('.bg-yellow-500')
    expect(progressBar).toBeInTheDocument()
    
    // Test high achievement (green)
    const highMetrics = { ...mockMetrics, targetAchievement: 105 }
    rerender(<RevenuePerformanceCard metrics={highMetrics} isLoading={false} />)
    progressBar = document.querySelector('.bg-green-500')
    expect(progressBar).toBeInTheDocument()
  })

  it('handles negative change correctly', () => {
    const negativeMetrics = { ...mockMetrics, changeFromLastMonth: -8.5 }
    render(<RevenuePerformanceCard metrics={negativeMetrics} isLoading={false} />)
    
    // Should show negative percentage - use getAllByText since it might appear multiple times
    const changeElements = screen.getAllByText('-8.5%')
    expect(changeElements.length).toBeGreaterThan(0)
  })
})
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
    expect(screen.getByText('revenue.performance.title')).toBeInTheDocument()
    
    // Check metric labels
    expect(screen.getByText('revenue.performance.mtdRevenue')).toBeInTheDocument()
    expect(screen.getByText('revenue.performance.targetAchieved')).toBeInTheDocument()
    expect(screen.getByText('revenue.performance.dailyRunRate')).toBeInTheDocument()
    expect(screen.getByText('revenue.performance.projectedMonthEnd')).toBeInTheDocument()
    expect(screen.getByText('revenue.performance.changeFromLastMonth')).toBeInTheDocument()
  })

  it('displays formatted currency values', () => {
    render(<RevenuePerformanceCard metrics={mockMetrics} isLoading={false} />)
    
    // Check for IRR currency format (would be mocked in tests)
    const mtdElement = screen.getByText((content, element) => {
      return element?.textContent?.includes('1,250,000,000') || 
             element?.textContent?.includes('IRR1.3B') ||
             element?.textContent?.includes('1.3B')
    })
    expect(mtdElement).toBeInTheDocument()
  })

  it('shows correct target achievement percentage', () => {
    render(<RevenuePerformanceCard metrics={mockMetrics} isLoading={false} />)
    
    const percentageElement = screen.getByText((content, element) => {
      return element?.textContent?.includes('62.5%') || 
             element?.textContent?.includes('63%')
    })
    expect(percentageElement).toBeInTheDocument()
  })

  it('displays positive change indicator', () => {
    render(<RevenuePerformanceCard metrics={mockMetrics} isLoading={false} />)
    
    const changeElement = screen.getByText((content, element) => {
      return element?.textContent?.includes('+15.5%') || 
             element?.textContent?.includes('+16%')
    })
    expect(changeElement).toBeInTheDocument()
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
    
    const changeElement = screen.getByText((content, element) => {
      return element?.textContent?.includes('-8.5%') || 
             element?.textContent?.includes('-8%') ||
             element?.textContent?.includes('8.5%')
    })
    expect(changeElement).toBeInTheDocument()
  })
})
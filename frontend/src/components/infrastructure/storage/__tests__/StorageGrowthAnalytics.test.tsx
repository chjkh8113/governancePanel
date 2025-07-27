import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import StorageGrowthAnalytics from '../StorageGrowthAnalytics'
import { StorageGrowthData } from '../../../../services/storageService'

// Mock hooks
vi.mock('../../../../hooks/useTheme', () => ({
  useTheme: () => ({ theme: 'light' })
}))

vi.mock('../../../../hooks/useLanguage', () => ({
  useLanguage: () => ({ language: 'en' })
}))

// Mock react-i18next
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: {
      language: 'en',
      changeLanguage: vi.fn()
    }
  })
}))

// Mock chart.js components
vi.mock('react-chartjs-2', () => ({
  Line: () => <div data-testid="line-chart">Line Chart</div>,
  Bar: () => <div data-testid="bar-chart">Bar Chart</div>
}))

const mockData: StorageGrowthData = {
  historicalData: [
    { date: '2024-01-01', used: 3000000, capacity: 5000000, growth: 0.2 },
    { date: '2024-01-02', used: 3010000, capacity: 5000000, growth: 0.2 },
    { date: '2024-01-03', used: 3020000, capacity: 5000000, growth: 0.2 }
  ],
  predictions: {
    threeMonths: { value: 4000000000000000, confidence: 90 }, // 4 PB
    sixMonths: { value: 4500000000000000, confidence: 80 }, // 4.5 PB
    twelveMonths: { value: 5500000000000000, confidence: 70 } // 5.5 PB
  },
  seasonalPatterns: [
    { month: 'Jan', averageGrowth: 12, peakDays: [15, 20] },
    { month: 'Feb', averageGrowth: 10, peakDays: [10, 25] }
  ],
  segmentGrowth: [
    { segment: 'Enterprise', currentUsage: 2000000, growthRate: 20, projected: 2400000 },
    { segment: 'Standard', currentUsage: 1200000, growthRate: 15, projected: 1380000 }
  ],
  recommendations: [
    {
      type: 'Capacity Expansion',
      impact: 'Add 2PB storage capacity',
      cost: 500000,
      timeline: '3 months'
    }
  ]
}

describe('StorageGrowthAnalytics', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders without crashing', () => {
    render(<StorageGrowthAnalytics data={mockData} dateRange={{ start: '2024-01-01', end: '2024-12-31' }} />)
    expect(screen.getByText('infrastructure.storage.growthAnalytics.title')).toBeInTheDocument()
  })

  it('displays time range buttons', () => {
    render(<StorageGrowthAnalytics data={mockData} dateRange={{ start: '2024-01-01', end: '2024-12-31' }} />)
    
    expect(screen.getByText('common.timeRange.7d')).toBeInTheDocument()
    expect(screen.getByText('common.timeRange.30d')).toBeInTheDocument()
    expect(screen.getByText('common.timeRange.90d')).toBeInTheDocument()
    expect(screen.getByText('common.timeRange.365d')).toBeInTheDocument()
  })

  it('changes time range when button clicked', () => {
    render(<StorageGrowthAnalytics data={mockData} dateRange={{ start: '2024-01-01', end: '2024-12-31' }} />)
    
    const button7d = screen.getByText('common.timeRange.7d')
    const button30d = screen.getByText('common.timeRange.30d')
    
    // Initially 30d should be selected (default)
    expect(button30d.closest('button')).toHaveClass('bg-blue-600')
    
    // Click 7d button
    fireEvent.click(button7d)
    expect(button7d.closest('button')).toHaveClass('bg-blue-600')
    expect(button30d.closest('button')).not.toHaveClass('bg-blue-600')
  })

  it('displays prediction cards with correct values', () => {
    render(<StorageGrowthAnalytics data={mockData} dateRange={{ start: '2024-01-01', end: '2024-12-31' }} />)
    
    // Check prediction labels
    expect(screen.getByText('infrastructure.storage.growthAnalytics.threeMonthPrediction')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.storage.growthAnalytics.sixMonthPrediction')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.storage.growthAnalytics.twelveMonthPrediction')).toBeInTheDocument()
    
    // Check formatted values
    expect(screen.getByText('4.00 PB')).toBeInTheDocument() // 4 PB formatted
    expect(screen.getByText('4.50 PB')).toBeInTheDocument() // 4.5 PB formatted
    expect(screen.getByText('5.50 PB')).toBeInTheDocument() // 5.5 PB formatted
    
    // Check confidence values - they're displayed with 'confidence' text
    expect(screen.getByText((_, element) => element?.textContent === '90% common.confidence')).toBeInTheDocument()
    expect(screen.getByText((_, element) => element?.textContent === '80% common.confidence')).toBeInTheDocument()
    expect(screen.getByText((_, element) => element?.textContent === '70% common.confidence')).toBeInTheDocument()
  })

  it('applies correct confidence colors', () => {
    render(<StorageGrowthAnalytics data={mockData} dateRange={{ start: '2024-01-01', end: '2024-12-31' }} />)
    
    const confidenceElements = screen.getAllByText((_, element) => 
      element?.textContent?.includes('90%') || 
      element?.textContent?.includes('80%') || 
      element?.textContent?.includes('70%') || false
    )
    
    // Should have at least 3 confidence elements
    expect(confidenceElements.length).toBeGreaterThanOrEqual(3)
    
    // Check that at least some have the correct color classes
    const greenElements = confidenceElements.filter(el => el.classList.contains('text-green-600'))
    const yellowElements = confidenceElements.filter(el => el.classList.contains('text-yellow-600'))
    
    expect(greenElements.length).toBeGreaterThan(0)
    expect(yellowElements.length).toBeGreaterThan(0)
  })

  it('renders charts', () => {
    render(<StorageGrowthAnalytics data={mockData} dateRange={{ start: '2024-01-01', end: '2024-12-31' }} />)
    
    expect(screen.getByTestId('line-chart')).toBeInTheDocument()
    expect(screen.getByTestId('bar-chart')).toBeInTheDocument()
  })

  it('displays seasonal patterns', () => {
    render(<StorageGrowthAnalytics data={mockData} dateRange={{ start: '2024-01-01', end: '2024-12-31' }} />)
    
    expect(screen.getByText('infrastructure.storage.growthAnalytics.seasonalPatterns')).toBeInTheDocument()
    expect(screen.getByText('Jan')).toBeInTheDocument()
    expect(screen.getByText('Feb')).toBeInTheDocument()
    expect(screen.getByText('12%')).toBeInTheDocument()
    expect(screen.getByText('10%')).toBeInTheDocument()
  })

  it('shows peak days for seasonal patterns', () => {
    render(<StorageGrowthAnalytics data={mockData} dateRange={{ start: '2024-01-01', end: '2024-12-31' }} />)
    
    // Peak days are shown with the label
    const peakDaysElements = screen.getAllByText((_content, element) => {
      return element?.textContent?.includes('infrastructure.storage.growthAnalytics.peakDays:') || false
    })
    expect(peakDaysElements.length).toBeGreaterThan(0)
    
    // Check that peak days values are rendered
    const peakDay1 = screen.getAllByText((_, element) => element?.textContent?.includes('15, 20') || false)
    const peakDay2 = screen.getAllByText((_, element) => element?.textContent?.includes('10, 25') || false)
    
    expect(peakDay1.length).toBeGreaterThan(0)
    expect(peakDay2.length).toBeGreaterThan(0)
  })

  it('displays recommendations', () => {
    render(<StorageGrowthAnalytics data={mockData} dateRange={{ start: '2024-01-01', end: '2024-12-31' }} />)
    
    expect(screen.getByText('infrastructure.storage.growthAnalytics.recommendations')).toBeInTheDocument()
    expect(screen.getByText('Capacity Expansion')).toBeInTheDocument()
    expect(screen.getByText('Add 2PB storage capacity')).toBeInTheDocument()
    expect(screen.getByText('$500,000')).toBeInTheDocument()
    expect(screen.getByText('3 months')).toBeInTheDocument()
  })

  it('filters historical data based on selected time range', () => {
    const extendedData = {
      ...mockData,
      historicalData: Array.from({ length: 365 }, (_, i) => ({
        date: `2024-${String(Math.floor(i / 30) + 1).padStart(2, '0')}-${String((i % 30) + 1).padStart(2, '0')}`,
        used: 3000000 + i * 1000,
        capacity: 5000000,
        growth: 0.2
      }))
    }
    
    render(<StorageGrowthAnalytics data={extendedData} dateRange={{ start: '2024-01-01', end: '2024-12-31' }} />)
    
    // Click 7d button to filter to last 7 days
    fireEvent.click(screen.getByText('common.timeRange.7d'))
    
    // Chart should still be rendered (mocked)
    expect(screen.getByTestId('line-chart')).toBeInTheDocument()
  })

  it('applies correct theme classes', () => {
    render(<StorageGrowthAnalytics data={mockData} dateRange={{ start: '2024-01-01', end: '2024-12-31' }} />)
    
    const dashboard = screen.getByText('infrastructure.storage.growthAnalytics.title').closest('div')?.parentElement
    expect(dashboard).toHaveClass('bg-white')
    expect(dashboard).not.toHaveClass('bg-gray-800')
  })
})
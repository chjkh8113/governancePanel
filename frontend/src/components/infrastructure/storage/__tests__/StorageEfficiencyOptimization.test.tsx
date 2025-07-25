import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import StorageEfficiencyOptimization from '../StorageEfficiencyOptimization'
import { StorageEfficiencyData } from '../../../../services/storageService'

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
  Bar: () => <div data-testid="bar-chart">Bar Chart</div>,
  Doughnut: () => <div data-testid="doughnut-chart">Doughnut Chart</div>
}))

const mockData: StorageEfficiencyData = {
  deduplication: {
    ratio: 2.5,
    savedBytes: 1500000,
    savingsPercentage: 60
  },
  compression: {
    ratio: 1.8,
    savedBytes: 800000,
    savingsPercentage: 44.4
  },
  thinProvisioning: {
    allocatedSpace: 5000000,
    usedSpace: 3500000,
    utilizationRate: 70,
    potentialSavings: 1500000
  },
  orphanedStorage: [
    {
      location: 'DC1-Storage-Rack-05',
      size: 500000,
      lastAccessed: '2024-01-15',
      estimatedCost: 12500
    }
  ],
  tieringEffectiveness: {
    hotTierUtilization: 85,
    warmTierUtilization: 60,
    coldTierUtilization: 30,
    automatedMovements: 1250,
    manualMovements: 75,
    wrongTierData: 500000
  },
  recommendations: [
    {
      type: 'Deduplication',
      description: 'Enable deduplication on backup pools',
      potentialSavings: 200000,
      effort: 'Low',
      priority: 'High'
    }
  ]
}

describe('StorageEfficiencyOptimization', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders without crashing', () => {
    render(<StorageEfficiencyOptimization data={mockData} />)
    expect(screen.getByText('infrastructure.storage.efficiency.title')).toBeInTheDocument()
  })

  it('displays basic efficiency metrics', () => {
    render(<StorageEfficiencyOptimization data={mockData} />)
    
    // Check that basic sections are rendered
    expect(screen.getByText('infrastructure.storage.efficiency.deduplication')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.storage.efficiency.compression')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.storage.efficiency.thinProvisioning')).toBeInTheDocument()
    
    // Check for ratio values
    expect(screen.getByText('2.5:1')).toBeInTheDocument()
    expect(screen.getByText('1.8:1')).toBeInTheDocument()
  })

  it('renders charts', () => {
    render(<StorageEfficiencyOptimization data={mockData} />)
    
    expect(screen.getByTestId('bar-chart')).toBeInTheDocument()
    expect(screen.getByTestId('doughnut-chart')).toBeInTheDocument()
  })

  it('displays orphaned storage', () => {
    render(<StorageEfficiencyOptimization data={mockData} />)
    
    expect(screen.getByText('DC1-Storage-Rack-05')).toBeInTheDocument()
    expect(screen.getByText('$12,500')).toBeInTheDocument()
  })

  it('displays recommendations', () => {
    render(<StorageEfficiencyOptimization data={mockData} />)
    
    expect(screen.getByText('Deduplication')).toBeInTheDocument()
    expect(screen.getByText('Enable deduplication on backup pools')).toBeInTheDocument()
    expect(screen.getByText(/\$200,000/)).toBeInTheDocument()
  })

  it('handles empty data gracefully', () => {
    const emptyData: StorageEfficiencyData = {
      deduplication: { ratio: 0, savedBytes: 0, savingsPercentage: 0 },
      compression: { ratio: 0, savedBytes: 0, savingsPercentage: 0 },
      thinProvisioning: { allocatedSpace: 0, usedSpace: 0, utilizationRate: 0, potentialSavings: 0 },
      orphanedStorage: [],
      tieringEffectiveness: {
        hotTierUtilization: 0,
        warmTierUtilization: 0,
        coldTierUtilization: 0,
        automatedMovements: 0,
        manualMovements: 0,
        wrongTierData: 0
      },
      recommendations: []
    }
    
    render(<StorageEfficiencyOptimization data={emptyData} />)
    expect(screen.getByText('infrastructure.storage.efficiency.title')).toBeInTheDocument()
  })

  it('applies correct theme classes', () => {
    render(<StorageEfficiencyOptimization data={mockData} />)
    
    const dashboard = screen.getByText('infrastructure.storage.efficiency.title').closest('div')
    expect(dashboard).toHaveClass('bg-white')
    expect(dashboard).not.toHaveClass('bg-gray-800')
  })
})
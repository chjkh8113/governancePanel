import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import StorageCapacityDashboard from '../StorageCapacityDashboard'
import { StorageCapacityData } from '../../../../services/storageService'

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
  Doughnut: () => <div data-testid="doughnut-chart">Doughnut Chart</div>,
  Bar: () => <div data-testid="bar-chart">Bar Chart</div>
}))

const mockData: StorageCapacityData = {
  totalCapacity: 5000000 * 1024 * 1024 * 1024, // 5 PB in bytes
  usedCapacity: 3500000 * 1024 * 1024 * 1024, // 3.5 PB in bytes
  utilizationPercentage: 70,
  datacenters: [
    {
      id: 'dc1',
      name: 'Primary DC - Tehran',
      capacity: 2000000 * 1024 * 1024 * 1024, // 2 PB in bytes
      used: 1500000 * 1024 * 1024 * 1024, // 1.5 PB in bytes
      utilization: 75,
      status: 'warning',
      clusters: [
        { id: 'cl1', name: 'Cluster-A', capacity: 1000000 * 1024 * 1024 * 1024, used: 800000 * 1024 * 1024 * 1024, utilization: 80 }
      ]
    },
    {
      id: 'dc2',
      name: 'Secondary DC - Isfahan',
      capacity: 2000000 * 1024 * 1024 * 1024, // 2 PB in bytes
      used: 1400000 * 1024 * 1024 * 1024, // 1.4 PB in bytes
      utilization: 70,
      status: 'operational',
      clusters: []
    }
  ],
  thresholds: {
    warning: 75,
    critical: 85,
    emergency: 95
  },
  projectedExhaustion: {
    date: '2024-06-01',
    confidence: 85,
    growthRate: 15
  },
  costPerTB: {
    current: 25,
    trend: [30, 28, 27, 26, 25],
    projection: 22
  }
}

describe('StorageCapacityDashboard', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders without crashing', () => {
    render(<StorageCapacityDashboard data={mockData} refreshInterval={30} />)
    expect(screen.getByText('infrastructure.storage.capacityDashboard.title')).toBeInTheDocument()
  })

  it('displays key metrics correctly', () => {
    render(<StorageCapacityDashboard data={mockData} refreshInterval={30} />)
    
    // Check for metric labels
    expect(screen.getByText('infrastructure.storage.capacityDashboard.totalCapacity')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.storage.capacityDashboard.usedCapacity')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.storage.capacityDashboard.projectedExhaustion')).toBeInTheDocument()
  })

  it('formats capacity values correctly', () => {
    render(<StorageCapacityDashboard data={mockData} refreshInterval={30} />)
    
    // Should show formatted capacity values
    expect(screen.getByText('4.88 PB')).toBeInTheDocument() // Total capacity (5 * 1024 * 1024 / 1024 / 1024 / 1024 = 4.88 PB)
    expect(screen.getByText('3.42 PB')).toBeInTheDocument() // Used capacity (3.5 * 1024 * 1024 / 1024 / 1024 / 1024 = 3.42 PB)
  })

  it('displays utilization percentage', () => {
    render(<StorageCapacityDashboard data={mockData} refreshInterval={30} />)
    
    expect(screen.getByText('70.0%')).toBeInTheDocument()
    expect(screen.getByText('common.utilized')).toBeInTheDocument()
  })

  it('shows projected exhaustion date and confidence', () => {
    render(<StorageCapacityDashboard data={mockData} refreshInterval={30} />)
    
    expect(screen.getByText('2024-06-01')).toBeInTheDocument()
    expect(screen.getByText('85%')).toBeInTheDocument()
    expect(screen.getByText('common.confidence')).toBeInTheDocument()
  })

  it('renders charts', () => {
    render(<StorageCapacityDashboard data={mockData} refreshInterval={30} />)
    
    expect(screen.getByTestId('doughnut-chart')).toBeInTheDocument()
    expect(screen.getByTestId('bar-chart')).toBeInTheDocument()
  })

  it('displays datacenter table with correct data', () => {
    render(<StorageCapacityDashboard data={mockData} refreshInterval={30} />)
    
    // Check table headers
    expect(screen.getByText('infrastructure.storage.capacityDashboard.datacenter')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.storage.capacityDashboard.status')).toBeInTheDocument()
    
    // Check datacenter names
    expect(screen.getByText('Primary DC - Tehran')).toBeInTheDocument()
    expect(screen.getByText('Secondary DC - Isfahan')).toBeInTheDocument()
  })

  it('shows correct status badges', () => {
    render(<StorageCapacityDashboard data={mockData} refreshInterval={30} />)
    
    expect(screen.getByText('infrastructure.storage.status.warning')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.storage.status.operational')).toBeInTheDocument()
  })

  it('displays cost information', () => {
    render(<StorageCapacityDashboard data={mockData} refreshInterval={30} />)
    
    expect(screen.getByText('infrastructure.storage.capacityDashboard.currentCostPerTB')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.storage.capacityDashboard.projectedCostPerTB')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.storage.capacityDashboard.growthRate')).toBeInTheDocument()
    
    expect(screen.getByText('$25')).toBeInTheDocument()
    expect(screen.getByText('$22')).toBeInTheDocument()
    expect(screen.getByText('15%')).toBeInTheDocument()
  })

  it('shows utilization progress bars', () => {
    render(<StorageCapacityDashboard data={mockData} refreshInterval={30} />)
    
    const progressBars = screen.getAllByText(/75%|70%/)
    expect(progressBars.length).toBeGreaterThan(0)
  })

  it('displays cluster count', () => {
    render(<StorageCapacityDashboard data={mockData} refreshInterval={30} />)
    
    // First datacenter has 1 cluster, second has 0
    expect(screen.getByText('1')).toBeInTheDocument()
    expect(screen.getByText('0')).toBeInTheDocument()
  })

  it('updates last update time based on refresh interval', () => {
    const { rerender } = render(<StorageCapacityDashboard data={mockData} refreshInterval={30} />)
    
    expect(screen.getByText('common.lastUpdate')).toBeInTheDocument()
    
    // Test with different refresh interval
    rerender(<StorageCapacityDashboard data={mockData} refreshInterval={60} />)
    expect(screen.getByText('common.lastUpdate')).toBeInTheDocument()
  })

  it('applies correct theme classes', () => {
    render(<StorageCapacityDashboard data={mockData} refreshInterval={30} />)
    
    const dashboard = screen.getByText('infrastructure.storage.capacityDashboard.title').closest('div')
    expect(dashboard).toHaveClass('bg-white')
    expect(dashboard).not.toHaveClass('bg-gray-800')
  })
})
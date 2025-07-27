import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import CephClusterHealth from '../CephClusterHealth'
import { CephHealthData } from '../../../../services/storageService'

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
  Radar: () => <div data-testid="radar-chart">Radar Chart</div>,
  Bar: () => <div data-testid="bar-chart">Bar Chart</div>,
  Doughnut: () => <div data-testid="doughnut-chart">Doughnut Chart</div>,
  Pie: () => <div data-testid="pie-chart">Pie Chart</div>
}))

const mockData: CephHealthData = {
  healthScore: 95,
  status: 'HEALTH_OK',
  performance: {
    iops: 25000,
    throughput: 2.5,
    latency: 1.2,
    slaCompliance: 99.8
  },
  replication: {
    status: 'Active',
    factor: 3,
    degradedObjects: 0,
    misplacedObjects: 12
  },
  diskPredictions: [
    {
      osdId: 'osd.15',
      failureProbability: 85,
      daysToFailure: 7,
      diskSerial: 'WD-XXXX1234',
      model: 'WD Black 2TB',
      smartData: {
        temperature: 45,
        reallocatedSectors: 10,
        pendingSectors: 2,
        powerOnHours: 8760
      }
    }
  ],
  bottlenecks: [
    {
      type: 'Network',
      severity: 'Medium',
      affectedComponents: ['osd.3', 'osd.7'],
      impact: 'Reduced throughput by 15%',
      recommendation: 'Upgrade network interface'
    }
  ],
  pools: [
    {
      name: 'rbd-pool',
      size: 1000000,
      used: 750000,
      utilization: 75,
      replicas: 3,
      pgCount: 512,
      status: 'active+clean'
    },
    {
      name: 'cephfs-data',
      size: 2000000,
      used: 1200000,
      utilization: 60,
      replicas: 3,
      pgCount: 1024,
      status: 'active+clean'
    }
  ]
}

describe('CephClusterHealth', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders without crashing', () => {
    render(<CephClusterHealth data={mockData} selectedDatacenter="DC1" />)
    expect(screen.getByText('infrastructure.storage.cephHealth.title')).toBeInTheDocument()
  })

  it('displays health score and status', () => {
    render(<CephClusterHealth data={mockData} selectedDatacenter="DC1" />)
    
    expect(screen.getByText('infrastructure.storage.cephHealth.healthScore')).toBeInTheDocument()
    expect(screen.getByText('95')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.storage.cephHealth.status')).toBeInTheDocument()
    expect(screen.getByText('HEALTH_OK')).toBeInTheDocument()
  })

  it('displays performance metrics', () => {
    render(<CephClusterHealth data={mockData} selectedDatacenter="DC1" />)
    
    expect(screen.getByText('infrastructure.storage.cephHealth.performance.title')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.storage.cephHealth.performance.iops')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.storage.cephHealth.performance.throughput')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.storage.cephHealth.performance.latency')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.storage.cephHealth.performance.slaCompliance')).toBeInTheDocument()
    
    // Check formatted values
    expect(screen.getByText('25,000')).toBeInTheDocument() // IOPS
    expect(screen.getByText('2.5 GB/s')).toBeInTheDocument() // Throughput
    expect(screen.getByText('1.2 ms')).toBeInTheDocument() // Latency
    expect(screen.getByText('99.8%')).toBeInTheDocument() // SLA Compliance
  })

  it('displays replication status', () => {
    render(<CephClusterHealth data={mockData} selectedDatacenter="DC1" />)
    
    expect(screen.getByText('infrastructure.storage.cephHealth.replication.title')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.storage.cephHealth.replication.status')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.storage.cephHealth.replication.factor')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.storage.cephHealth.replication.degradedObjects')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.storage.cephHealth.replication.misplacedObjects')).toBeInTheDocument()
    
    expect(screen.getByText('Active')).toBeInTheDocument()
    expect(screen.getByText('3')).toBeInTheDocument()
    expect(screen.getByText('0')).toBeInTheDocument()
    expect(screen.getByText('12')).toBeInTheDocument()
  })

  it('displays disk failure predictions', () => {
    render(<CephClusterHealth data={mockData} selectedDatacenter="DC1" />)
    
    expect(screen.getByText('infrastructure.storage.cephHealth.diskPredictions')).toBeInTheDocument()
    expect(screen.getByText('osd.15')).toBeInTheDocument()
    expect(screen.getByText('85%')).toBeInTheDocument() // Failure probability
    expect(screen.getByText('7')).toBeInTheDocument() // Days to failure
    expect(screen.getByText('WD-XXXX1234')).toBeInTheDocument()
    expect(screen.getByText('WD Black 2TB')).toBeInTheDocument()
  })

  it('displays bottlenecks information', () => {
    render(<CephClusterHealth data={mockData} selectedDatacenter="DC1" />)
    
    expect(screen.getByText('infrastructure.storage.cephHealth.bottlenecks')).toBeInTheDocument()
    expect(screen.getByText('Network')).toBeInTheDocument()
    expect(screen.getByText('Medium')).toBeInTheDocument()
    expect(screen.getByText('Reduced throughput by 15%')).toBeInTheDocument()
    expect(screen.getByText('Upgrade network interface')).toBeInTheDocument()
  })

  it('displays pools information', () => {
    render(<CephClusterHealth data={mockData} selectedDatacenter="DC1" />)
    
    expect(screen.getByText('infrastructure.storage.cephHealth.pools')).toBeInTheDocument()
    
    // Check table headers
    expect(screen.getByText('infrastructure.storage.cephHealth.pool.name')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.storage.cephHealth.pool.size')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.storage.cephHealth.pool.used')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.storage.cephHealth.pool.utilization')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.storage.cephHealth.pool.replicas')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.storage.cephHealth.pool.pgCount')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.storage.cephHealth.pool.status')).toBeInTheDocument()
    
    // Check pool data
    expect(screen.getByText('rbd-pool')).toBeInTheDocument()
    expect(screen.getByText('cephfs-data')).toBeInTheDocument()
    expect(screen.getByText('75%')).toBeInTheDocument()
    expect(screen.getByText('60%')).toBeInTheDocument()
    expect(screen.getByText('512')).toBeInTheDocument()
    expect(screen.getByText('1024')).toBeInTheDocument()
    expect(screen.getAllByText('active+clean')).toHaveLength(2)
  })

  it('renders performance charts', () => {
    render(<CephClusterHealth data={mockData} selectedDatacenter="DC1" />)
    
    expect(screen.getByTestId('line-chart')).toBeInTheDocument()
    expect(screen.getByTestId('radar-chart')).toBeInTheDocument()
  })

  it('applies correct health score color', () => {
    render(<CephClusterHealth data={mockData} selectedDatacenter="DC1" />)
    
    const healthScoreElement = screen.getByText('95')
    expect(healthScoreElement).toHaveClass('text-green-600') // High health score should be green
  })

  it('handles different health statuses', () => {
    const unhealthyData = {
      ...mockData,
      healthScore: 45,
      status: 'HEALTH_WARN'
    }
    
    render(<CephClusterHealth data={unhealthyData} selectedDatacenter="DC1" />)
    expect(screen.getByText('HEALTH_WARN')).toBeInTheDocument()
    expect(screen.getByText('45')).toBeInTheDocument()
  })

  it('formats pool sizes correctly', () => {
    render(<CephClusterHealth data={mockData} selectedDatacenter="DC1" />)
    
    expect(screen.getByText('953.67 TB')).toBeInTheDocument() // rbd-pool size
    expect(screen.getByText('1.86 PB')).toBeInTheDocument() // cephfs-data size
  })

  it('displays SLA compliance with appropriate color', () => {
    render(<CephClusterHealth data={mockData} selectedDatacenter="DC1" />)
    
    const slaElement = screen.getByText('99.8%')
    expect(slaElement).toHaveClass('text-green-600') // High SLA should be green
  })

  it('shows affected components for bottlenecks', () => {
    render(<CephClusterHealth data={mockData} selectedDatacenter="DC1" />)
    
    expect(screen.getByText(/osd.3, osd.7/)).toBeInTheDocument()
  })

  it('handles empty disk predictions', () => {
    const dataWithoutPredictions = {
      ...mockData,
      diskPredictions: []
    }
    
    render(<CephClusterHealth data={dataWithoutPredictions} selectedDatacenter="DC1" />)
    expect(screen.getByText('infrastructure.storage.cephHealth.diskPredictions')).toBeInTheDocument()
  })

  it('handles empty bottlenecks', () => {
    const dataWithoutBottlenecks = {
      ...mockData,
      bottlenecks: []
    }
    
    render(<CephClusterHealth data={dataWithoutBottlenecks} selectedDatacenter="DC1" />)
    expect(screen.getByText('infrastructure.storage.cephHealth.bottlenecks')).toBeInTheDocument()
  })

  it('applies correct theme classes', () => {
    render(<CephClusterHealth data={mockData} selectedDatacenter="DC1" />)
    
    const dashboard = screen.getByText('infrastructure.storage.cephHealth.title').closest('div')
    expect(dashboard).toHaveClass('bg-white')
    expect(dashboard).not.toHaveClass('bg-gray-800')
  })

  it('displays critical disk predictions with warning color', () => {
    render(<CephClusterHealth data={mockData} selectedDatacenter="DC1" />)
    
    const failureProbability = screen.getByText('85%')
    expect(failureProbability).toHaveClass('text-red-600') // High failure probability should be red
  })

  it('shows bottleneck severity with appropriate styling', () => {
    render(<CephClusterHealth data={mockData} selectedDatacenter="DC1" />)
    
    const severityElement = screen.getByText('Medium')
    expect(severityElement).toHaveClass('text-yellow-600') // Medium severity should be yellow
  })
})
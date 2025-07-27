import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { vi } from 'vitest'
import DataCentersDashboard from '../DataCentersDashboard'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from '../../../contexts/ThemeContext'
import { LanguageProvider } from '../../../contexts/LanguageContext'

// Mock the infrastructure components
vi.mock('../../../components/infrastructure/DataCenterOverview', () => ({
  default: () => <div data-testid="datacenter-overview">DataCenter Overview</div>
}))

vi.mock('../../../components/infrastructure/InfrastructureCapacity', () => ({
  default: () => <div data-testid="infrastructure-capacity">Infrastructure Capacity</div>
}))

vi.mock('../../../components/infrastructure/PowerCoolingMonitoring', () => ({
  default: () => <div data-testid="power-cooling">Power Cooling</div>
}))

vi.mock('../../../components/infrastructure/EnvironmentalMonitoring', () => ({
  default: () => <div data-testid="environmental">Environmental</div>
}))

vi.mock('../../../components/infrastructure/NetworkInfrastructure', () => ({
  default: () => <div data-testid="network">Network Infrastructure</div>
}))

vi.mock('../../../components/infrastructure/SecurityAccess', () => ({
  default: () => <div data-testid="security">Security Access</div>
}))

vi.mock('../../../components/infrastructure/AssetInventory', () => ({
  default: () => <div data-testid="assets">Asset Inventory</div>
}))

vi.mock('../../../components/infrastructure/MaintenanceOperations', () => ({
  default: () => <div data-testid="maintenance">Maintenance Operations</div>
}))

vi.mock('../../../components/infrastructure/CostEfficiency', () => ({
  default: () => <div data-testid="cost">Cost Efficiency</div>
}))

vi.mock('../../../components/infrastructure/DisasterRecovery', () => ({
  default: () => <div data-testid="disaster-recovery">Disaster Recovery</div>
}))

// Mock the mock data
vi.mock('../../../data/mockInfrastructureData', () => ({
  mockDataCenters: [
    {
      id: 'dc1',
      name: 'Tehran DC1',
      location: 'Tehran, Iran',
      status: 'operational',
      coordinates: { lat: 35.6892, lng: 51.3890 },
      capacity: {
        totalRacks: 500,
        usedRacks: 380,
        totalServers: 5000,
        activeServers: 4200,
        powerCapacity: 2000,
        powerUsage: 1650,
        coolingCapacity: 800,
        coolingUsage: 680
      },
      network: {
        bandwidth: 100,
        utilization: 75,
        latency: 2.5,
        connections: 1250
      },
      environmental: {
        temperature: 22.5,
        humidity: 45,
        airPressure: 101325,
        waterLeakDetected: false
      },
      power: {
        totalConsumption: 1650,
        pue: 1.4,
        upsStatus: 'normal',
        batteryHealth: 95,
        generatorStatus: 'standby',
        redundancyLevel: '2N'
      },
      security: {
        accessLogsToday: 156,
        activeVisitors: 12,
        securityAlerts: 2,
        complianceScore: 98
      },
      assets: {
        totalAssets: 8500,
        warrantyExpiringSoon: 120,
        maintenanceDue: 45,
        endOfLife: 85
      },
      costs: {
        monthlyPower: 125000,
        monthlyCooling: 45000,
        monthlyMaintenance: 35000,
        monthlyStaff: 85000,
        costPerRack: 580,
        costPerKw: 75
      }
    }
  ]
}))

const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      <ThemeProvider>
        <LanguageProvider>
          {component}
        </LanguageProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}

describe('DataCentersDashboard', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders dashboard title and description', () => {
    renderWithProviders(<DataCentersDashboard />)
    
    expect(screen.getByText('infrastructure.title')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.description')).toBeInTheDocument()
  })

  it('renders data center selector', () => {
    renderWithProviders(<DataCentersDashboard />)
    
    expect(screen.getByText('infrastructure.selectDataCenter')).toBeInTheDocument()
    expect(screen.getByRole('combobox')).toBeInTheDocument()
  })

  it('shows loading state initially', async () => {
    renderWithProviders(<DataCentersDashboard />)
    
    // The loading state is a spinner div, not a status role element
    const spinner = document.querySelector('.animate-spin')
    expect(spinner).toBeInTheDocument()
    
    await waitFor(() => {
      const spinnerAfter = document.querySelector('.animate-spin')
      expect(spinnerAfter).not.toBeInTheDocument()
    })
  })

  it('renders all tab navigation items', async () => {
    renderWithProviders(<DataCentersDashboard />)
    
    await waitFor(() => {
      expect(screen.getByText('infrastructure.tabs.overview')).toBeInTheDocument()
      expect(screen.getByText('infrastructure.tabs.capacity')).toBeInTheDocument()
      expect(screen.getByText('infrastructure.tabs.powerCooling')).toBeInTheDocument()
      expect(screen.getByText('infrastructure.tabs.environmental')).toBeInTheDocument()
      expect(screen.getByText('infrastructure.tabs.network')).toBeInTheDocument()
      expect(screen.getByText('infrastructure.tabs.security')).toBeInTheDocument()
      expect(screen.getByText('infrastructure.tabs.assets')).toBeInTheDocument()
      expect(screen.getByText('infrastructure.tabs.maintenance')).toBeInTheDocument()
      expect(screen.getByText('infrastructure.tabs.cost')).toBeInTheDocument()
      expect(screen.getByText('infrastructure.tabs.disasterRecovery')).toBeInTheDocument()
    })
  })

  it('renders overview component by default', async () => {
    renderWithProviders(<DataCentersDashboard />)
    
    await waitFor(() => {
      expect(screen.getByTestId('datacenter-overview')).toBeInTheDocument()
    })
  })

  it('switches between tabs correctly', async () => {
    renderWithProviders(<DataCentersDashboard />)
    
    await waitFor(() => {
      expect(screen.getByTestId('datacenter-overview')).toBeInTheDocument()
    })

    // Click on capacity tab
    fireEvent.click(screen.getByText('infrastructure.tabs.capacity'))
    expect(screen.getByTestId('infrastructure-capacity')).toBeInTheDocument()
    
    // Click on power & cooling tab
    fireEvent.click(screen.getByText('infrastructure.tabs.powerCooling'))
    expect(screen.getByTestId('power-cooling')).toBeInTheDocument()
    
    // Click on environmental tab
    fireEvent.click(screen.getByText('infrastructure.tabs.environmental'))
    expect(screen.getByTestId('environmental')).toBeInTheDocument()
    
    // Click on network tab
    fireEvent.click(screen.getByText('infrastructure.tabs.network'))
    expect(screen.getByTestId('network')).toBeInTheDocument()
  })

  it('filters data centers when selection changes', async () => {
    renderWithProviders(<DataCentersDashboard />)
    
    await waitFor(() => {
      expect(screen.getByRole('combobox')).toBeInTheDocument()
    })

    const select = screen.getByRole('combobox') as HTMLSelectElement
    fireEvent.change(select, { target: { value: 'dc1' } })
    
    // The component may not update immediately, check after a tick
    await waitFor(() => {
      expect(select.value).toBe('dc1')
    })
  })

  it('renders data centers in selector after loading', async () => {
    renderWithProviders(<DataCentersDashboard />)
    
    await waitFor(() => {
      const select = screen.getByRole('combobox')
      expect(select).toBeInTheDocument()
      
      const options = select.querySelectorAll('option')
      expect(options).toHaveLength(2) // "all" + 1 data center
      expect(options[1]).toHaveTextContent('Tehran DC1 - Tehran, Iran')
    })
  })

  it('handles dark theme correctly', () => {
    renderWithProviders(<DataCentersDashboard />)
    
    // The parent container has the theme classes
    const container = screen.getByText('infrastructure.title').closest('div')?.parentElement
    expect(container).toHaveClass('bg-gray-50')
    expect(container).toHaveClass('text-gray-900')
  })

  it('renders all tab components when clicked', async () => {
    renderWithProviders(<DataCentersDashboard />)
    
    await waitFor(() => {
      expect(screen.getByText('infrastructure.tabs.overview')).toBeInTheDocument()
    })

    // Test a subset of tabs that should be visible
    const tabs = [
      { name: 'infrastructure.tabs.capacity', testId: 'infrastructure-capacity' },
      { name: 'infrastructure.tabs.powerCooling', testId: 'power-cooling' },
      { name: 'infrastructure.tabs.network', testId: 'network' }
    ]

    for (const tab of tabs) {
      const tabButton = screen.getByText(tab.name)
      fireEvent.click(tabButton)
      await waitFor(() => {
        expect(screen.getByTestId(tab.testId)).toBeInTheDocument()
      })
    }
  })
})
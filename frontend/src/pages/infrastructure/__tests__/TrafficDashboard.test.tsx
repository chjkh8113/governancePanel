import { render, screen, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import TrafficDashboard from '../TrafficDashboard'
import { LanguageProvider } from '../../../contexts/LanguageContext'
import { ThemeProvider } from '../../../contexts/ThemeContext'
import { ErrorProvider } from '../../../contexts/ErrorContext'

import { vi } from 'vitest'

// Mock i18n
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: {
      language: 'en',
      changeLanguage: vi.fn()
    }
  })
}))

// Mock chart.js
vi.mock('chart.js', () => ({
  Chart: {
    register: vi.fn()
  },
  CategoryScale: {},
  LinearScale: {},
  PointElement: {},
  LineElement: {},
  ArcElement: {},
  BarElement: {},
  Title: {},
  Tooltip: {},
  Legend: {}
}))

vi.mock('react-chartjs-2', () => ({
  Line: () => <div data-testid="line-chart">Line Chart</div>,
  Doughnut: () => <div data-testid="doughnut-chart">Doughnut Chart</div>,
  Bar: () => <div data-testid="bar-chart">Bar Chart</div>
}))

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <BrowserRouter>
    <ErrorProvider>
      <ThemeProvider>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </ThemeProvider>
    </ErrorProvider>
  </BrowserRouter>
)

describe('TrafficDashboard', () => {
  it('renders the traffic dashboard', async () => {
    render(
      <TestWrapper>
        <TrafficDashboard />
      </TestWrapper>
    )

    await waitFor(() => {
      expect(screen.getAllByText('traffic.title')).toHaveLength(2) // Breadcrumb + header
    })

    // Check if main sections are present
    expect(screen.getByText('traffic.description')).toBeInTheDocument()
    expect(screen.getByText('traffic.filters.title')).toBeInTheDocument()
  })

  it('renders filter controls', async () => {
    render(
      <TestWrapper>
        <TrafficDashboard />
      </TestWrapper>
    )

    await waitFor(() => {
      expect(screen.getByText('traffic.filters.datacenter')).toBeInTheDocument()
    })

    expect(screen.getByText('traffic.filters.trafficType')).toBeInTheDocument()
    expect(screen.getByText('traffic.filters.customerSegment')).toBeInTheDocument()
    expect(screen.getByText('traffic.filters.region')).toBeInTheDocument()
  })

  it('renders navigation tabs', async () => {
    render(
      <TestWrapper>
        <TrafficDashboard />
      </TestWrapper>
    )

    await waitFor(() => {
      expect(screen.getByText('traffic.tabs.overview')).toBeInTheDocument()
    })

    expect(screen.getByText('traffic.tabs.bandwidthCost')).toBeInTheDocument()
    expect(screen.getByText('traffic.tabs.customerProfiling')).toBeInTheDocument()
    expect(screen.getByText('traffic.tabs.capacityPlanning')).toBeInTheDocument()
  })

  it('displays executive traffic overview by default', async () => {
    render(
      <TestWrapper>
        <TrafficDashboard />
      </TestWrapper>
    )

    await waitFor(() => {
      expect(screen.getByText('traffic.overview.title')).toBeInTheDocument()
    })

    // Check for key metrics
    expect(screen.getByText('traffic.overview.totalBandwidth')).toBeInTheDocument()
    expect(screen.getByText('traffic.overview.internetTraffic')).toBeInTheDocument()
    expect(screen.getByText('traffic.overview.billing95th')).toBeInTheDocument()
  })

  it('handles responsive design classes', async () => {
    render(
      <TestWrapper>
        <TrafficDashboard />
      </TestWrapper>
    )

    const main = screen.getByRole('main')
    expect(main).toHaveClass('min-h-screen', 'p-6')
  })
})
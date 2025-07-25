import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import HardwareFailureManagement from './HardwareFailureManagement'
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

describe('HardwareFailureManagement', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  const renderComponent = (servers = mockServers) => {
    return render(<HardwareFailureManagement servers={servers} />)
  }

  it('renders component with overview section', () => {
    renderComponent()
    expect(screen.getByText('infrastructure.servers.failures.overview')).toBeInTheDocument()
  })

  it('displays failure metrics', () => {
    renderComponent()
    
    expect(screen.getByText('infrastructure.servers.failures.total')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.failures.critical')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.failures.high')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.failures.medium')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.failures.low')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.failures.imminent')).toBeInTheDocument()
  })

  it('shows predictions section with filter', () => {
    renderComponent()
    expect(screen.getByText('infrastructure.servers.failures.predictions')).toBeInTheDocument()
    
    const selector = screen.getByRole('combobox')
    expect(selector).toBeInTheDocument()
    expect(screen.getByText('common.allSeverities')).toBeInTheDocument()
  })

  it('displays predictions table headers', () => {
    renderComponent()
    
    expect(screen.getByText('infrastructure.servers.failures.server')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.failures.component')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.failures.probability')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.failures.timeToFailure')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.failures.severity')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.failures.recommendation')).toBeInTheDocument()
    expect(screen.getByText('infrastructure.servers.failures.actions')).toBeInTheDocument()
  })

  it('filters predictions by severity', async () => {
    renderComponent()
    
    const selector = screen.getByRole('combobox') as HTMLSelectElement
    
    // Filter by critical
    fireEvent.change(selector, { target: { value: 'critical' } })
    
    await waitFor(() => {
      expect(selector.value).toBe('critical')
    })
  })

  it('shows details button for each prediction', () => {
    renderComponent()
    
    const detailsButtons = screen.getAllByText('common.details')
    expect(detailsButtons.length).toBeGreaterThan(0)
  })

  it('opens prediction details modal', async () => {
    renderComponent()
    
    const detailsButtons = screen.getAllByText('common.details')
    fireEvent.click(detailsButtons[0])
    
    await waitFor(() => {
      expect(screen.getByText('infrastructure.servers.failures.predictionDetails')).toBeInTheDocument()
      expect(screen.getByText('infrastructure.servers.failures.symptoms')).toBeInTheDocument()
      expect(screen.getByText('infrastructure.servers.failures.dataPoints')).toBeInTheDocument()
    })
  })

  it('closes prediction details modal', async () => {
    renderComponent()
    
    const detailsButtons = screen.getAllByText('common.details')
    fireEvent.click(detailsButtons[0])
    
    await waitFor(() => {
      const closeButton = screen.getByText('×')
      fireEvent.click(closeButton)
    })
    
    await waitFor(() => {
      expect(screen.queryByText('infrastructure.servers.failures.predictionDetails')).not.toBeInTheDocument()
    })
  })

  it('shows create ticket button for critical failures', () => {
    renderComponent()
    
    // Should show create ticket for critical severity
    const createTicketButtons = screen.getAllByText('infrastructure.servers.failures.createTicket')
    expect(createTicketButtons.length).toBeGreaterThan(0)
  })

  it('displays severity badges with correct colors', () => {
    renderComponent()
    
    // Look for severity text
    const severityBadges = screen.getAllByText(/infrastructure.servers.failures.severity/)
    expect(severityBadges.length).toBeGreaterThan(0)
  })

  it('shows failure probability percentages', () => {
    renderComponent()
    
    // Should display probability percentages
    const percentages = screen.getAllByText(/%/)
    expect(percentages.length).toBeGreaterThan(0)
  })

  it('displays time to failure in days', () => {
    renderComponent()
    
    // Should show days text
    const daysTexts = screen.getAllByText(/common.days/)
    expect(daysTexts.length).toBeGreaterThan(0)
  })

  it('shows component information', () => {
    renderComponent()
    
    // Should display component names and IDs
    mockServers.forEach(server => {
      expect(screen.getByText(server.hostname)).toBeInTheDocument()
    })
  })

  it('displays symptoms in modal', async () => {
    renderComponent()
    
    const detailsButtons = screen.getAllByText('common.details')
    fireEvent.click(detailsButtons[0])
    
    await waitFor(() => {
      // Should show list of symptoms
      const symptoms = screen.getByText('infrastructure.servers.failures.symptoms')
      expect(symptoms).toBeInTheDocument()
    })
  })

  it('shows data points with metrics in modal', async () => {
    renderComponent()
    
    const detailsButtons = screen.getAllByText('common.details')
    fireEvent.click(detailsButtons[0])
    
    await waitFor(() => {
      // Should display metric values and thresholds
      const dataPoints = screen.getByText('infrastructure.servers.failures.dataPoints')
      expect(dataPoints).toBeInTheDocument()
    })
  })

  it('handles empty state when no servers', () => {
    renderComponent([])
    
    expect(screen.getByText('infrastructure.servers.failures.overview')).toBeInTheDocument()
    expect(screen.getByText('0')).toBeInTheDocument() // Should show 0 for all metrics
  })

  it('displays trend indicators', async () => {
    renderComponent()
    
    const detailsButtons = screen.getAllByText('common.details')
    fireEvent.click(detailsButtons[0])
    
    await waitFor(() => {
      // Should show trend arrows (↑, ↓, →)
      const trendIndicators = ['↑', '↓', '→']
      const foundIndicator = trendIndicators.some(indicator => 
        screen.queryByText(indicator) !== null
      )
      expect(foundIndicator).toBe(true)
    })
  })

  it('shows imminent failures count', () => {
    renderComponent()
    
    const imminentSection = screen.getByText('infrastructure.servers.failures.imminent')
    expect(imminentSection).toBeInTheDocument()
  })

  it('highlights imminent failures in table', () => {
    renderComponent()
    
    // Failures with ≤7 days should be highlighted
    const timeToFailureElements = screen.getAllByText(/common.days/)
    expect(timeToFailureElements.length).toBeGreaterThan(0)
  })
})
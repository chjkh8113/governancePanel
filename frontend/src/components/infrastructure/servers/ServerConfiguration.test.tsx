import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import ServerConfiguration from './ServerConfiguration'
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

describe('ServerConfiguration', () => {
  const renderComponent = (servers = mockServers) => {
    return render(<ServerConfiguration servers={servers} />)
  }

  it('renders component with title', () => {
    renderComponent()
    expect(screen.getByText('infrastructure.servers.configuration.title')).toBeInTheDocument()
  })

  it('displays server configuration cards', () => {
    renderComponent()
    
    mockServers.forEach(server => {
      expect(screen.getByText(server.hostname)).toBeInTheDocument()
      expect(screen.getByText(`${server.specifications.cpu.cores} Cores @ ${server.specifications.cpu.speed}GHz`)).toBeInTheDocument()
      expect(screen.getByText(`${server.specifications.memory.total}GB RAM`)).toBeInTheDocument()
    })
  })

  it('shows view details button for each server', () => {
    renderComponent()
    const viewButtons = screen.getAllByText('common.viewDetails')
    expect(viewButtons).toHaveLength(mockServers.length)
  })

  it('opens and closes details modal', async () => {
    renderComponent()
    
    // Click first view details button
    const viewButtons = screen.getAllByText('common.viewDetails')
    fireEvent.click(viewButtons[0])
    
    await waitFor(() => {
      expect(screen.getByText('infrastructure.servers.configuration.details')).toBeInTheDocument()
    })
    
    // Close modal
    const closeButton = screen.getByText('×')
    fireEvent.click(closeButton)
    
    await waitFor(() => {
      expect(screen.queryByText('infrastructure.servers.configuration.details')).not.toBeInTheDocument()
    })
  })

  it('displays hardware specifications in modal', async () => {
    renderComponent()
    
    const viewButtons = screen.getAllByText('common.viewDetails')
    fireEvent.click(viewButtons[0])
    
    await waitFor(() => {
      expect(screen.getByText('infrastructure.servers.configuration.hardware')).toBeInTheDocument()
      expect(screen.getByText('infrastructure.servers.configuration.bios')).toBeInTheDocument()
      expect(screen.getByText('infrastructure.servers.configuration.networkInterfaces')).toBeInTheDocument()
    })
  })

  it('shows compare servers functionality', () => {
    renderComponent()
    expect(screen.getByText('infrastructure.servers.configuration.compareServers')).toBeInTheDocument()
  })

  it('allows selecting servers for comparison', async () => {
    renderComponent()
    
    // Open first server details
    const viewButtons = screen.getAllByText('common.viewDetails')
    fireEvent.click(viewButtons[0])
    
    await waitFor(() => {
      const compareCheckbox = screen.getByRole('checkbox')
      expect(compareCheckbox).toBeInTheDocument()
      
      // Check the checkbox
      fireEvent.click(compareCheckbox)
      expect(compareCheckbox).toBeChecked()
    })
  })

  it('displays configuration history', async () => {
    renderComponent()
    
    const viewButtons = screen.getAllByText('common.viewDetails')
    fireEvent.click(viewButtons[0])
    
    await waitFor(() => {
      expect(screen.getByText('infrastructure.servers.configuration.history')).toBeInTheDocument()
      // Should show history items
      const historyItems = screen.getAllByText(/infrastructure.servers.configuration.changeTypes/)
      expect(historyItems.length).toBeGreaterThan(0)
    })
  })

  it('shows status badges correctly', async () => {
    renderComponent()
    
    const viewButtons = screen.getAllByText('common.viewDetails')
    fireEvent.click(viewButtons[0])
    
    await waitFor(() => {
      // Check for status badges in history
      expect(screen.getByText('common.status.applied')).toBeInTheDocument()
    })
  })

  it('renders empty state when no servers', () => {
    renderComponent([])
    expect(screen.getByText('infrastructure.servers.configuration.title')).toBeInTheDocument()
    expect(screen.queryByText('common.viewDetails')).not.toBeInTheDocument()
  })

  it('handles comparison view', async () => {
    renderComponent()
    
    // Select two servers for comparison
    const viewButtons = screen.getAllByText('common.viewDetails')
    
    // Open first server
    fireEvent.click(viewButtons[0])
    await waitFor(() => {
      const checkbox = screen.getByRole('checkbox')
      fireEvent.click(checkbox)
    })
    
    // Close modal
    fireEvent.click(screen.getByText('×'))
    
    // Open second server
    fireEvent.click(viewButtons[1])
    await waitFor(() => {
      const checkboxes = screen.getAllByRole('checkbox')
      fireEvent.click(checkboxes[checkboxes.length - 1])
    })
  })

  it('displays BIOS information correctly', async () => {
    renderComponent()
    
    const viewButtons = screen.getAllByText('common.viewDetails')
    fireEvent.click(viewButtons[0])
    
    await waitFor(() => {
      const server = mockServers[0]
      expect(screen.getByText(server.specifications.bios.vendor)).toBeInTheDocument()
      expect(screen.getByText(server.specifications.bios.version)).toBeInTheDocument()
    })
  })
})
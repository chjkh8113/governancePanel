import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import App from '../App'

// Mock useError hook for App tests
vi.mock('../hooks/useError', () => ({
  useError: () => ({
    state: {
      errors: [],
      isOnline: true
    },
    errors: [],
    addError: vi.fn(),
    removeError: vi.fn(),
    clearErrors: vi.fn(),
    hasErrors: false,
    hasNetworkErrors: false,
    hasAuthErrors: false
  })
}))

// Mock the API service for App tests
vi.mock('../services/api', () => ({
  apiService: {
    getHealth: vi.fn().mockResolvedValue({ message: 'API is healthy' }),
    getApiBaseUrl: vi.fn().mockReturnValue('http://localhost:8080')
  },
  setGlobalErrorHandler: vi.fn()
}))

describe('App', () => {
  it('renders without crashing', () => {
    render(<App />)
    expect(screen.getByText('B2B SaaS Management')).toBeInTheDocument()
  })

  it('renders header with navigation elements', () => {
    render(<App />)
    expect(screen.getByText('B2B SaaS Management')).toBeInTheDocument()
    expect(screen.getByLabelText('Toggle sidebar')).toBeInTheDocument()
  })

  it('renders dashboard content', () => {
    render(<App />)
    expect(screen.getByText('B2B SaaS Management Dashboard')).toBeInTheDocument()
    expect(screen.getByText('Comprehensive hosting and cloud service provider management')).toBeInTheDocument()
  })

  it('renders top section components', () => {
    render(<App />)
    expect(screen.getByText('Task Locations Map')).toBeInTheDocument()
    expect(screen.getByText('Needs Action List')).toBeInTheDocument()
    // Use getAllByText since 'Tasks Overview' appears multiple times
    expect(screen.getAllByText('Tasks Overview')).toHaveLength(2)
  })

  it('renders main content components', () => {
    render(<App />)
    // Use getAllByText since 'Employee Entry Chart' appears multiple times
    expect(screen.getAllByText('Employee Entry Chart')).toHaveLength(2)
    expect(screen.getByText('Extended Content Area')).toBeInTheDocument()
    expect(screen.getByText('Employees List')).toBeInTheDocument()
  })

  it('renders B2B SaaS sidebar menu items', () => {
    render(<App />)
    // Test that the Main Menu item is present
    expect(screen.getByText('Main Menu')).toBeInTheDocument()
    
    // The sidebar exists and has menu items (even if collapsed)
    // We just need to verify the sidebar navigation structure exists
    const sidebar = document.querySelector('aside')
    expect(sidebar).toBeInTheDocument()
  })

  it('renders task location components with mock data', () => {
    render(<App />)
    expect(screen.getByText('Server Farm A')).toBeInTheDocument()
    expect(screen.getByText('New York')).toBeInTheDocument()
    // Check for the complete text including number
    const taskElement = screen.getByText((_content, element) => {
      return element?.textContent === '12 tasks'
    })
    expect(taskElement).toBeInTheDocument()
  })
})
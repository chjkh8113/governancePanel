import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from '../App'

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
    expect(screen.getByText('Tasks Overview')).toBeInTheDocument()
  })

  it('renders main content components', () => {
    render(<App />)
    expect(screen.getByText('Employee Entry Chart')).toBeInTheDocument()
    expect(screen.getByText('Extended Content Area')).toBeInTheDocument()
    expect(screen.getByText('Employees List')).toBeInTheDocument()
  })

  it('renders B2B SaaS sidebar menu items', () => {
    render(<App />)
    expect(screen.getByText('Server Management')).toBeInTheDocument()
    expect(screen.getByText('Billing & Payments')).toBeInTheDocument()
    expect(screen.getByText('Support Tickets')).toBeInTheDocument()
    expect(screen.getByText('Security & Compliance')).toBeInTheDocument()
    expect(screen.getByText('Reports & Analytics')).toBeInTheDocument()
  })

  it('renders task location components with mock data', () => {
    render(<App />)
    expect(screen.getByText('Server Farm A')).toBeInTheDocument()
    expect(screen.getByText('New York')).toBeInTheDocument()
    expect(screen.getByText('12 tasks')).toBeInTheDocument()
  })
})
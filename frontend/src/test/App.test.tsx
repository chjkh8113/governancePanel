import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from '../App'

describe('App', () => {
  it('renders without crashing', () => {
    render(<App />)
    expect(screen.getByText('Business Manager')).toBeInTheDocument()
  })

  it('renders header with navigation elements', () => {
    render(<App />)
    expect(screen.getByText('Business Manager')).toBeInTheDocument()
    expect(screen.getByLabelText('Toggle sidebar')).toBeInTheDocument()
  })

  it('renders dashboard content', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: 'Dashboard' })).toBeInTheDocument()
    expect(screen.getByText('Welcome to your business management platform')).toBeInTheDocument()
  })

  it('renders business metrics widgets', () => {
    render(<App />)
    expect(screen.getByText('System Status')).toBeInTheDocument()
    expect(screen.getByText('Active Users')).toBeInTheDocument()
    expect(screen.getByText('Pending Tasks')).toBeInTheDocument()
    expect(screen.getByText('Revenue')).toBeInTheDocument()
  })
})
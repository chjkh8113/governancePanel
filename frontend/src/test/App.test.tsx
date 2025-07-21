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
    expect(screen.getByRole('heading', { name: 'Business Dashboard' })).toBeInTheDocument()
    expect(screen.getByText('Welcome to your business management platform')).toBeInTheDocument()
  })

  it('renders metrics overview component', () => {
    render(<App />)
    expect(screen.getByText('Key Performance Metrics')).toBeInTheDocument()
    expect(screen.getByText('Monthly Revenue')).toBeInTheDocument()
    expect(screen.getByText('Active Services')).toBeInTheDocument()
    expect(screen.getByText('Top Paying Clients')).toBeInTheDocument()
    expect(screen.getByText('Growth Percentage')).toBeInTheDocument()
  })

  it('renders business performance cards with values', () => {
    render(<App />)
    expect(screen.getByText('$45,230')).toBeInTheDocument()
    expect(screen.getByText('127')).toBeInTheDocument()
    expect(screen.getAllByText('24')).toHaveLength(2) // One from MetricsOverview, one from Active Users
    expect(screen.getByText('18.7%')).toBeInTheDocument()
  })

  it('renders business metrics widgets', () => {
    render(<App />)
    expect(screen.getByText('System Status')).toBeInTheDocument()
    expect(screen.getByText('Active Users')).toBeInTheDocument()
    expect(screen.getByText('Pending Tasks')).toBeInTheDocument()
    expect(screen.getByText('Revenue')).toBeInTheDocument()
  })

  it('renders revenue chart component', () => {
    render(<App />)
    expect(screen.getByText('Revenue Analytics')).toBeInTheDocument()
    expect(screen.getByText('Track revenue trends with comparative analysis')).toBeInTheDocument()
  })
})
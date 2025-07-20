import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from '../App'

describe('App', () => {
  it('renders without crashing', () => {
    render(<App />)
    expect(screen.getByText('Business Dashboard')).toBeInTheDocument()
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
    expect(screen.getByText('24')).toBeInTheDocument()
    expect(screen.getByText('18.7%')).toBeInTheDocument()
  })
})
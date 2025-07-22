import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { ErrorBoundary, ApplicationErrorBoundary, PageErrorBoundary, SectionErrorBoundary } from '../ErrorBoundary'

// Mock console.error to avoid noise in test output
const originalConsoleError = console.error
beforeEach(() => {
  console.error = vi.fn()
  vi.useFakeTimers()
})

afterEach(() => {
  console.error = originalConsoleError
  vi.useRealTimers()
})

// Component that throws an error for testing
const ThrowError = ({ shouldThrow = true, error = new Error('Test error') }: { shouldThrow?: boolean; error?: Error }) => {
  if (shouldThrow) {
    throw error
  }
  return <div>No error</div>
}

describe('ErrorBoundary', () => {
  it('renders children when there is no error', () => {
    render(
      <ErrorBoundary>
        <div>Test content</div>
      </ErrorBoundary>
    )
    
    expect(screen.getByText('Test content')).toBeInTheDocument()
  })

  it('displays error UI when child component throws', () => {
    render(
      <ErrorBoundary>
        <ThrowError />
      </ErrorBoundary>
    )
    
    expect(screen.getByText('Component Error')).toBeInTheDocument()
    expect(screen.getByText('A component on this page encountered an error.')).toBeInTheDocument()
  })

  it('calls onError callback when error occurs', () => {
    const mockOnError = vi.fn()
    
    render(
      <ErrorBoundary onError={mockOnError}>
        <ThrowError />
      </ErrorBoundary>
    )
    
    expect(mockOnError).toHaveBeenCalledWith(
      expect.any(Error),
      expect.objectContaining({
        componentStack: expect.any(String)
      })
    )
  })

  it('displays retry button and handles retry click', async () => {
    const { rerender } = render(
      <ErrorBoundary>
        <ThrowError shouldThrow={true} />
      </ErrorBoundary>
    )
    
    expect(screen.getByText('Try Again')).toBeInTheDocument()
    
    // Click retry button
    fireEvent.click(screen.getByText('Try Again'))
    
    // Fast-forward timers to simulate delay
    vi.advanceTimersByTime(1000)
    
    // Rerender with no error after delay
    rerender(
      <ErrorBoundary>
        <ThrowError shouldThrow={false} />
      </ErrorBoundary>
    )
    
    expect(screen.getByText('No error')).toBeInTheDocument()
  })

  it('displays custom fallback when provided', () => {
    const customFallback = <div>Custom error message</div>
    
    render(
      <ErrorBoundary fallback={customFallback}>
        <ThrowError />
      </ErrorBoundary>
    )
    
    expect(screen.getByText('Custom error message')).toBeInTheDocument()
  })

  it('shows different error messages for different levels', () => {
    const { rerender } = render(
      <ErrorBoundary level="application">
        <ThrowError />
      </ErrorBoundary>
    )
    
    expect(screen.getByText('Application Error')).toBeInTheDocument()
    
    rerender(
      <ErrorBoundary level="page">
        <ThrowError />
      </ErrorBoundary>
    )
    
    expect(screen.getByText('Page Error')).toBeInTheDocument()
    
    rerender(
      <ErrorBoundary level="section">
        <ThrowError />
      </ErrorBoundary>
    )
    
    expect(screen.getByText('Section Error')).toBeInTheDocument()
  })

  it('limits retry attempts', async () => {
    render(
      <ErrorBoundary>
        <ThrowError />
      </ErrorBoundary>
    )
    
    const retryButton = screen.getByText('Try Again')
    
    // Click retry multiple times
    fireEvent.click(retryButton)
    vi.advanceTimersByTime(1000)
    
    const retryButton2 = screen.getByText(/Try Again \(1\/3\)/)
    fireEvent.click(retryButton2)
    vi.advanceTimersByTime(2000)
    
    const retryButton3 = screen.getByText(/Try Again \(2\/3\)/)
    fireEvent.click(retryButton3)
    vi.advanceTimersByTime(4000)
    
    const retryButton4 = screen.getByText(/Try Again \(3\/3\)/)
    fireEvent.click(retryButton4)
    
    // Should show max retries message
    expect(screen.getByText('Maximum retry attempts reached. Please refresh the page or contact support.')).toBeInTheDocument()
  })

  it('displays error details in development', () => {
    const originalEnv = process.env.NODE_ENV
    process.env.NODE_ENV = 'development'
    
    render(
      <ErrorBoundary>
        <ThrowError error={new Error('Detailed test error')} />
      </ErrorBoundary>
    )
    
    expect(screen.getByText('Error: Detailed test error')).toBeInTheDocument()
    
    process.env.NODE_ENV = originalEnv
  })

  it('shows report error button', () => {
    render(
      <ErrorBoundary>
        <ThrowError />
      </ErrorBoundary>
    )
    
    expect(screen.getByText('Report Issue')).toBeInTheDocument()
  })

  it('shows navigation button for page-level errors', () => {
    render(
      <ErrorBoundary level="page" showNavigation={true}>
        <ThrowError />
      </ErrorBoundary>
    )
    
    expect(screen.getByText('Go to Homepage')).toBeInTheDocument()
  })
})

describe('Wrapper Components', () => {
  it('ApplicationErrorBoundary uses application level', () => {
    render(
      <ApplicationErrorBoundary>
        <ThrowError />
      </ApplicationErrorBoundary>
    )
    
    expect(screen.getByText('Application Error')).toBeInTheDocument()
  })

  it('PageErrorBoundary uses page level', () => {
    render(
      <PageErrorBoundary>
        <ThrowError />
      </PageErrorBoundary>
    )
    
    expect(screen.getByText('Page Error')).toBeInTheDocument()
  })

  it('SectionErrorBoundary uses section level', () => {
    render(
      <SectionErrorBoundary>
        <ThrowError />
      </SectionErrorBoundary>
    )
    
    expect(screen.getByText('Section Error')).toBeInTheDocument()
  })
})
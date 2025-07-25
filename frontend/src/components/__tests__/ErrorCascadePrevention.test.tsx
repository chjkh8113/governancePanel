import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { PageErrorBoundary } from '../ErrorBoundary'

// Mock console.error to avoid noise in test output
const originalConsoleError = console.error
beforeEach(() => {
  console.error = vi.fn()
})

afterEach(() => {
  console.error = originalConsoleError
})

// Component that throws an error
const CrashingComponent = () => {
  throw new Error('Component crashed!')
}

// Working component
const WorkingComponent = () => {
  return <div>This component is working fine</div>
}

// Test app with multiple routes
const TestApp = () => {
  return (
    <BrowserRouter>
      <div>
        <nav>
          <Link to="/working">Working Page</Link>
          <Link to="/crashing">Crashing Page</Link>
        </nav>
        <Routes>
          <Route path="/" element={<div>Home Page</div>} />
          <Route path="/working" element={
            <PageErrorBoundary>
              <WorkingComponent />
            </PageErrorBoundary>
          } />
          <Route path="/crashing" element={
            <PageErrorBoundary>
              <CrashingComponent />
            </PageErrorBoundary>
          } />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

describe('Error Cascade Prevention', () => {
  it('prevents errors from cascading between pages', async () => {
    render(<TestApp />)
    
    // Navigate to working page first
    fireEvent.click(screen.getByText('Working Page'))
    await waitFor(() => {
      expect(screen.getByText('This component is working fine')).toBeInTheDocument()
    })
    
    // Navigate to crashing page
    fireEvent.click(screen.getByText('Crashing Page'))
    await waitFor(() => {
      expect(screen.getByText('Page Error')).toBeInTheDocument()
    })
    expect(screen.getByText('This page encountered an error. Other parts of the application should still work normally.')).toBeInTheDocument()
    
    // Navigate back to working page - it should still work
    fireEvent.click(screen.getAllByText('Working Page')[0])
    await waitFor(() => {
      expect(screen.getByText('This component is working fine')).toBeInTheDocument()
    })
    expect(screen.queryByText('Page Error')).not.toBeInTheDocument()
  })

  it('allows navigation away from error page', async () => {
    render(<TestApp />)
    
    // Navigate to crashing page
    fireEvent.click(screen.getByText('Crashing Page'))
    await waitFor(() => {
      expect(screen.getByText('Page Error')).toBeInTheDocument()
    })
    
    // Should show navigation button
    const homeButton = screen.getByText('Go to Homepage')
    expect(homeButton).toBeInTheDocument()
    
    // Can also navigate using the nav links
    fireEvent.click(screen.getAllByText('Working Page')[0])
    await waitFor(() => {
      expect(screen.getByText('This component is working fine')).toBeInTheDocument()
    })
  })

  it('isolates errors to individual components', () => {
    const TestComponentApp = () => {
      const [showCrashing, setShowCrashing] = React.useState(false)
      
      return (
        <div>
          <button onClick={() => setShowCrashing(!showCrashing)}>
            Toggle Crashing Component
          </button>
          
          <PageErrorBoundary>
            <WorkingComponent />
          </PageErrorBoundary>
          
          {showCrashing && (
            <PageErrorBoundary>
              <CrashingComponent />
            </PageErrorBoundary>
          )}
          
          <PageErrorBoundary>
            <div>Another working component</div>
          </PageErrorBoundary>
        </div>
      )
    }
    
    render(<TestComponentApp />)
    
    // All components work initially
    expect(screen.getByText('This component is working fine')).toBeInTheDocument()
    expect(screen.getByText('Another working component')).toBeInTheDocument()
    
    // Show crashing component
    fireEvent.click(screen.getByText('Toggle Crashing Component'))
    
    // Error should be contained
    expect(screen.getByText('Page Error')).toBeInTheDocument()
    expect(screen.getByText('This component is working fine')).toBeInTheDocument()
    expect(screen.getByText('Another working component')).toBeInTheDocument()
  })

  it('recovers from errors after retry', () => {
    let shouldCrash = true
    
    const ConditionalCrashingComponent = () => {
      if (shouldCrash) {
        throw new Error('Conditional crash!')
      }
      return <div>Component recovered!</div>
    }
    
    const { rerender } = render(
      <PageErrorBoundary>
        <ConditionalCrashingComponent />
      </PageErrorBoundary>
    )
    
    // Initially shows error
    expect(screen.getByText('Page Error')).toBeInTheDocument()
    
    // Fix the issue
    shouldCrash = false
    
    // Click retry
    fireEvent.click(screen.getByText('Try Again'))
    
    // Wait for retry delay
    vi.useFakeTimers()
    vi.advanceTimersByTime(1000)
    vi.useRealTimers()
    
    // Rerender after fixing
    rerender(
      <PageErrorBoundary>
        <ConditionalCrashingComponent />
      </PageErrorBoundary>
    )
    
    // Should show recovered component
    expect(screen.getByText('Component recovered!')).toBeInTheDocument()
    expect(screen.queryByText('Page Error')).not.toBeInTheDocument()
  })
})
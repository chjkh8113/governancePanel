import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { 
  LoadingState, 
  ErrorState, 
  EmptyState, 
  NetworkStatus,
  Skeleton,
  SkeletonGroup
} from '../ErrorStates'
import { Search, AlertTriangle } from 'lucide-react'

describe('LoadingState', () => {
  it('renders loading state with default message', () => {
    render(<LoadingState />)
    
    expect(screen.getByText('Loading...')).toBeInTheDocument()
  })

  it('renders custom loading message', () => {
    render(<LoadingState message="Custom loading message" />)
    
    expect(screen.getByText('Custom loading message')).toBeInTheDocument()
  })

  it('shows progress bar when progress is provided', () => {
    const { container } = render(<LoadingState progress={50} />)
    
    const progressBar = container.querySelector('[style*="width: 50%"]')
    expect(progressBar).toBeInTheDocument()
  })

  it('hides spinner when showSpinner is false', () => {
    const { container } = render(<LoadingState showSpinner={false} />)
    
    const spinner = container.querySelector('.animate-spin')
    expect(spinner).not.toBeInTheDocument()
  })
})

describe('ErrorState', () => {
  it('renders generic error state', () => {
    render(<ErrorState message="Test error message" />)
    
    expect(screen.getByText('Something went wrong')).toBeInTheDocument()
    expect(screen.getByText('Test error message')).toBeInTheDocument()
  })

  it('renders network error state', () => {
    render(<ErrorState message="Network error" type="network" />)
    
    expect(screen.getByText('Connection Problem')).toBeInTheDocument()
  })

  it('renders auth error state', () => {
    render(<ErrorState message="Access denied" type="auth" />)
    
    expect(screen.getByText('Access Required')).toBeInTheDocument()
  })

  it('renders server error state', () => {
    render(<ErrorState message="Server error" type="server" />)
    
    expect(screen.getByText('Server Error')).toBeInTheDocument()
  })

  it('renders validation error state', () => {
    render(<ErrorState message="Validation error" type="validation" />)
    
    expect(screen.getByText('Invalid Input')).toBeInTheDocument()
  })

  it('renders not found error state', () => {
    render(<ErrorState message="Not found" type="notfound" />)
    
    expect(screen.getByText('Not Found')).toBeInTheDocument()
  })

  it('shows retry button and calls onRetry', () => {
    const mockOnRetry = vi.fn()
    render(
      <ErrorState 
        message="Test error" 
        onRetry={mockOnRetry}
        showRetryButton={true}
      />
    )
    
    const retryButton = screen.getByText('Try Again')
    fireEvent.click(retryButton)
    
    expect(mockOnRetry).toHaveBeenCalledTimes(1)
  })

  it('shows home button and calls onNavigateHome', () => {
    const mockOnNavigateHome = vi.fn()
    render(
      <ErrorState 
        message="Test error" 
        onNavigateHome={mockOnNavigateHome}
        showHomeButton={true}
      />
    )
    
    const homeButton = screen.getByText('Go to Homepage')
    fireEvent.click(homeButton)
    
    expect(mockOnNavigateHome).toHaveBeenCalledTimes(1)
  })

  it('uses custom retry label', () => {
    render(
      <ErrorState 
        message="Test error" 
        onRetry={vi.fn()}
        retryLabel="Custom Retry"
      />
    )
    
    expect(screen.getByText('Custom Retry')).toBeInTheDocument()
  })

  it('uses custom title', () => {
    render(<ErrorState message="Test error" title="Custom Title" />)
    
    expect(screen.getByText('Custom Title')).toBeInTheDocument()
  })

  it('hides retry button when showRetryButton is false', () => {
    render(
      <ErrorState 
        message="Test error" 
        onRetry={vi.fn()}
        showRetryButton={false}
      />
    )
    
    expect(screen.queryByText('Try Again')).not.toBeInTheDocument()
  })
})

describe('EmptyState', () => {
  it('renders empty state with default content', () => {
    render(<EmptyState />)
    
    expect(screen.getByText('No Data Available')).toBeInTheDocument()
    expect(screen.getByText('There\'s nothing to display right now.')).toBeInTheDocument()
  })

  it('renders custom title and message', () => {
    render(
      <EmptyState 
        title="Custom Empty Title" 
        message="Custom empty message" 
      />
    )
    
    expect(screen.getByText('Custom Empty Title')).toBeInTheDocument()
    expect(screen.getByText('Custom empty message')).toBeInTheDocument()
  })

  it('shows action button and calls onAction', () => {
    const mockOnAction = vi.fn()
    render(
      <EmptyState 
        actionLabel="Custom Action" 
        onAction={mockOnAction}
      />
    )
    
    const actionButton = screen.getByText('Custom Action')
    fireEvent.click(actionButton)
    
    expect(mockOnAction).toHaveBeenCalledTimes(1)
  })

  it('renders custom icon', () => {
    const customIcon = <AlertTriangle data-testid="custom-icon" />
    render(<EmptyState icon={customIcon} />)
    
    expect(screen.getByTestId('custom-icon')).toBeInTheDocument()
  })
})

describe('NetworkStatus', () => {
  it('renders online status', () => {
    render(<NetworkStatus isOnline={true} />)
    
    expect(screen.getByText('Online')).toBeInTheDocument()
  })

  it('renders offline status', () => {
    render(<NetworkStatus isOnline={false} />)
    
    expect(screen.getByText('Offline')).toBeInTheDocument()
  })

  it('shows time since last check', () => {
    const fiveMinutesAgo = Date.now() - (5 * 60 * 1000)
    render(<NetworkStatus isOnline={true} lastCheck={fiveMinutesAgo} />)
    
    expect(screen.getByText('5m ago')).toBeInTheDocument()
  })

  it('shows refresh button and calls onRefresh', () => {
    const mockOnRefresh = vi.fn()
    render(<NetworkStatus isOnline={true} onRefresh={mockOnRefresh} />)
    
    const refreshButton = screen.getByTitle('Refresh connection status')
    fireEvent.click(refreshButton)
    
    expect(mockOnRefresh).toHaveBeenCalledTimes(1)
  })
})

describe('Skeleton', () => {
  it('renders skeleton with default props', () => {
    const { container } = render(<Skeleton />)
    
    const skeleton = container.querySelector('.bg-gray-200.animate-pulse')
    expect(skeleton).toBeInTheDocument()
  })

  it('applies custom width and height', () => {
    const { container } = render(<Skeleton width="200px" height="50px" />)
    
    const skeleton = container.querySelector('[style*="width: 200px"][style*="height: 50px"]')
    expect(skeleton).toBeInTheDocument()
  })

  it('applies circular variant', () => {
    const { container } = render(<Skeleton variant="circular" />)
    
    const skeleton = container.querySelector('.rounded-full')
    expect(skeleton).toBeInTheDocument()
  })

  it('applies custom className', () => {
    const { container } = render(<Skeleton className="custom-class" />)
    
    const skeleton = container.querySelector('.custom-class')
    expect(skeleton).toBeInTheDocument()
  })
})

describe('SkeletonGroup', () => {
  it('renders card skeleton', () => {
    const { container } = render(<SkeletonGroup.Card />)
    
    const cardElements = container.querySelectorAll('.bg-gray-200')
    expect(cardElements.length).toBeGreaterThan(0)
  })

  it('renders list skeleton with custom item count', () => {
    const { container } = render(<SkeletonGroup.List items={5} />)
    
    const listItems = container.querySelectorAll('.flex.items-center.space-x-3')
    expect(listItems).toHaveLength(5)
  })

  it('renders table skeleton with custom dimensions', () => {
    const { container } = render(<SkeletonGroup.Table rows={3} columns={4} />)
    
    const tableRows = container.querySelectorAll('.flex.space-x-4')
    expect(tableRows).toHaveLength(4) // 3 data rows + 1 header row
  })
})
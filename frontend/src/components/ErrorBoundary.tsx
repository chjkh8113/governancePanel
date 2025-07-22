import React, { Component, ReactNode } from 'react'
import { AlertTriangle, RefreshCw, Home, Bug } from 'lucide-react'

interface Props {
  children: ReactNode
  fallback?: ReactNode
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void
  showRetry?: boolean
  showNavigation?: boolean
  level?: 'application' | 'page' | 'section' | 'component'
}

interface State {
  hasError: boolean
  error: Error | null
  errorInfo: React.ErrorInfo | null
  retryCount: number
}

export class ErrorBoundary extends Component<Props, State> {
  private retryTimeouts: NodeJS.Timeout[] = []

  constructor(props: Props) {
    super(props)
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      retryCount: 0
    }
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return {
      hasError: true,
      error
    }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    this.setState({
      error,
      errorInfo
    })

    // Call custom error handler
    this.props.onError?.(error, errorInfo)

    // Log error for development
    if (process.env.NODE_ENV === 'development') {
      console.group('🚨 Error Boundary Caught Error')
      console.error('Error:', error)
      console.error('Error Info:', errorInfo)
      console.error('Component Stack:', errorInfo.componentStack)
      console.groupEnd()
    }
  }

  componentWillUnmount() {
    // Clean up retry timeouts
    this.retryTimeouts.forEach(timeout => clearTimeout(timeout))
  }

  handleRetry = () => {
    const { retryCount } = this.state
    const maxRetries = 3
    
    if (retryCount >= maxRetries) {
      console.warn('Max retries exceeded')
      return
    }

    // Exponential backoff for retries
    const delay = Math.pow(2, retryCount) * 1000 // 1s, 2s, 4s
    
    const timeoutId = setTimeout(() => {
      this.setState(prevState => ({
        hasError: false,
        error: null,
        errorInfo: null,
        retryCount: prevState.retryCount + 1
      }))
    }, delay)

    this.retryTimeouts.push(timeoutId)
  }

  handleNavigateHome = () => {
    window.location.href = '/'
  }

  handleReportError = () => {
    const { error, errorInfo } = this.state
    const errorReport = {
      error: error?.toString(),
      stack: error?.stack,
      componentStack: errorInfo?.componentStack,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      url: window.location.href
    }

    // In production, send to error reporting service
    if (process.env.NODE_ENV === 'production') {
      // TODO: Send to error reporting service (Sentry, LogRocket, etc.)
      console.log('Error report:', errorReport)
    } else {
      // Development: copy to clipboard
      navigator.clipboard?.writeText(JSON.stringify(errorReport, null, 2))
        .then(() => alert('Error details copied to clipboard'))
        .catch(() => console.log('Error report:', errorReport))
    }
  }

  getErrorLevelMessage(): { title: string; description: string } {
    const { level = 'component' } = this.props

    switch (level) {
      case 'application':
        return {
          title: 'Application Error',
          description: 'Something went wrong with the application. We\'re working to fix this issue.'
        }
      case 'page':
        return {
          title: 'Page Error',
          description: 'This page encountered an error. Other parts of the application should still work normally.'
        }
      case 'section':
        return {
          title: 'Section Error',
          description: 'This section failed to load. Other content on this page should still be available.'
        }
      default:
        return {
          title: 'Component Error',
          description: 'A component on this page encountered an error.'
        }
    }
  }

  render() {
    if (this.state.hasError) {
      // Use custom fallback if provided
      if (this.props.fallback) {
        return this.props.fallback
      }

      const { error, retryCount } = this.state
      const { showRetry = true, showNavigation = true, level = 'component' } = this.props
      const { title, description } = this.getErrorLevelMessage()
      const maxRetries = 3

      return (
        <div className="min-h-[400px] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-bg-primary border border-red-200 rounded-lg shadow-sm p-6 text-center">
            {/* Error Icon */}
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-red-100 rounded-full">
                <AlertTriangle className="w-8 h-8 text-red-600" />
              </div>
            </div>

            {/* Error Message */}
            <h2 className="text-lg font-semibold text-text-primary mb-2">
              {title}
            </h2>
            <p className="text-text-secondary mb-4">
              {description}
            </p>

            {/* Error Details (Development Only) */}
            {process.env.NODE_ENV === 'development' && error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded text-left">
                <div className="text-xs font-mono text-red-700 break-all">
                  {error.toString()}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="space-y-3">
              {showRetry && retryCount < maxRetries && (
                <button
                  onClick={this.handleRetry}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <RefreshCw className="w-4 h-4" />
                  Try Again {retryCount > 0 && `(${retryCount}/${maxRetries})`}
                </button>
              )}

              {showNavigation && level !== 'component' && (
                <button
                  onClick={this.handleNavigateHome}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500"
                >
                  <Home className="w-4 h-4" />
                  Go to Homepage
                </button>
              )}

              {/* Report Error Button */}
              <button
                onClick={this.handleReportError}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-border-secondary hover:bg-bg-secondary text-text-secondary hover:text-text-primary rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-gray-400"
              >
                <Bug className="w-4 h-4" />
                Report Issue
              </button>
            </div>

            {/* Retry Limit Message */}
            {retryCount >= maxRetries && (
              <p className="mt-4 text-sm text-red-600">
                Maximum retry attempts reached. Please refresh the page or contact support.
              </p>
            )}
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

// Convenient wrapper components for different levels
export const ApplicationErrorBoundary: React.FC<Omit<Props, 'level'>> = (props) => (
  <ErrorBoundary {...props} level="application" />
)

export const PageErrorBoundary: React.FC<Omit<Props, 'level'>> = (props) => (
  <ErrorBoundary {...props} level="page" />
)

export const SectionErrorBoundary: React.FC<Omit<Props, 'level'>> = (props) => (
  <ErrorBoundary {...props} level="section" />
)

export const ComponentErrorBoundary: React.FC<Omit<Props, 'level'>> = (props) => (
  <ErrorBoundary {...props} level="component" />
)

export default ErrorBoundary
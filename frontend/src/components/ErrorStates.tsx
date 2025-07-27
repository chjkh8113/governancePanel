import { 
  AlertTriangle, 
  RefreshCw, 
  Wifi, 
  WifiOff, 
  Clock, 
  Shield, 
  Search,
  Home,
  ChevronRight
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface BaseErrorStateProps {
  height?: number | string
  className?: string
}

interface LoadingStateProps extends BaseErrorStateProps {
  message?: string
  progress?: number
  showSpinner?: boolean
}

interface ErrorStateProps extends BaseErrorStateProps {
  title?: string
  message: string
  type?: 'network' | 'auth' | 'server' | 'validation' | 'notfound' | 'generic'
  onRetry?: () => void
  onNavigateHome?: () => void
  retryLabel?: string
  showRetryButton?: boolean
  showHomeButton?: boolean
}

interface EmptyStateProps extends BaseErrorStateProps {
  title?: string
  message?: string
  icon?: React.ReactNode
  actionLabel?: string
  onAction?: () => void
}

interface NetworkStatusProps {
  isOnline: boolean
  lastCheck?: number
  onRefresh?: () => void
}

// Loading State Component
export const LoadingState: React.FC<LoadingStateProps> = ({ 
  height = 200, 
  className = '',
  message = 'Loading...',
  progress,
  showSpinner = true
}) => {
  const containerStyle = typeof height === 'number' ? { height: `${height}px` } : { height }

  return (
    <div 
      className={`flex flex-col items-center justify-center bg-bg-secondary rounded-lg ${className}`}
      style={containerStyle}
    >
      <div className="text-center">
        {showSpinner && (
          <div className="mb-4">
            <RefreshCw className="w-8 h-8 text-text-accent animate-spin mx-auto" />
          </div>
        )}
        
        <p className="text-text-secondary font-medium">{message}</p>
        
        {typeof progress === 'number' && (
          <div className="mt-3 w-48 bg-bg-tertiary rounded-full h-2">
            <div 
              className="bg-text-accent h-2 rounded-full transition-all duration-300"
              style={{ width: `${Math.max(0, Math.min(100, progress))}%` }}
            />
          </div>
        )}
      </div>
    </div>
  )
}

// Error State Component
export const ErrorState: React.FC<ErrorStateProps> = ({
  height = 200,
  className = '',
  title,
  message,
  type = 'generic',
  onRetry,
  onNavigateHome,
  retryLabel = 'Try Again',
  showRetryButton = true,
  showHomeButton = false
}) => {
  const containerStyle = typeof height === 'number' ? { height: `${height}px` } : { height }

  const getErrorConfig = () => {
    switch (type) {
      case 'network':
        return {
          icon: <WifiOff className="w-8 h-8" />,
          iconColor: 'text-orange-500 dark:text-orange-400',
          bgColor: 'bg-orange-50 dark:bg-orange-900/20',
          borderColor: 'border-orange-200 dark:border-orange-800',
          title: title || 'Connection Problem',
          defaultMessage: 'Please check your internet connection and try again.'
        }
      
      case 'auth':
        return {
          icon: <Shield className="w-8 h-8" />,
          iconColor: 'text-yellow-500 dark:text-yellow-400',
          bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
          borderColor: 'border-yellow-200 dark:border-yellow-800',
          title: title || 'Access Required',
          defaultMessage: 'You need to log in to access this content.'
        }
      
      case 'server':
        return {
          icon: <AlertTriangle className="w-8 h-8" />,
          iconColor: 'text-red-500 dark:text-red-400',
          bgColor: 'bg-red-50 dark:bg-red-900/20',
          borderColor: 'border-red-200 dark:border-red-800',
          title: title || 'Server Error',
          defaultMessage: 'Something went wrong on our end. Please try again in a moment.'
        }
      
      case 'validation':
        return {
          icon: <AlertTriangle className="w-8 h-8" />,
          iconColor: 'text-yellow-500 dark:text-yellow-400',
          bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
          borderColor: 'border-yellow-200 dark:border-yellow-800',
          title: title || 'Invalid Input',
          defaultMessage: 'Please check your input and try again.'
        }
      
      case 'notfound':
        return {
          icon: <Search className="w-8 h-8" />,
          iconColor: 'text-blue-500 dark:text-blue-400',
          bgColor: 'bg-blue-50 dark:bg-blue-900/20',
          borderColor: 'border-blue-200 dark:border-blue-800',
          title: title || 'Not Found',
          defaultMessage: 'The content you\'re looking for could not be found.'
        }
      
      default:
        return {
          icon: <AlertTriangle className="w-8 h-8" />,
          iconColor: 'text-gray-500 dark:text-gray-400',
          bgColor: 'bg-gray-50 dark:bg-gray-800/20',
          borderColor: 'border-gray-200 dark:border-gray-700',
          title: title || 'Something went wrong',
          defaultMessage: 'An unexpected error occurred. Please try again.'
        }
    }
  }

  const config = getErrorConfig()

  return (
    <div 
      className={`flex items-center justify-center ${config.bgColor} ${config.borderColor} border rounded-lg ${className}`}
      style={containerStyle}
    >
      <div className="text-center max-w-md p-6">
        <div className={`${config.iconColor} mb-4 flex justify-center`}>
          {config.icon}
        </div>
        
        <h3 className="text-lg font-semibold text-text-primary mb-2">
          {config.title}
        </h3>
        
        <p className="text-text-secondary mb-4">
          {message || config.defaultMessage}
        </p>
        
        <div className="space-y-2">
          {showRetryButton && onRetry && (
            <button
              onClick={onRetry}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-interactive-primary hover:bg-interactive-hover text-white rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-interactive-focus"
            >
              <RefreshCw className="w-4 h-4" />
              {retryLabel}
            </button>
          )}
          
          {showHomeButton && onNavigateHome && (
            <button
              onClick={onNavigateHome}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-border-secondary hover:bg-bg-secondary text-text-secondary hover:text-text-primary rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-gray-400"
            >
              <Home className="w-4 h-4" />
              Go to Homepage
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

// Empty State Component
export const EmptyState: React.FC<EmptyStateProps> = ({
  height = 200,
  className = '',
  title = 'No Data Available',
  message = 'There\'s nothing to display right now.',
  icon,
  actionLabel,
  onAction
}) => {
  const containerStyle = typeof height === 'number' ? { height: `${height}px` } : { height }

  return (
    <div 
      className={`flex items-center justify-center bg-bg-secondary border border-border-primary rounded-lg ${className}`}
      style={containerStyle}
    >
      <div className="text-center max-w-md p-6">
        <div className="text-text-tertiary mb-4 flex justify-center">
          {icon || <Search className="w-8 h-8" />}
        </div>
        
        <h3 className="text-lg font-semibold text-text-secondary mb-2">
          {title}
        </h3>
        
        <p className="text-text-tertiary mb-4">
          {message}
        </p>
        
        {actionLabel && onAction && (
          <button
            onClick={onAction}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-interactive-primary hover:bg-interactive-hover text-white rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-interactive-focus"
          >
            {actionLabel}
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  )
}

// Network Status Component
export const NetworkStatus: React.FC<NetworkStatusProps> = ({
  isOnline,
  lastCheck,
  onRefresh
}) => {
  const { t } = useTranslation()
  
  const getTimeAgo = (timestamp: number) => {
    const seconds = Math.floor((Date.now() - timestamp) / 1000)
    if (seconds < 60) return t('common.time.just-now')
    if (seconds < 3600) return t('common.time.minutes-ago', { count: Math.floor(seconds / 60) })
    return t('common.time.hours-ago', { count: Math.floor(seconds / 3600) })
  }

  return (
    <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${
      isOnline 
        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
        : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
    }`}>
      {isOnline ? (
        <Wifi className="w-3 h-3" />
      ) : (
        <WifiOff className="w-3 h-3" />
      )}
      
      <span>{isOnline ? t('common.status.online') : t('common.status.offline')}</span>
      
      {lastCheck && (
        <div className="flex items-center gap-1 text-text-secondary">
          <Clock className="w-3 h-3" />
          <span>{getTimeAgo(lastCheck)}</span>
        </div>
      )}
      
      {onRefresh && (
        <button
          onClick={onRefresh}
          className="ml-1 p-0.5 hover:bg-black hover:bg-opacity-10 rounded"
          title={t('common.dashboard.refresh-connection')}
        >
          <RefreshCw className="w-3 h-3" />
        </button>
      )}
    </div>
  )
}

// Skeleton Loader Component
interface SkeletonProps {
  width?: string | number
  height?: string | number
  className?: string
  variant?: 'text' | 'rectangular' | 'circular'
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%',
  height = '1rem',
  className = '',
  variant = 'rectangular'
}) => {
  const baseClasses = 'bg-gray-200 animate-pulse'
  
  const variantClasses = {
    text: 'rounded',
    rectangular: 'rounded',
    circular: 'rounded-full'
  }

  const style = {
    width: typeof width === 'number' ? `${width}px` : width,
    height: typeof height === 'number' ? `${height}px` : height
  }

  return (
    <div 
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      style={style}
    />
  )
}

// Skeleton Group for common layouts
export const SkeletonGroup = {
  Card: ({ className = '' }: { className?: string }) => (
    <div className={`p-4 border border-border-primary rounded-lg ${className}`}>
      <div className="space-y-3">
        <Skeleton height="1.5rem" width="60%" />
        <Skeleton height="1rem" width="100%" />
        <Skeleton height="1rem" width="80%" />
        <div className="flex justify-between pt-2">
          <Skeleton height="2rem" width="5rem" />
          <Skeleton height="2rem" width="3rem" />
        </div>
      </div>
    </div>
  ),
  
  List: ({ items = 3, className = '' }: { items?: number; className?: string }) => (
    <div className={`space-y-2 ${className}`}>
      {Array.from({ length: items }, (_, i) => (
        <div key={i} className="flex items-center space-x-3 p-3 border border-border-primary rounded">
          <Skeleton variant="circular" width="2.5rem" height="2.5rem" />
          <div className="flex-1 space-y-1">
            <Skeleton height="1rem" width="40%" />
            <Skeleton height="0.875rem" width="60%" />
          </div>
        </div>
      ))}
    </div>
  ),
  
  Table: ({ rows = 3, columns = 4, className = '' }: { rows?: number; columns?: number; className?: string }) => (
    <div className={`space-y-2 ${className}`}>
      <div className="flex space-x-4 p-3 border-b border-border-primary">
        {Array.from({ length: columns }, (_, i) => (
          <Skeleton key={i} height="1rem" width="6rem" />
        ))}
      </div>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="flex space-x-4 p-3">
          {Array.from({ length: columns }, (_, j) => (
            <Skeleton key={j} height="0.875rem" width="5rem" />
          ))}
        </div>
      ))}
    </div>
  )
}
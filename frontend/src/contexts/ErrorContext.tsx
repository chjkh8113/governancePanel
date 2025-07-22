import React, { createContext, useReducer, ReactNode } from 'react'

export interface AppError {
  id: string
  message: string
  type: 'network' | 'validation' | 'auth' | 'server' | 'client' | 'unknown'
  statusCode?: number
  timestamp: number
  details?: unknown
  retryable?: boolean
}

interface ErrorState {
  errors: AppError[]
  isOnline: boolean
  lastNetworkCheck: number
}

type ErrorAction =
  | { type: 'ADD_ERROR'; payload: Omit<AppError, 'id' | 'timestamp'> }
  | { type: 'REMOVE_ERROR'; payload: { id: string } }
  | { type: 'CLEAR_ERRORS' }
  | { type: 'SET_ONLINE_STATUS'; payload: { isOnline: boolean } }
  | { type: 'UPDATE_NETWORK_CHECK'; payload: { timestamp: number } }

const initialState: ErrorState = {
  errors: [],
  isOnline: navigator.onLine,
  lastNetworkCheck: Date.now()
}

function errorReducer(state: ErrorState, action: ErrorAction): ErrorState {
  switch (action.type) {
    case 'ADD_ERROR': {
      const newError: AppError = {
        ...action.payload,
        id: `error_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        timestamp: Date.now()
      }
      return {
        ...state,
        errors: [...state.errors, newError]
      }
    }
    
    case 'REMOVE_ERROR':
      return {
        ...state,
        errors: state.errors.filter(error => error.id !== action.payload.id)
      }
    
    case 'CLEAR_ERRORS':
      return {
        ...state,
        errors: []
      }
    
    case 'SET_ONLINE_STATUS':
      return {
        ...state,
        isOnline: action.payload.isOnline
      }
    
    case 'UPDATE_NETWORK_CHECK':
      return {
        ...state,
        lastNetworkCheck: action.payload.timestamp
      }
    
    default:
      return state
  }
}

export interface ErrorContextType {
  state: ErrorState
  addError: (error: Omit<AppError, 'id' | 'timestamp'>) => string
  removeError: (id: string) => void
  clearErrors: () => void
  setOnlineStatus: (isOnline: boolean) => void
  updateNetworkCheck: () => void
  hasErrors: boolean
  hasNetworkErrors: boolean
  hasAuthErrors: boolean
}

export const ErrorContext = createContext<ErrorContextType | undefined>(undefined)

interface ErrorProviderProps {
  children: ReactNode
}

export const ErrorProvider: React.FC<ErrorProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(errorReducer, initialState)

  const addError = React.useCallback((error: Omit<AppError, 'id' | 'timestamp'>): string => {
    const errorId = `error_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    dispatch({ type: 'ADD_ERROR', payload: error })
    
    // Auto-remove non-critical errors after 10 seconds
    if (error.type !== 'auth' && error.type !== 'server') {
      setTimeout(() => {
        dispatch({ type: 'REMOVE_ERROR', payload: { id: errorId } })
      }, 10000)
    }
    
    return errorId
  }, [])

  // Network status monitoring
  React.useEffect(() => {
    const handleOnline = () => {
      dispatch({ type: 'SET_ONLINE_STATUS', payload: { isOnline: true } })
      dispatch({ type: 'UPDATE_NETWORK_CHECK', payload: { timestamp: Date.now() } })
    }

    const handleOffline = () => {
      dispatch({ type: 'SET_ONLINE_STATUS', payload: { isOnline: false } })
      dispatch({ type: 'UPDATE_NETWORK_CHECK', payload: { timestamp: Date.now() } })
      
      // Add offline error
      addError({
        message: 'No internet connection detected',
        type: 'network',
        retryable: true,
        details: { offline: true }
      })
    }

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [addError])

  const removeError = (id: string) => {
    dispatch({ type: 'REMOVE_ERROR', payload: { id } })
  }

  const clearErrors = () => {
    dispatch({ type: 'CLEAR_ERRORS' })
  }

  const setOnlineStatus = (isOnline: boolean) => {
    dispatch({ type: 'SET_ONLINE_STATUS', payload: { isOnline } })
  }

  const updateNetworkCheck = () => {
    dispatch({ type: 'UPDATE_NETWORK_CHECK', payload: { timestamp: Date.now() } })
  }

  const contextValue: ErrorContextType = {
    state,
    addError,
    removeError,
    clearErrors,
    setOnlineStatus,
    updateNetworkCheck,
    hasErrors: state.errors.length > 0,
    hasNetworkErrors: state.errors.some(error => error.type === 'network'),
    hasAuthErrors: state.errors.some(error => error.type === 'auth')
  }

  return (
    <ErrorContext.Provider value={contextValue}>
      {children}
    </ErrorContext.Provider>
  )
}



// Types for error handling
export interface ApiError {
  message: string
  type: 'network' | 'validation' | 'auth' | 'server' | 'client' | 'unknown'
  statusCode?: number
  details?: unknown
  retryable?: boolean
}

export interface ErrorResponse {
  message?: string
  errors?: unknown
  details?: unknown
}

export type ErrorHandler = (error: ApiError) => void
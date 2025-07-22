import type { AppError } from '../contexts/ErrorContext'

// Utility functions for common error scenarios
export const createNetworkError = (message: string, statusCode?: number): Omit<AppError, 'id' | 'timestamp'> => ({
  message,
  type: 'network',
  statusCode,
  retryable: true
})

export const createValidationError = (message: string, details?: unknown): Omit<AppError, 'id' | 'timestamp'> => ({
  message,
  type: 'validation',
  details,
  retryable: false
})

export const createAuthError = (message: string, statusCode?: number): Omit<AppError, 'id' | 'timestamp'> => ({
  message,
  type: 'auth',
  statusCode,
  retryable: false
})

export const createServerError = (message: string, statusCode?: number, retryable = true): Omit<AppError, 'id' | 'timestamp'> => ({
  message,
  type: 'server',
  statusCode,
  retryable
})

export const createClientError = (message: string, details?: unknown): Omit<AppError, 'id' | 'timestamp'> => ({
  message,
  type: 'client',
  details,
  retryable: false
})
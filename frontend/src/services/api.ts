import axios, { AxiosError, AxiosResponse } from 'axios'
import { createNetworkError, createAuthError, createServerError, createValidationError, createClientError } from '../utils/errorHelpers'
import type { ApiError, ErrorHandler, ErrorResponse } from '../types/errors'

// Global error callback - will be set by the error provider
let globalErrorHandler: ErrorHandler | null = null

export const setGlobalErrorHandler = (handler: ErrorHandler) => {
  globalErrorHandler = handler
}

// Dynamic host detection for seamless development and production deployment
const getApiBaseUrl = (): string => {
  // If VITE_API_URL is explicitly set, use it (allows manual override)
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL
  }

  // In development mode, use localhost for both frontend and backend
  if (import.meta.env.DEV) {
    return 'http://localhost:8080'
  }

  // In production, dynamically detect the current host
  // This works on any server without manual configuration
  const protocol = window.location.protocol
  const hostname = window.location.hostname
  return `${protocol}//${hostname}:8080`
}

const API_BASE_URL = getApiBaseUrl()

// Log the detected API URL for debugging (only in development)
if (import.meta.env.DEV) {
  console.log('🔗 API Base URL detected:', API_BASE_URL)
}

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  // Add some helpful headers
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor for debugging and request enhancement
api.interceptors.request.use(
  (config) => {
    // Add request timestamp for timeout tracking
    config.metadata = { startTime: Date.now() }
    
    if (import.meta.env.DEV) {
      console.log('🚀 API Request:', config.method?.toUpperCase(), config.url)
    }
    return config
  },
  (error) => {
    if (import.meta.env.DEV) {
      console.error('❌ Request Error:', error)
    }
    return Promise.reject(error)
  }
)

// Response interceptor with comprehensive error handling
api.interceptors.response.use(
  (response: AxiosResponse) => {
    if (import.meta.env.DEV) {
      const duration = Date.now() - (response.config.metadata?.startTime || 0)
      console.log('✅ API Response:', response.status, response.config.url, `${duration}ms`)
    }
    return response
  },
  (error: AxiosError) => {
    const enhancedError = handleApiError(error)
    
    if (import.meta.env.DEV) {
      console.error('❌ API Error:', error.response?.status, error.config?.url, error.message)
    }

    // Send to global error handler if available
    if (globalErrorHandler) {
      globalErrorHandler(enhancedError)
    }

    return Promise.reject(enhancedError)
  }
)

// Comprehensive error handling function
function handleApiError(error: AxiosError) {
  // Network/timeout errors
  if (!error.response) {
    if (error.code === 'ECONNABORTED') {
      return createNetworkError('Request timeout. Please check your connection and try again.')
    }
    if (error.message === 'Network Error') {
      return createNetworkError('Network error. Please check your internet connection.')
    }
    return createNetworkError('Unable to connect to server. Please try again later.')
  }

  const { status, data } = error.response
  const url = error.config?.url || 'unknown'
  const errorData = data as ErrorResponse

  // Handle specific HTTP status codes
  switch (status) {
    case 400:
      return createValidationError(
        errorData?.message || 'Invalid request. Please check your input.',
        { status, url, details: errorData }
      )

    case 401:
      return createAuthError(
        errorData?.message || 'Authentication required. Please log in.',
        status
      )

    case 403:
      return createAuthError(
        errorData?.message || 'Access denied. You don\'t have permission to perform this action.',
        status
      )

    case 404:
      return createClientError(
        errorData?.message || 'The requested resource was not found.',
        { status, url }
      )

    case 409:
      return createValidationError(
        errorData?.message || 'Conflict detected. The resource may have been modified.',
        { status, url, details: errorData }
      )

    case 422:
      return createValidationError(
        errorData?.message || 'Validation failed. Please check your input.',
        { status, url, errors: errorData?.errors || errorData }
      )

    case 429:
      return createClientError(
        'Too many requests. Please wait a moment before trying again.',
        { status, url, retryAfter: error.response.headers['retry-after'] }
      )

    case 500:
      return createServerError(
        'Internal server error. Our team has been notified.',
        status,
        true
      )

    case 502:
    case 503:
    case 504:
      return createServerError(
        'Server temporarily unavailable. Please try again in a few moments.',
        status,
        true
      )

    default:
      // 4xx client errors
      if (status >= 400 && status < 500) {
        return createClientError(
          errorData?.message || `Client error (${status}). Please check your request.`,
          { status, url }
        )
      }
      
      // 5xx server errors
      if (status >= 500) {
        return createServerError(
          errorData?.message || `Server error (${status}). Please try again later.`,
          status,
          true
        )
      }

      return createClientError(
        `Unexpected error (${status}). Please try again.`,
        { status, url }
      )
  }
}

// Retry mechanism with exponential backoff
export async function retryRequest<T>(
  requestFn: () => Promise<T>,
  maxRetries = 3,
  baseDelay = 1000
): Promise<T> {
  let lastError: unknown
  
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await requestFn()
    } catch (error: unknown) {
      lastError = error
      const apiError = error as ApiError
      
      // Don't retry for client errors or auth errors
      if (apiError.type === 'client' || apiError.type === 'auth' || apiError.type === 'validation') {
        throw error
      }
      
      // Don't retry if it's the last attempt
      if (attempt === maxRetries) {
        break
      }
      
      // Exponential backoff with jitter
      const delay = baseDelay * Math.pow(2, attempt) + Math.random() * 1000
      await new Promise(resolve => setTimeout(resolve, delay))
      
      if (import.meta.env.DEV) {
        console.log(`Retrying request (attempt ${attempt + 2}/${maxRetries + 1}) after ${delay}ms`)
      }
    }
  }
  
  throw lastError
}

// Helper to check if error is retryable
export function isRetryableError(error: unknown): boolean {
  const apiError = error as ApiError
  return apiError?.retryable === true
}

export const apiService = {
  // Get backend health status with retry
  async getHealth() {
    return retryRequest(async () => {
      const response = await api.get('/api/health')
      return response.data
    })
  },

  // Generic GET with retry support
  async get<T>(url: string, config?: Record<string, unknown>): Promise<T> {
    return retryRequest(async () => {
      const response = await api.get(url, config)
      return response.data
    })
  },

  // Generic POST with retry support
  async post<T>(url: string, data?: unknown, config?: Record<string, unknown>): Promise<T> {
    const response = await api.post(url, data, config)
    return response.data
  },

  // Generic PUT with retry support
  async put<T>(url: string, data?: unknown, config?: Record<string, unknown>): Promise<T> {
    const response = await api.put(url, data, config)
    return response.data
  },

  // Generic DELETE with retry support
  async delete<T>(url: string, config?: Record<string, unknown>): Promise<T> {
    const response = await api.delete(url, config)
    return response.data
  },

  // Get API base URL (useful for debugging)
  getApiBaseUrl() {
    return API_BASE_URL
  },

  // Health check with network status
  async checkConnectivity(): Promise<{ isHealthy: boolean; responseTime: number; error?: unknown }> {
    const startTime = Date.now()
    try {
      await this.getHealth()
      return {
        isHealthy: true,
        responseTime: Date.now() - startTime
      }
    } catch (error) {
      return {
        isHealthy: false,
        responseTime: Date.now() - startTime,
        error
      }
    }
  }
}
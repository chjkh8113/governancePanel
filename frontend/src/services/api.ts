import axios from 'axios'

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

// Add request interceptor for debugging (development only)
if (import.meta.env.DEV) {
  api.interceptors.request.use((config) => {
    console.log('🚀 API Request:', config.method?.toUpperCase(), config.url)
    return config
  })

  api.interceptors.response.use(
    (response) => {
      console.log('✅ API Response:', response.status, response.config.url)
      return response
    },
    (error) => {
      console.error('❌ API Error:', error.response?.status, error.config?.url, error.message)
      return Promise.reject(error)
    }
  )
}

export const apiService = {
  // Get backend health status
  async getHealth() {
    const response = await api.get('/api/health')
    return response.data
  },

  // Get API base URL (useful for debugging)
  getApiBaseUrl() {
    return API_BASE_URL
  },
}
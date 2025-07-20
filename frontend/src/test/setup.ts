import '@testing-library/jest-dom'
import { vi } from 'vitest'

// Mock the API service to prevent network calls during tests
vi.mock('../services/api', () => ({
  apiService: {
    getHealth: vi.fn().mockResolvedValue({ message: 'API is healthy' }),
    getApiBaseUrl: vi.fn().mockReturnValue('http://localhost:8080')
  }
}))
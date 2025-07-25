// Simple placeholder storage service to resolve merge conflicts
export interface StorageFilters {
  datacenter: string
  dateRange: {
    start: string
    end: string
  }
  storageTier: string
  customerSegment: string
}

export interface StorageData {
  totalCapacity: number
  usedCapacity: number
  availableCapacity: number
  growthRate: number
  cost: number
  revenue: number
}

export const getStorageData = (_filters: StorageFilters): StorageData => {
  return {
    totalCapacity: 1000,
    usedCapacity: 650,
    availableCapacity: 350,
    growthRate: 5.2,
    cost: 50000,
    revenue: 120000
  }
}

export default {
  getStorageData
}
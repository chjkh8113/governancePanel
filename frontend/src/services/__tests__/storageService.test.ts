import { describe, it, expect } from 'vitest'
import { getStorageData, StorageFilters } from '../storageService'

describe('storageService', () => {
  const defaultFilters: StorageFilters = {
    datacenter: 'all',
    dateRange: { start: '2024-01-01', end: '2024-12-31' },
    storageTier: 'all',
    customerSegment: 'all'
  }

  it('returns complete storage data structure', () => {
    const data = getStorageData(defaultFilters)
    
    expect(data).toHaveProperty('capacity')
    expect(data).toHaveProperty('growth')
    expect(data).toHaveProperty('financial')
    expect(data).toHaveProperty('customers')
    expect(data).toHaveProperty('cephHealth')
    expect(data).toHaveProperty('efficiency')
    expect(data).toHaveProperty('compliance')
    expect(data).toHaveProperty('marketPosition')
    expect(data).toHaveProperty('budget')
    expect(data).toHaveProperty('strategic')
  })

  describe('capacity data', () => {
    it('returns valid capacity metrics', () => {
      const { capacity } = getStorageData(defaultFilters)
      
      expect(capacity.totalCapacity).toBe(5000000)
      expect(capacity.usedCapacity).toBe(3500000)
      expect(capacity.utilizationPercentage).toBe(70)
      expect(capacity.datacenters).toHaveLength(3)
    })

    it('has correct datacenter structure', () => {
      const { capacity } = getStorageData(defaultFilters)
      const dc = capacity.datacenters[0]
      
      expect(dc).toHaveProperty('id')
      expect(dc).toHaveProperty('name')
      expect(dc).toHaveProperty('capacity')
      expect(dc).toHaveProperty('used')
      expect(dc).toHaveProperty('utilization')
      expect(dc).toHaveProperty('status')
      expect(dc).toHaveProperty('clusters')
      expect(dc.clusters).toBeInstanceOf(Array)
    })

    it('has valid thresholds', () => {
      const { capacity } = getStorageData(defaultFilters)
      
      expect(capacity.thresholds.warning).toBe(75)
      expect(capacity.thresholds.critical).toBe(85)
      expect(capacity.thresholds.emergency).toBe(95)
    })
  })

  describe('growth data', () => {
    it('returns historical data array', () => {
      const { growth } = getStorageData(defaultFilters)
      
      expect(growth.historicalData).toBeInstanceOf(Array)
      expect(growth.historicalData.length).toBe(365)
      expect(growth.historicalData[0]).toHaveProperty('date')
      expect(growth.historicalData[0]).toHaveProperty('used')
      expect(growth.historicalData[0]).toHaveProperty('capacity')
      expect(growth.historicalData[0]).toHaveProperty('growth')
    })

    it('has valid predictions', () => {
      const { growth } = getStorageData(defaultFilters)
      
      expect(growth.predictions.threeMonths).toHaveProperty('value')
      expect(growth.predictions.threeMonths).toHaveProperty('confidence')
      expect(growth.predictions.sixMonths).toHaveProperty('value')
      expect(growth.predictions.sixMonths).toHaveProperty('confidence')
      expect(growth.predictions.twelveMonths).toHaveProperty('value')
      expect(growth.predictions.twelveMonths).toHaveProperty('confidence')
    })

    it('includes seasonal patterns', () => {
      const { growth } = getStorageData(defaultFilters)
      
      expect(growth.seasonalPatterns).toHaveLength(6)
      expect(growth.seasonalPatterns[0]).toHaveProperty('month')
      expect(growth.seasonalPatterns[0]).toHaveProperty('averageGrowth')
      expect(growth.seasonalPatterns[0]).toHaveProperty('peakDays')
    })
  })

  describe('financial data', () => {
    it('returns valid financial metrics', () => {
      const { financial } = getStorageData(defaultFilters)
      
      expect(financial.revenuePerTB).toBe(50)
      expect(financial.totalRevenue).toBe(175000)
      expect(financial.totalCost).toBe(87500)
      expect(financial.profitMargin).toBe(50)
    })

    it('has complete cost breakdown', () => {
      const { financial } = getStorageData(defaultFilters)
      
      expect(financial.costBreakdown).toHaveProperty('hardware')
      expect(financial.costBreakdown).toHaveProperty('power')
      expect(financial.costBreakdown).toHaveProperty('cooling')
      expect(financial.costBreakdown).toHaveProperty('maintenance')
      expect(financial.costBreakdown).toHaveProperty('personnel')
    })

    it('includes tier analysis', () => {
      const { financial } = getStorageData(defaultFilters)
      
      expect(financial.tierAnalysis).toHaveLength(3)
      expect(financial.tierAnalysis[0]).toHaveProperty('tier')
      expect(financial.tierAnalysis[0]).toHaveProperty('capacity')
      expect(financial.tierAnalysis[0]).toHaveProperty('revenue')
      expect(financial.tierAnalysis[0]).toHaveProperty('cost')
      expect(financial.tierAnalysis[0]).toHaveProperty('roi')
      expect(financial.tierAnalysis[0]).toHaveProperty('margin')
    })
  })

  describe('customer data', () => {
    it('returns top consumers list', () => {
      const { customers } = getStorageData(defaultFilters)
      
      expect(customers.topConsumers).toHaveLength(3)
      expect(customers.topConsumers[0]).toHaveProperty('id')
      expect(customers.topConsumers[0]).toHaveProperty('name')
      expect(customers.topConsumers[0]).toHaveProperty('usage')
      expect(customers.topConsumers[0]).toHaveProperty('revenue')
      expect(customers.topConsumers[0]).toHaveProperty('churnRisk')
    })

    it('includes segment distribution', () => {
      const { customers } = getStorageData(defaultFilters)
      
      expect(customers.segmentDistribution).toHaveLength(3)
      expect(customers.segmentDistribution[0]).toHaveProperty('segment')
      expect(customers.segmentDistribution[0]).toHaveProperty('customerCount')
      expect(customers.segmentDistribution[0]).toHaveProperty('totalUsage')
      expect(customers.segmentDistribution[0]).toHaveProperty('revenue')
    })
  })

  describe('ceph health data', () => {
    it('returns valid health metrics', () => {
      const { cephHealth } = getStorageData(defaultFilters)
      
      expect(cephHealth.healthScore).toBe(95)
      expect(cephHealth.status).toBe('HEALTH_OK')
      expect(cephHealth.performance).toHaveProperty('iops')
      expect(cephHealth.performance).toHaveProperty('throughput')
      expect(cephHealth.performance).toHaveProperty('latency')
      expect(cephHealth.performance).toHaveProperty('slaCompliance')
    })

    it('includes replication status', () => {
      const { cephHealth } = getStorageData(defaultFilters)
      
      expect(cephHealth.replication.status).toBe('Active')
      expect(cephHealth.replication.factor).toBe(3)
      expect(cephHealth.replication.degradedObjects).toBe(0)
      expect(cephHealth.replication.misplacedObjects).toBe(12)
    })

    it('has disk predictions', () => {
      const { cephHealth } = getStorageData(defaultFilters)
      
      expect(cephHealth.diskPredictions).toHaveLength(1)
      expect(cephHealth.diskPredictions[0]).toHaveProperty('osdId')
      expect(cephHealth.diskPredictions[0]).toHaveProperty('failureProbability')
      expect(cephHealth.diskPredictions[0]).toHaveProperty('daysToFailure')
    })
  })

  describe('efficiency data', () => {
    it('returns deduplication metrics', () => {
      const { efficiency } = getStorageData(defaultFilters)
      
      expect(efficiency.deduplication.ratio).toBe(2.5)
      expect(efficiency.deduplication.savedBytes).toBeGreaterThan(0)
      expect(efficiency.deduplication.savingsPercentage).toBe(60)
    })

    it('returns compression metrics', () => {
      const { efficiency } = getStorageData(defaultFilters)
      
      expect(efficiency.compression.ratio).toBe(1.8)
      expect(efficiency.compression.savedBytes).toBeGreaterThan(0)
      expect(efficiency.compression.savingsPercentage).toBe(44.4)
    })

    it('includes orphaned storage', () => {
      const { efficiency } = getStorageData(defaultFilters)
      
      expect(efficiency.orphanedStorage).toHaveLength(2)
      expect(efficiency.orphanedStorage[0]).toHaveProperty('location')
      expect(efficiency.orphanedStorage[0]).toHaveProperty('size')
      expect(efficiency.orphanedStorage[0]).toHaveProperty('lastAccessed')
      expect(efficiency.orphanedStorage[0]).toHaveProperty('estimatedCost')
    })
  })

  describe('filtering', () => {
    it('returns same structure regardless of filters', () => {
      const allData = getStorageData(defaultFilters)
      const filteredData = getStorageData({
        ...defaultFilters,
        datacenter: 'dc1',
        storageTier: 'ssd',
        customerSegment: 'enterprise'
      })
      
      // Both should have same top-level structure
      expect(Object.keys(allData)).toEqual(Object.keys(filteredData))
    })
  })
})
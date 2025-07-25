import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '../../../hooks/useLanguage'
import { useTheme } from '../../../hooks/useTheme'
import { Server } from '../../../data/mockServerData'
import { Bar, Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
)

interface ResourceAllocationProps {
  servers: Server[]
}

interface ResourcePool {
  id: string
  name: string
  type: 'compute' | 'storage' | 'network'
  totalCapacity: number
  allocatedCapacity: number
  reservedCapacity: number
  servers: string[]
  priority: 'high' | 'medium' | 'low'
}

const ResourceAllocation = ({ servers }: ResourceAllocationProps) => {
  const { t } = useTranslation('common')
  const { language } = useLanguage()
  const { theme } = useTheme()
  const [selectedView, setSelectedView] = useState<'overview' | 'allocation' | 'pools' | 'planning'>('overview')
  const [selectedResourceType, setSelectedResourceType] = useState<'cpu' | 'memory' | 'storage'>('cpu')
  const isRTL = language === 'fa'

  const textColor = theme === 'dark' ? '#e5e7eb' : '#374151'
  const gridColor = theme === 'dark' ? '#374151' : '#e5e7eb'

  // Mock resource pools data
  const resourcePools: ResourcePool[] = [
    {
      id: 'pool-1',
      name: 'Production Compute Pool',
      type: 'compute',
      totalCapacity: 1000,
      allocatedCapacity: 750,
      reservedCapacity: 100,
      servers: ['srv-001', 'srv-002'],
      priority: 'high'
    },
    {
      id: 'pool-2',
      name: 'Development Environment',
      type: 'compute',
      totalCapacity: 500,
      allocatedCapacity: 300,
      reservedCapacity: 50,
      servers: ['srv-003'],
      priority: 'medium'
    },
    {
      id: 'pool-3',
      name: 'Storage Cluster A',
      type: 'storage',
      totalCapacity: 10000,
      allocatedCapacity: 7500,
      reservedCapacity: 1000,
      servers: ['srv-004'],
      priority: 'high'
    }
  ]

  // Calculate resource utilization statistics
  const calculateResourceStats = () => {
    const stats = {
      cpu: {
        total: servers.reduce((acc, s) => acc + s.specifications.cpu.cores, 0),
        allocated: servers.reduce((acc, s) => acc + (s.specifications.cpu.cores * s.specifications.cpu.usage / 100), 0),
        available: 0
      },
      memory: {
        total: servers.reduce((acc, s) => acc + s.specifications.memory.total, 0),
        allocated: servers.reduce((acc, s) => acc + s.specifications.memory.used, 0),
        available: 0
      },
      storage: {
        total: servers.reduce((acc, s) => acc + s.specifications.storage.total, 0),
        allocated: servers.reduce((acc, s) => acc + s.specifications.storage.used, 0),
        available: 0
      }
    }

    stats.cpu.available = stats.cpu.total - stats.cpu.allocated
    stats.memory.available = stats.memory.total - stats.memory.allocated
    stats.storage.available = stats.storage.total - stats.storage.allocated

    return stats
  }

  const resourceStats = calculateResourceStats()

  // Resource utilization chart data
  const utilizationChartData = {
    labels: servers.map(s => s.hostname),
    datasets: [
      {
        label: selectedResourceType === 'cpu' ? 'CPU Cores Used' :
               selectedResourceType === 'memory' ? 'Memory Used (GB)' :
               'Storage Used (TB)',
        data: servers.map(s => 
          selectedResourceType === 'cpu' ? s.specifications.cpu.cores * s.specifications.cpu.usage / 100 :
          selectedResourceType === 'memory' ? s.specifications.memory.used :
          s.specifications.storage.used
        ),
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 1
      },
      {
        label: selectedResourceType === 'cpu' ? 'CPU Cores Available' :
               selectedResourceType === 'memory' ? 'Memory Available (GB)' :
               'Storage Available (TB)',
        data: servers.map(s => 
          selectedResourceType === 'cpu' ? s.specifications.cpu.cores * (100 - s.specifications.cpu.usage) / 100 :
          selectedResourceType === 'memory' ? s.specifications.memory.total - s.specifications.memory.used :
          s.specifications.storage.total - s.specifications.storage.used
        ),
        backgroundColor: 'rgba(16, 185, 129, 0.8)',
        borderColor: 'rgb(16, 185, 129)',
        borderWidth: 1
      }
    ]
  }

  const utilizationChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: textColor
        }
      },
      tooltip: {
        callbacks: {
          label: (context: Record<string, unknown>) => {
            const suffix = selectedResourceType === 'cpu' ? ' cores' :
                          selectedResourceType === 'memory' ? ' GB' : ' TB'
            return `${context.dataset.label}: ${context.parsed.y.toFixed(1)}${suffix}`
          }
        }
      }
    },
    scales: {
      x: {
        stacked: true,
        grid: {
          color: gridColor
        },
        ticks: {
          color: textColor
        }
      },
      y: {
        stacked: true,
        grid: {
          color: gridColor
        },
        ticks: {
          color: textColor
        }
      }
    }
  }

  // Pool allocation chart
  const poolChartData = {
    labels: resourcePools.map(p => p.name),
    datasets: [{
      data: resourcePools.map(p => p.allocatedCapacity),
      backgroundColor: [
        'rgba(239, 68, 68, 0.8)',
        'rgba(245, 158, 11, 0.8)',
        'rgba(16, 185, 129, 0.8)',
        'rgba(59, 130, 246, 0.8)',
        'rgba(139, 92, 246, 0.8)'
      ]
    }]
  }

  return (
    <div className={`space-y-6 ${isRTL ? 'dir-rtl' : ''}`}>
      {/* View Selection */}
      <div className="flex gap-2 flex-wrap">
        {(['overview', 'allocation', 'pools', 'planning'] as const).map(view => (
          <button
            key={view}
            onClick={() => setSelectedView(view)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedView === view
                ? theme === 'dark'
                  ? 'bg-blue-600 text-white'
                  : 'bg-blue-500 text-white'
                : theme === 'dark'
                  ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {t(`infrastructure.servers.resources.${view}`)}
          </button>
        ))}
      </div>

      {/* Overview */}
      {selectedView === 'overview' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* CPU Resources */}
            <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
              <h3 className="text-lg font-semibold mb-4">{t('infrastructure.servers.resources.cpuResources')}</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.resources.totalCores')}</span>
                  <span className="font-semibold">{resourceStats.cpu.total}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.resources.allocated')}</span>
                  <span className="font-semibold">{resourceStats.cpu.allocated.toFixed(1)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.resources.available')}</span>
                  <span className="font-semibold text-green-500">{resourceStats.cpu.available.toFixed(1)}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                  <div 
                    className="bg-blue-600 h-2 rounded-full" 
                    style={{ width: `${(resourceStats.cpu.allocated / resourceStats.cpu.total) * 100}%` }}
                  ></div>
                </div>
                <div className="text-center text-sm text-gray-500">
                  {((resourceStats.cpu.allocated / resourceStats.cpu.total) * 100).toFixed(1)}% {t('infrastructure.servers.resources.utilized')}
                </div>
              </div>
            </div>

            {/* Memory Resources */}
            <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
              <h3 className="text-lg font-semibold mb-4">{t('infrastructure.servers.resources.memoryResources')}</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.resources.totalMemory')}</span>
                  <span className="font-semibold">{resourceStats.memory.total} GB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.resources.allocated')}</span>
                  <span className="font-semibold">{resourceStats.memory.allocated.toFixed(1)} GB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.resources.available')}</span>
                  <span className="font-semibold text-green-500">{resourceStats.memory.available.toFixed(1)} GB</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                  <div 
                    className="bg-blue-600 h-2 rounded-full" 
                    style={{ width: `${(resourceStats.memory.allocated / resourceStats.memory.total) * 100}%` }}
                  ></div>
                </div>
                <div className="text-center text-sm text-gray-500">
                  {((resourceStats.memory.allocated / resourceStats.memory.total) * 100).toFixed(1)}% {t('infrastructure.servers.resources.utilized')}
                </div>
              </div>
            </div>

            {/* Storage Resources */}
            <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
              <h3 className="text-lg font-semibold mb-4">{t('infrastructure.servers.resources.storageResources')}</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.resources.totalStorage')}</span>
                  <span className="font-semibold">{resourceStats.storage.total} TB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.resources.allocated')}</span>
                  <span className="font-semibold">{resourceStats.storage.allocated.toFixed(1)} TB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.resources.available')}</span>
                  <span className="font-semibold text-green-500">{resourceStats.storage.available.toFixed(1)} TB</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                  <div 
                    className="bg-blue-600 h-2 rounded-full" 
                    style={{ width: `${(resourceStats.storage.allocated / resourceStats.storage.total) * 100}%` }}
                  ></div>
                </div>
                <div className="text-center text-sm text-gray-500">
                  {((resourceStats.storage.allocated / resourceStats.storage.total) * 100).toFixed(1)}% {t('infrastructure.servers.resources.utilized')}
                </div>
              </div>
            </div>
          </div>

          {/* Resource Utilization Chart */}
          <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">{t('infrastructure.servers.resources.utilizationByServer')}</h3>
              <div className="flex gap-2">
                {(['cpu', 'memory', 'storage'] as const).map(resource => (
                  <button
                    key={resource}
                    onClick={() => setSelectedResourceType(resource)}
                    className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                      selectedResourceType === resource
                        ? theme === 'dark'
                          ? 'bg-blue-600 text-white'
                          : 'bg-blue-500 text-white'
                        : theme === 'dark'
                          ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {t(`infrastructure.servers.resources.${resource}`)}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ height: '400px' }}>
              <Bar data={utilizationChartData} options={utilizationChartOptions} />
            </div>
          </div>
        </>
      )}

      {/* Resource Allocation */}
      {selectedView === 'allocation' && (
        <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">{t('infrastructure.servers.resources.resourceAllocation')}</h3>
            <button
              onClick={() => {/* TODO: Implement allocation modal */}}
              className={`px-4 py-2 rounded-lg font-medium ${
                theme === 'dark'
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-blue-500 hover:bg-blue-600 text-white'
              }`}
            >
              {t('infrastructure.servers.resources.allocateResources')}
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className={`${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.resources.server')}</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.resources.customer')}</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.resources.cpuAllocation')}</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.resources.memoryAllocation')}</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.resources.storageAllocation')}</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.resources.utilization')}</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.resources.actions')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {servers.map(server => {
                  const cpuUtil = server.specifications.cpu.usage
                  const memUtil = (server.specifications.memory.used / server.specifications.memory.total) * 100
                  const storageUtil = (server.specifications.storage.used / server.specifications.storage.total) * 100
                  const avgUtil = (cpuUtil + memUtil + storageUtil) / 3
                  
                  return (
                    <tr key={server.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td className="px-4 py-3 font-medium">{server.hostname}</td>
                      <td className="px-4 py-3">{server.customer || 'Internal'}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className="text-sm">{server.specifications.cpu.cores} cores</span>
                          <div className="w-16 bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                            <div 
                              className={`h-2 rounded-full ${cpuUtil > 80 ? 'bg-red-500' : cpuUtil > 60 ? 'bg-yellow-500' : 'bg-green-500'}`}
                              style={{ width: `${cpuUtil}%` }}
                            ></div>
                          </div>
                          <span className="text-xs text-gray-500">{cpuUtil}%</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className="text-sm">{server.specifications.memory.total} GB</span>
                          <div className="w-16 bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                            <div 
                              className={`h-2 rounded-full ${memUtil > 80 ? 'bg-red-500' : memUtil > 60 ? 'bg-yellow-500' : 'bg-green-500'}`}
                              style={{ width: `${memUtil}%` }}
                            ></div>
                          </div>
                          <span className="text-xs text-gray-500">{memUtil.toFixed(0)}%</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className="text-sm">{server.specifications.storage.total} TB</span>
                          <div className="w-16 bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                            <div 
                              className={`h-2 rounded-full ${storageUtil > 80 ? 'bg-red-500' : storageUtil > 60 ? 'bg-yellow-500' : 'bg-green-500'}`}
                              style={{ width: `${storageUtil}%` }}
                            ></div>
                          </div>
                          <span className="text-xs text-gray-500">{storageUtil.toFixed(0)}%</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          avgUtil > 80 ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' :
                          avgUtil > 60 ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                          'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                        }`}>
                          {avgUtil.toFixed(0)}%
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button
                            className="text-blue-500 hover:text-blue-700 text-sm"
                            onClick={() => {/* TODO: Implement server modification */}}
                          >
                            {t('infrastructure.servers.resources.modify')}
                          </button>
                          <button className="text-green-500 hover:text-green-700 text-sm">
                            {t('infrastructure.servers.resources.optimize')}
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Resource Pools */}
      {selectedView === 'pools' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
              <h3 className="text-lg font-semibold mb-4">{t('infrastructure.servers.resources.resourcePools')}</h3>
              <div className="space-y-4">
                {resourcePools.map(pool => (
                  <div key={pool.id} className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-semibold">{pool.name}</h4>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {t(`infrastructure.servers.resources.${pool.type}`)} - {t(`infrastructure.servers.resources.priority.${pool.priority}`)}
                        </p>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        pool.priority === 'high' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                        pool.priority === 'medium' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                        'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                      }`}>
                        {t(`infrastructure.servers.resources.priority.${pool.priority}`)}
                      </span>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{t('infrastructure.servers.resources.allocated')}: {pool.allocatedCapacity}</span>
                        <span>{t('infrastructure.servers.resources.reserved')}: {pool.reservedCapacity}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-600">
                        <div className="flex h-2 rounded-full overflow-hidden">
                          <div 
                            className="bg-blue-500" 
                            style={{ width: `${(pool.allocatedCapacity / pool.totalCapacity) * 100}%` }}
                          ></div>
                          <div 
                            className="bg-yellow-500" 
                            style={{ width: `${(pool.reservedCapacity / pool.totalCapacity) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="text-xs text-gray-500">
                        {((pool.allocatedCapacity + pool.reservedCapacity) / pool.totalCapacity * 100).toFixed(1)}% utilized
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
              <h3 className="text-lg font-semibold mb-4">{t('infrastructure.servers.resources.poolAllocation')}</h3>
              <div style={{ height: '300px' }}>
                <Doughnut 
                  data={poolChartData} 
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: 'bottom',
                        labels: {
                          color: textColor,
                          padding: 10
                        }
                      }
                    }
                  }}
                />
              </div>
            </div>
          </div>

          <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">{t('infrastructure.servers.resources.poolDetails')}</h3>
              <button className={`px-4 py-2 rounded-lg font-medium ${
                theme === 'dark'
                  ? 'bg-green-600 hover:bg-green-700 text-white'
                  : 'bg-green-500 hover:bg-green-600 text-white'
              }`}>
                {t('infrastructure.servers.resources.createPool')}
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className={`${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.resources.poolName')}</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.resources.type')}</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.resources.servers')}</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.resources.capacity')}</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.resources.utilization')}</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.resources.actions')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {resourcePools.map(pool => (
                    <tr key={pool.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td className="px-4 py-3 font-medium">{pool.name}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'
                        }`}>
                          {t(`infrastructure.servers.resources.${pool.type}`)}
                        </span>
                      </td>
                      <td className="px-4 py-3">{pool.servers.length}</td>
                      <td className="px-4 py-3">{pool.totalCapacity.toLocaleString()}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                            <div 
                              className="bg-blue-500 h-2 rounded-full" 
                              style={{ width: `${((pool.allocatedCapacity + pool.reservedCapacity) / pool.totalCapacity) * 100}%` }}
                            ></div>
                          </div>
                          <span className="text-sm">
                            {((pool.allocatedCapacity + pool.reservedCapacity) / pool.totalCapacity * 100).toFixed(0)}%
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button className="text-blue-500 hover:text-blue-700 text-sm">
                            {t('infrastructure.servers.resources.edit')}
                          </button>
                          <button className="text-red-500 hover:text-red-700 text-sm">
                            {t('infrastructure.servers.resources.delete')}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* Capacity Planning */}
      {selectedView === 'planning' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
            <h3 className="text-lg font-semibold mb-4">{t('infrastructure.servers.resources.capacityProjection')}</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.resources.currentMonth')}</p>
                  <p className="text-2xl font-bold text-blue-600">78%</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.resources.nextMonth')}</p>
                  <p className="text-2xl font-bold text-yellow-600">85%</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.resources.threeMonths')}</p>
                  <p className="text-2xl font-bold text-red-600">92%</p>
                </div>
              </div>
              
              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-red-900/20 border-red-800' : 'bg-red-50 border-red-200'} border`}>
                <h4 className="font-semibold text-red-700 dark:text-red-400 mb-2">
                  {t('infrastructure.servers.resources.capacityAlert')}
                </h4>
                <p className="text-sm text-red-600 dark:text-red-400">
                  {t('infrastructure.servers.resources.capacityAlertMessage')}
                </p>
              </div>
            </div>
          </div>

          <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
            <h3 className="text-lg font-semibold mb-4">{t('infrastructure.servers.resources.recommendations')}</h3>
            <div className="space-y-4">
              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-blue-900/20 border-blue-800' : 'bg-blue-50 border-blue-200'} border`}>
                <h4 className="font-semibold text-blue-700 dark:text-blue-400 mb-2">
                  {t('infrastructure.servers.resources.addCapacity')}
                </h4>
                <p className="text-sm text-blue-600 dark:text-blue-400 mb-2">
                  {t('infrastructure.servers.resources.addCapacityMessage')}
                </p>
                <button className="text-sm bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">
                  {t('infrastructure.servers.resources.planExpansion')}
                </button>
              </div>
              
              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-green-900/20 border-green-800' : 'bg-green-50 border-green-200'} border`}>
                <h4 className="font-semibold text-green-700 dark:text-green-400 mb-2">
                  {t('infrastructure.servers.resources.optimizeUsage')}
                </h4>
                <p className="text-sm text-green-600 dark:text-green-400 mb-2">
                  {t('infrastructure.servers.resources.optimizeUsageMessage')}
                </p>
                <button className="text-sm bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700">
                  {t('infrastructure.servers.resources.runOptimization')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ResourceAllocation
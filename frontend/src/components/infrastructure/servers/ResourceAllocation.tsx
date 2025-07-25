import { useState } from 'react'
import { useTranslation } from 'react-i18next'
<<<<<<< HEAD
import { useTheme } from '../../../hooks/useTheme'
import { useLanguage } from '../../../hooks/useLanguage'
import { Server } from '../../../data/mockServerData'
import { Doughnut, Bar } from 'react-chartjs-2'
=======
import { useLanguage } from '../../../hooks/useLanguage'
import { useTheme } from '../../../hooks/useTheme'
import { Server } from '../../../data/mockServerData'
import { Bar, Doughnut } from 'react-chartjs-2'
>>>>>>> origin/main
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
<<<<<<< HEAD
  Legend,
  ChartOptions
=======
  Legend
>>>>>>> origin/main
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

<<<<<<< HEAD
interface Props {
  servers: Server[]
}

const ResourceAllocation = ({ servers }: Props) => {
  const { t } = useTranslation('common')
  const { theme } = useTheme()
  const { language } = useLanguage()
  const isRTL = language === 'fa'
  
  const [selectedResource, setSelectedResource] = useState<'compute' | 'storage' | 'network'>('compute')

  // Calculate total resources
  const calculateTotalResources = () => {
    const totalCPU = servers.reduce((sum, s) => sum + s.specifications.cpu.cores, 0)
    const totalMemory = servers.reduce((sum, s) => sum + s.specifications.memory.total, 0)
    const totalStorage = servers.reduce((sum, s) => sum + s.specifications.storage.total, 0)
    const totalNetwork = servers.reduce((sum, s) => 
      sum + s.specifications.network.interfaces.reduce((ifSum, iface) => ifSum + iface.speed, 0), 0
    )

    const usedCPU = servers.reduce((sum, s) => 
      sum + (s.specifications.cpu.cores * s.specifications.cpu.usage / 100), 0
    )
    const usedMemory = servers.reduce((sum, s) => sum + s.specifications.memory.used, 0)
    const usedStorage = servers.reduce((sum, s) => sum + s.specifications.storage.used, 0)
    const usedNetwork = servers.reduce((sum, s) => 
      sum + s.specifications.network.interfaces.reduce((ifSum, iface) => 
        ifSum + (iface.speed * iface.utilization / 100), 0
      ), 0
    )

    return {
      cpu: { total: totalCPU, used: usedCPU, unit: 'cores' },
      memory: { total: totalMemory, used: usedMemory, unit: 'GB' },
      storage: { total: totalStorage, used: usedStorage, unit: 'GB' },
      network: { total: totalNetwork, used: usedNetwork, unit: 'Gbps' }
    }
  }

  const resources = calculateTotalResources()

  // Resource utilization data for doughnut chart
  const getResourceUtilization = () => {
    const resource = selectedResource === 'compute' ? resources.cpu :
                    selectedResource === 'storage' ? resources.storage :
                    resources.network

    return {
      labels: [
        t('infrastructure.servers.resources.used'),
        t('infrastructure.servers.resources.available')
      ],
      datasets: [{
        data: [resource.used, resource.total - resource.used],
        backgroundColor: [
          selectedResource === 'compute' ? 'rgba(59, 130, 246, 0.8)' :
          selectedResource === 'storage' ? 'rgba(168, 85, 247, 0.8)' :
          'rgba(34, 197, 94, 0.8)',
          'rgba(156, 163, 175, 0.3)'
        ],
        borderWidth: 0
      }]
    }
  }

  // Server resource distribution
  const getServerResourceDistribution = () => {
    const data = selectedResource === 'compute' 
      ? servers.map(s => s.specifications.cpu.cores * s.specifications.cpu.usage / 100)
      : selectedResource === 'storage'
      ? servers.map(s => s.specifications.storage.used)
      : servers.map(s => s.specifications.network.interfaces.reduce((sum, iface) => 
          sum + (iface.speed * iface.utilization / 100), 0))

    return {
      labels: servers.map(s => s.hostname),
      datasets: [{
        label: selectedResource === 'compute' ? t('infrastructure.servers.resources.cpuCores') :
               selectedResource === 'storage' ? t('infrastructure.servers.resources.storage') :
               t('infrastructure.servers.resources.bandwidth'),
        data,
        backgroundColor: 'rgba(59, 130, 246, 0.8)'
      }]
    }
  }

  const doughnutOptions: ChartOptions<'doughnut'> = {
=======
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
>>>>>>> origin/main
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
<<<<<<< HEAD
        position: 'bottom',
        labels: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' }
=======
        position: 'top' as const,
        labels: {
          color: textColor
>>>>>>> origin/main
        }
      },
      tooltip: {
        callbacks: {
<<<<<<< HEAD
          label: (context) => {
            const label = context.label || ''
            const value = context.parsed
            const total = context.dataset.data.reduce((a, b) => a + b, 0)
            const percentage = ((value / total) * 100).toFixed(1)
            return `${label}: ${value.toFixed(1)} (${percentage}%)`
          }
        }
      }
    }
  }

  const barOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      x: {
        ticks: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' }
        },
        grid: {
          display: false
        }
      },
      y: {
        ticks: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' }
        },
        grid: {
          color: theme === 'dark' ? '#374151' : '#e5e7eb'
=======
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
>>>>>>> origin/main
        }
      }
    }
  }

<<<<<<< HEAD
  // Calculate allocation efficiency
  const getAllocationEfficiency = () => {
    const cpuEfficiency = (resources.cpu.used / resources.cpu.total) * 100
    const memoryEfficiency = (resources.memory.used / resources.memory.total) * 100
    const storageEfficiency = (resources.storage.used / resources.storage.total) * 100
    const networkEfficiency = (resources.network.used / resources.network.total) * 100

    return {
      cpu: cpuEfficiency,
      memory: memoryEfficiency,
      storage: storageEfficiency,
      network: networkEfficiency,
      overall: (cpuEfficiency + memoryEfficiency + storageEfficiency + networkEfficiency) / 4
    }
  }

  const efficiency = getAllocationEfficiency()

  return (
    <div className={`space-y-6 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Resource Overview */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.servers.resources.overview')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {t('infrastructure.servers.resources.cpu')}
              </span>
              <span className={`text-sm font-medium ${
                efficiency.cpu > 80 ? 'text-red-600' :
                efficiency.cpu > 60 ? 'text-yellow-600' :
                'text-green-600'
              }`}>
                {efficiency.cpu.toFixed(1)}%
              </span>
            </div>
            <p className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {resources.cpu.used.toFixed(0)} / {resources.cpu.total} {resources.cpu.unit}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {t('infrastructure.servers.resources.memory')}
              </span>
              <span className={`text-sm font-medium ${
                efficiency.memory > 80 ? 'text-red-600' :
                efficiency.memory > 60 ? 'text-yellow-600' :
                'text-green-600'
              }`}>
                {efficiency.memory.toFixed(1)}%
              </span>
            </div>
            <p className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {resources.memory.used} / {resources.memory.total} {resources.memory.unit}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {t('infrastructure.servers.resources.storage')}
              </span>
              <span className={`text-sm font-medium ${
                efficiency.storage > 80 ? 'text-red-600' :
                efficiency.storage > 60 ? 'text-yellow-600' :
                'text-green-600'
              }`}>
                {efficiency.storage.toFixed(1)}%
              </span>
            </div>
            <p className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {(resources.storage.used / 1000).toFixed(1)} / {(resources.storage.total / 1000).toFixed(1)} TB
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {t('infrastructure.servers.resources.network')}
              </span>
              <span className={`text-sm font-medium ${
                efficiency.network > 80 ? 'text-red-600' :
                efficiency.network > 60 ? 'text-yellow-600' :
                'text-green-600'
              }`}>
                {efficiency.network.toFixed(1)}%
              </span>
            </div>
            <p className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {resources.network.used.toFixed(1)} / {resources.network.total} {resources.network.unit}
            </p>
          </div>
        </div>
      </div>

      {/* Resource Allocation Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <div className="flex justify-between items-center mb-4">
            <h4 className={`text-md font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {t('infrastructure.servers.resources.utilization')}
            </h4>
            <select
              value={selectedResource}
              onChange={(e) => setSelectedResource(e.target.value as any)}
              className={`px-3 py-1 rounded-lg border text-sm ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            >
              <option value="compute">{t('infrastructure.servers.resources.compute')}</option>
              <option value="storage">{t('infrastructure.servers.resources.storage')}</option>
              <option value="network">{t('infrastructure.servers.resources.network')}</option>
            </select>
          </div>
          <div className="h-64">
            <Doughnut data={getResourceUtilization()} options={doughnutOptions} />
          </div>
        </div>

        <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <h4 className={`text-md font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.servers.resources.distribution')}
          </h4>
          <div className="h-64">
            <Bar data={getServerResourceDistribution()} options={barOptions} />
          </div>
        </div>
      </div>

      {/* Allocation Details */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.servers.resources.allocationDetails')}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.resources.server')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.resources.cpu')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.resources.memory')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.resources.storage')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.resources.network')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.resources.efficiency')}
                </th>
              </tr>
            </thead>
            <tbody>
              {servers.map((server) => {
                const cpuUsage = server.specifications.cpu.usage
                const memoryUsage = (server.specifications.memory.used / server.specifications.memory.total) * 100
                const storageUsage = (server.specifications.storage.used / server.specifications.storage.total) * 100
                const networkUsage = server.specifications.network.interfaces.reduce((avg, iface) => 
                  avg + iface.utilization, 0) / server.specifications.network.interfaces.length
                const overallEfficiency = (cpuUsage + memoryUsage + storageUsage + networkUsage) / 4

                return (
                  <tr key={server.id} className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                    <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                      <div>
                        <p className="font-medium">{server.hostname}</p>
                        <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                          {server.ipAddress}
                        </p>
                      </div>
                    </td>
                    <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                      <div>
                        <p className={`font-medium ${
                          cpuUsage > 80 ? 'text-red-600' :
                          cpuUsage > 60 ? 'text-yellow-600' :
                          'text-green-600'
                        }`}>
                          {cpuUsage}%
                        </p>
                        <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                          {server.specifications.cpu.cores} cores
                        </p>
                      </div>
                    </td>
                    <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                      <div>
                        <p className={`font-medium ${
                          memoryUsage > 80 ? 'text-red-600' :
                          memoryUsage > 60 ? 'text-yellow-600' :
                          'text-green-600'
                        }`}>
                          {memoryUsage.toFixed(1)}%
                        </p>
                        <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                          {server.specifications.memory.used}/{server.specifications.memory.total}GB
                        </p>
                      </div>
                    </td>
                    <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                      <div>
                        <p className={`font-medium ${
                          storageUsage > 80 ? 'text-red-600' :
                          storageUsage > 60 ? 'text-yellow-600' :
                          'text-green-600'
                        }`}>
                          {storageUsage.toFixed(1)}%
                        </p>
                        <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                          {server.specifications.storage.used}/{server.specifications.storage.total}GB
                        </p>
                      </div>
                    </td>
                    <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                      <div>
                        <p className={`font-medium ${
                          networkUsage > 80 ? 'text-red-600' :
                          networkUsage > 60 ? 'text-yellow-600' :
                          'text-green-600'
                        }`}>
                          {networkUsage.toFixed(1)}%
                        </p>
                        <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                          {server.specifications.network.interfaces.reduce((sum, iface) => sum + iface.speed, 0)} Gbps
                        </p>
                      </div>
                    </td>
                    <td className={`px-4 py-3 text-sm font-medium ${
                      overallEfficiency > 70 ? 'text-green-600' :
                      overallEfficiency > 50 ? 'text-yellow-600' :
                      'text-red-600'
                    }`}>
                      {overallEfficiency.toFixed(1)}%
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recommendations */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.servers.resources.recommendations')}
        </h3>
        <div className="space-y-3">
          {efficiency.overall < 40 && (
            <div className={`p-3 rounded-lg ${theme === 'dark' ? 'bg-red-900/20' : 'bg-red-50'} flex items-start gap-3`}>
              <span className="text-lg">⚠️</span>
              <div>
                <p className={`font-medium ${theme === 'dark' ? 'text-red-400' : 'text-red-700'}`}>
                  {t('infrastructure.servers.resources.lowUtilization')}
                </p>
                <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-red-300' : 'text-red-600'}`}>
                  {t('infrastructure.servers.resources.consolidateWorkloads')}
                </p>
              </div>
            </div>
          )}
          {efficiency.overall > 80 && (
            <div className={`p-3 rounded-lg ${theme === 'dark' ? 'bg-yellow-900/20' : 'bg-yellow-50'} flex items-start gap-3`}>
              <span className="text-lg">📈</span>
              <div>
                <p className={`font-medium ${theme === 'dark' ? 'text-yellow-400' : 'text-yellow-700'}`}>
                  {t('infrastructure.servers.resources.highUtilization')}
                </p>
                <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-yellow-300' : 'text-yellow-600'}`}>
                  {t('infrastructure.servers.resources.considerExpansion')}
                </p>
              </div>
            </div>
          )}
          {servers.filter(s => s.specifications.cpu.usage < 20).length > 0 && (
            <div className={`p-3 rounded-lg ${theme === 'dark' ? 'bg-blue-900/20' : 'bg-blue-50'} flex items-start gap-3`}>
              <span className="text-lg">💡</span>
              <div>
                <p className={`font-medium ${theme === 'dark' ? 'text-blue-400' : 'text-blue-700'}`}>
                  {t('infrastructure.servers.resources.underutilizedServers')}
                </p>
                <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-blue-300' : 'text-blue-600'}`}>
                  {servers.filter(s => s.specifications.cpu.usage < 20).length} servers are using less than 20% CPU
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
=======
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
>>>>>>> origin/main
    </div>
  )
}

export default ResourceAllocation
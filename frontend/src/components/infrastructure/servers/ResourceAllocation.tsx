import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { useLanguage } from '../../../hooks/useLanguage'
import { Server } from '../../../data/mockServerData'
import { Doughnut, Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions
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

interface Props {
  servers: Server[]
}

const ResourceAllocation = ({ servers }: Props) => {
  const { t } = useTranslation('common')
  const { theme } = useTheme()
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'
  
  const [selectedResource, setSelectedResource] = useState<'cpu' | 'memory' | 'storage'>('cpu')

  // Calculate total resources
  const calculateTotalResources = () => {
    const total = {
      cpu: servers.reduce((sum, s) => sum + s.specifications.cpu.cores, 0),
      memory: servers.reduce((sum, s) => sum + s.specifications.memory.total, 0),
      storage: servers.reduce((sum, s) => sum + s.specifications.storage.total, 0)
    }

    const used = {
      cpu: servers.reduce((sum, s) => sum + (s.specifications.cpu.cores * s.specifications.cpu.usage / 100), 0),
      memory: servers.reduce((sum, s) => sum + s.specifications.memory.used, 0),
      storage: servers.reduce((sum, s) => sum + s.specifications.storage.used, 0)
    }

    const available = {
      cpu: total.cpu - used.cpu,
      memory: total.memory - used.memory,
      storage: total.storage - used.storage
    }

    return { total, used, available }
  }

  const resources = calculateTotalResources()

  // Resource allocation by server type
  const getResourceByType = () => {
    const types: Record<string, { cpu: number; memory: number; storage: number }> = {}
    
    servers.forEach(server => {
      if (!types[server.type]) {
        types[server.type] = { cpu: 0, memory: 0, storage: 0 }
      }
      types[server.type].cpu += server.specifications.cpu.cores
      types[server.type].memory += server.specifications.memory.total
      types[server.type].storage += server.specifications.storage.total
    })

    return types
  }

  const resourcesByType = getResourceByType()

  // Doughnut chart data
  const getDoughnutData = () => {
    const data = selectedResource === 'cpu' 
      ? { used: resources.used.cpu, available: resources.available.cpu, unit: 'cores' }
      : selectedResource === 'memory'
      ? { used: resources.used.memory, available: resources.available.memory, unit: 'GB' }
      : { used: resources.used.storage, available: resources.available.storage, unit: 'TB' }

    return {
      labels: [
        t('infrastructure.servers.allocation.used'),
        t('infrastructure.servers.allocation.available')
      ],
      datasets: [{
        data: [data.used, data.available],
        backgroundColor: [
          'rgba(239, 68, 68, 0.8)',
          'rgba(34, 197, 94, 0.8)'
        ],
        borderWidth: 0
      }]
    }
  }

  // Bar chart data
  const getBarData = () => {
    const labels = Object.keys(resourcesByType)
    const data = selectedResource === 'cpu'
      ? labels.map(type => resourcesByType[type].cpu)
      : selectedResource === 'memory'
      ? labels.map(type => resourcesByType[type].memory)
      : labels.map(type => resourcesByType[type].storage)

    return {
      labels: labels.map(type => t(`infrastructure.servers.types.${type}`)),
      datasets: [{
        label: t(`infrastructure.servers.allocation.${selectedResource}`),
        data,
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderColor: 'rgba(59, 130, 246, 1)',
        borderWidth: 1
      }]
    }
  }

  const doughnutOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' }
        }
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const label = context.label || ''
            const value = context.parsed
            const unit = selectedResource === 'cpu' ? 'cores' : 
                        selectedResource === 'memory' ? 'GB' : 'TB'
            return `${label}: ${value.toFixed(1)} ${unit}`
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
          font: { family: isRTL ? 'Vazir' : 'inherit' },
          callback: (value) => {
            const unit = selectedResource === 'cpu' ? 'cores' : 
                        selectedResource === 'memory' ? 'GB' : 'TB'
            return `${value} ${unit}`
          }
        },
        grid: {
          color: theme === 'dark' ? '#374151' : '#e5e7eb'
        }
      }
    }
  }

  // Calculate allocation efficiency
  const getEfficiency = (resource: 'cpu' | 'memory' | 'storage') => {
    const usage = (resources.used[resource] / resources.total[resource]) * 100
    return {
      percentage: usage,
      status: usage > 85 ? 'critical' : usage > 70 ? 'warning' : 'good',
      color: usage > 85 ? 'text-red-600' : usage > 70 ? 'text-yellow-600' : 'text-green-600'
    }
  }

  return (
    <div className={`space-y-6 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Resource Type Selector */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.servers.allocation.title')}
          </h3>
          <div className="flex gap-2">
            {(['cpu', 'memory', 'storage'] as const).map(resource => (
              <button
                key={resource}
                onClick={() => setSelectedResource(resource)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedResource === resource
                    ? theme === 'dark' ? 'bg-gray-700 text-white' : 'bg-gray-200 text-gray-900'
                    : theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {t(`infrastructure.servers.allocation.${resource}`)}
              </button>
            ))}
          </div>
        </div>

        {/* Resource Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('infrastructure.servers.allocation.total')}
            </p>
            <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {resources.total[selectedResource].toFixed(0)}
              <span className="text-sm ml-1">
                {selectedResource === 'cpu' ? 'cores' : selectedResource === 'memory' ? 'GB' : 'TB'}
              </span>
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('infrastructure.servers.allocation.used')}
            </p>
            <p className={`text-2xl font-bold ${getEfficiency(selectedResource).color}`}>
              {resources.used[selectedResource].toFixed(0)}
              <span className="text-sm ml-1">
                ({getEfficiency(selectedResource).percentage.toFixed(1)}%)
              </span>
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('infrastructure.servers.allocation.available')}
            </p>
            <p className={`text-2xl font-bold text-green-600`}>
              {resources.available[selectedResource].toFixed(0)}
              <span className="text-sm ml-1">
                {selectedResource === 'cpu' ? 'cores' : selectedResource === 'memory' ? 'GB' : 'TB'}
              </span>
            </p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="h-64">
            <h4 className={`text-md font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {t('infrastructure.servers.allocation.utilization')}
            </h4>
            <Doughnut data={getDoughnutData()} options={doughnutOptions} />
          </div>
          <div className="h-64">
            <h4 className={`text-md font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {t('infrastructure.servers.allocation.byType')}
            </h4>
            <Bar data={getBarData()} options={barOptions} />
          </div>
        </div>
      </div>

      {/* Detailed Allocation Table */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.servers.allocation.details')}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.allocation.server')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.allocation.type')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.allocation.cpu')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.allocation.memory')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.allocation.storage')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.allocation.efficiency')}
                </th>
              </tr>
            </thead>
            <tbody>
              {servers.map((server) => {
                const cpuUsage = server.specifications.cpu.usage
                const memoryUsage = (server.specifications.memory.used / server.specifications.memory.total) * 100
                const storageUsage = (server.specifications.storage.used / server.specifications.storage.total) * 100
                const avgEfficiency = (cpuUsage + memoryUsage + storageUsage) / 3
                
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
                      {t(`infrastructure.servers.types.${server.type}`)}
                    </td>
                    <td className={`px-4 py-3 text-sm`}>
                      <div>
                        <p className={cpuUsage > 85 ? 'text-red-600' : cpuUsage > 70 ? 'text-yellow-600' : 'text-green-600'}>
                          {cpuUsage}%
                        </p>
                        <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                          {server.specifications.cpu.cores} cores
                        </p>
                      </div>
                    </td>
                    <td className={`px-4 py-3 text-sm`}>
                      <div>
                        <p className={memoryUsage > 85 ? 'text-red-600' : memoryUsage > 70 ? 'text-yellow-600' : 'text-green-600'}>
                          {memoryUsage.toFixed(1)}%
                        </p>
                        <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                          {server.specifications.memory.used}/{server.specifications.memory.total}GB
                        </p>
                      </div>
                    </td>
                    <td className={`px-4 py-3 text-sm`}>
                      <div>
                        <p className={storageUsage > 85 ? 'text-red-600' : storageUsage > 70 ? 'text-yellow-600' : 'text-green-600'}>
                          {storageUsage.toFixed(1)}%
                        </p>
                        <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                          {server.specifications.storage.used}/{server.specifications.storage.total}TB
                        </p>
                      </div>
                    </td>
                    <td className={`px-4 py-3 text-sm`}>
                      <div className="flex items-center">
                        <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                          <div 
                            className={`h-2 rounded-full ${
                              avgEfficiency > 85 ? 'bg-red-600' :
                              avgEfficiency > 70 ? 'bg-yellow-600' :
                              'bg-green-600'
                            }`}
                            style={{ width: `${avgEfficiency}%` }}
                          ></div>
                        </div>
                        <span className={`ml-2 text-xs font-medium ${
                          avgEfficiency > 85 ? 'text-red-600' :
                          avgEfficiency > 70 ? 'text-yellow-600' :
                          'text-green-600'
                        }`}>
                          {avgEfficiency.toFixed(0)}%
                        </span>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default ResourceAllocation
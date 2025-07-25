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
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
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
        }
      }
    }
  }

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
    </div>
  )
}

export default ResourceAllocation
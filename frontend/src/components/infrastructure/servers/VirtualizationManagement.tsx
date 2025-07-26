import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { useLanguage } from '../../../hooks/useLanguage'
import { Server } from '../../../data/mockServerData'
import { Doughnut, Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions
} from 'chart.js'

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

interface Props {
  servers: Server[]
}

const VirtualizationManagement = ({ servers }: Props) => {
  const { t } = useTranslation('common')
  const { theme } = useTheme()
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'
  
  const virtualServers = servers.filter(s => s.type === 'virtual')
  const physicalServers = servers.filter(s => s.type === 'physical' && s.virtualization)
  
  // const [selectedHypervisor, setSelectedHypervisor] = useState<string>('all')
  const [showCreateVM, setShowCreateVM] = useState(false)

  // Calculate virtualization metrics
  const calculateVirtualizationMetrics = () => {
    const totalVMs = virtualServers.length
    const totalHypervisors = physicalServers.filter(s => s.virtualization).length
    const totalVCPUs = physicalServers.reduce((sum, s) => sum + (s.virtualization?.totalVCPUs || 0), 0)
    const totalVMemory = physicalServers.reduce((sum, s) => sum + (s.virtualization?.totalVMemory || 0), 0)
    const avgOvercommit = physicalServers.reduce((sum, s) => sum + (s.virtualization?.overcommitRatio || 0), 0) / (totalHypervisors || 1)
    
    return { totalVMs, totalHypervisors, totalVCPUs, totalVMemory, avgOvercommit }
  }

  const metrics = calculateVirtualizationMetrics()

  // Hypervisor distribution
  const hypervisorData = {
    labels: ['VMware', 'KVM', 'Hyper-V', 'Xen'],
    datasets: [{
      data: [
        physicalServers.filter(s => s.virtualization?.hypervisor === 'VMware').length,
        physicalServers.filter(s => s.virtualization?.hypervisor === 'KVM').length,
        physicalServers.filter(s => s.virtualization?.hypervisor === 'Hyper-V').length,
        physicalServers.filter(s => s.virtualization?.hypervisor === 'Xen').length
      ],
      backgroundColor: [
        'rgba(59, 130, 246, 0.8)',
        'rgba(34, 197, 94, 0.8)',
        'rgba(168, 85, 247, 0.8)',
        'rgba(251, 191, 36, 0.8)'
      ],
      borderWidth: 0
    }]
  }

  // Resource allocation per hypervisor
  const resourceData = {
    labels: physicalServers.filter(s => s.virtualization).map(s => s.hostname),
    datasets: [
      {
        label: t('infrastructure.servers.virtualization.vcpus'),
        data: physicalServers.filter(s => s.virtualization).map(s => s.virtualization?.totalVCPUs || 0),
        backgroundColor: 'rgba(59, 130, 246, 0.8)'
      },
      {
        label: t('infrastructure.servers.virtualization.vmemory'),
        data: physicalServers.filter(s => s.virtualization).map(s => s.virtualization?.totalVMemory || 0),
        backgroundColor: 'rgba(34, 197, 94, 0.8)'
      }
    ]
  }

  const chartOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' }
        }
      }
    }
  }

  const barOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' }
        }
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

  return (
    <div className={`space-y-6 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Virtualization Overview */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.servers.virtualization.overview')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.virtualization.totalVMs')}
            </h4>
            <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {metrics.totalVMs}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.virtualization.hypervisors')}
            </h4>
            <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {metrics.totalHypervisors}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.virtualization.totalVCPUs')}
            </h4>
            <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {metrics.totalVCPUs}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.virtualization.totalVMemory')}
            </h4>
            <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {metrics.totalVMemory} GB
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.virtualization.avgOvercommit')}
            </h4>
            <p className={`text-2xl font-bold ${metrics.avgOvercommit > 2 ? 'text-yellow-600' : 'text-green-600'}`}>
              {metrics.avgOvercommit.toFixed(1)}x
            </p>
          </div>
        </div>
      </div>

      {/* Virtual Machines List */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.servers.virtualization.virtualMachines')}
          </h3>
          <button
            onClick={() => setShowCreateVM(true)}
            className={`px-4 py-2 rounded-lg ${
              theme === 'dark'
                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                : 'bg-blue-500 hover:bg-blue-600 text-white'
            } transition-colors`}
          >
            {t('infrastructure.servers.virtualization.createVM')}
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.virtualization.vmName')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.virtualization.status')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.virtualization.vcpus')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.virtualization.memory')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.virtualization.storage')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.virtualization.actions')}
                </th>
              </tr>
            </thead>
            <tbody>
              {virtualServers.map((vm) => (
                <tr key={vm.id} className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                  <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                    {vm.hostname}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      vm.status === 'online' 
                        ? 'bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400'
                        : 'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400'
                    }`}>
                      {t(`infrastructure.servers.status.${vm.status}`)}
                    </span>
                  </td>
                  <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                    {vm.specifications.cpu.cores}
                  </td>
                  <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                    {vm.specifications.memory.total} GB
                  </td>
                  <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                    {vm.specifications.storage.total} TB
                  </td>
                  <td className="px-4 py-3">
                    <button className={`text-sm ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'} hover:underline mr-2`}>
                      {t('infrastructure.servers.virtualization.manage')}
                    </button>
                    <button className={`text-sm ${theme === 'dark' ? 'text-green-400' : 'text-green-600'} hover:underline mr-2`}>
                      {t('infrastructure.servers.virtualization.console')}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Hypervisor Distribution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.servers.virtualization.hypervisorDistribution')}
          </h3>
          <div className="h-64">
            <Doughnut data={hypervisorData} options={chartOptions} />
          </div>
        </div>

        <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.servers.virtualization.resourceAllocation')}
          </h3>
          <div className="h-64">
            <Bar data={resourceData} options={barOptions} />
          </div>
        </div>
      </div>

      {/* Create VM Modal */}
      {showCreateVM && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`p-6 rounded-lg shadow-xl max-w-2xl w-full ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {t('infrastructure.servers.virtualization.createVM')}
            </h3>
            <div className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.virtualization.vmName')}
                </label>
                <input
                  type="text"
                  className={`w-full px-4 py-2 rounded-lg border ${
                    theme === 'dark' 
                      ? 'bg-gray-700 border-gray-600 text-white' 
                      : 'bg-white border-gray-300 text-gray-900'
                  } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    {t('infrastructure.servers.virtualization.vcpus')}
                  </label>
                  <input
                    type="number"
                    min="1"
                    className={`w-full px-4 py-2 rounded-lg border ${
                      theme === 'dark' 
                        ? 'bg-gray-700 border-gray-600 text-white' 
                        : 'bg-white border-gray-300 text-gray-900'
                    } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    {t('infrastructure.servers.virtualization.memory')} (GB)
                  </label>
                  <input
                    type="number"
                    min="1"
                    className={`w-full px-4 py-2 rounded-lg border ${
                      theme === 'dark' 
                        ? 'bg-gray-700 border-gray-600 text-white' 
                        : 'bg-white border-gray-300 text-gray-900'
                    } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setShowCreateVM(false)}
                  className={`px-4 py-2 rounded-lg ${
                    theme === 'dark'
                      ? 'bg-gray-600 hover:bg-gray-700 text-white'
                      : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                  } transition-colors`}
                >
                  {t('common.cancel')}
                </button>
                <button
                  onClick={() => setShowCreateVM(false)}
                  className={`px-4 py-2 rounded-lg ${
                    theme === 'dark'
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
                      : 'bg-blue-500 hover:bg-blue-600 text-white'
                  } transition-colors`}
                >
                  {t('common.create')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default VirtualizationManagement
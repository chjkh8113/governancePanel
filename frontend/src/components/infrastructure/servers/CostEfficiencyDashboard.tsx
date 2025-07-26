import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { useLanguage } from '../../../hooks/useLanguage'
import { Server } from '../../../data/mockServerData'
import { Bar, Doughnut, Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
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
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

interface Props {
  servers: Server[]
}

const CostEfficiencyDashboard = ({ servers }: Props) => {
  const { t } = useTranslation('common')
  const { theme } = useTheme()
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'
  
  const [selectedPeriod, setSelectedPeriod] = useState<'monthly' | 'quarterly' | 'yearly'>('monthly')
  const [showOptimizationModal, setShowOptimizationModal] = useState(false)

  // Calculate cost metrics
  const calculateCostMetrics = () => {
    const totalPowerCost = servers.reduce((sum, s) => sum + s.costs.monthlyPower, 0)
    const totalMaintenanceCost = servers.reduce((sum, s) => sum + s.costs.monthlyMaintenance, 0)
    const totalLicenseCost = servers.reduce((sum, s) => sum + s.costs.monthlyLicense, 0)
    const totalDepreciation = servers.reduce((sum, s) => sum + s.costs.depreciationValue, 0)
    const totalMonthlyCost = totalPowerCost + totalMaintenanceCost + totalLicenseCost
    
    const avgUtilization = servers.reduce((sum, s) => sum + s.specifications.cpu.usage, 0) / servers.length
    const underutilizedServers = servers.filter(s => s.specifications.cpu.usage < 30).length
    
    return {
      totalPowerCost,
      totalMaintenanceCost,
      totalLicenseCost,
      totalDepreciation,
      totalMonthlyCost,
      avgUtilization,
      underutilizedServers
    }
  }

  const metrics = calculateCostMetrics()

  // Cost breakdown chart
  const costBreakdownData = {
    labels: [
      t('infrastructure.servers.costs.power'),
      t('infrastructure.servers.costs.maintenance'),
      t('infrastructure.servers.costs.license')
    ],
    datasets: [{
      data: [metrics.totalPowerCost, metrics.totalMaintenanceCost, metrics.totalLicenseCost],
      backgroundColor: [
        'rgba(239, 68, 68, 0.8)',
        'rgba(251, 191, 36, 0.8)',
        'rgba(59, 130, 246, 0.8)'
      ],
      borderWidth: 0
    }]
  }

  // Cost per server chart
  const costPerServerData = {
    labels: servers.map(s => s.hostname),
    datasets: [
      {
        label: t('infrastructure.servers.costs.power'),
        data: servers.map(s => s.costs.monthlyPower),
        backgroundColor: 'rgba(239, 68, 68, 0.8)'
      },
      {
        label: t('infrastructure.servers.costs.maintenance'),
        data: servers.map(s => s.costs.monthlyMaintenance),
        backgroundColor: 'rgba(251, 191, 36, 0.8)'
      },
      {
        label: t('infrastructure.servers.costs.license'),
        data: servers.map(s => s.costs.monthlyLicense),
        backgroundColor: 'rgba(59, 130, 246, 0.8)'
      }
    ]
  }

  // Generate trend data (mock)
  const generateTrendData = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
    const baseValue = metrics.totalMonthlyCost
    
    return {
      labels: months,
      datasets: [{
        label: t('infrastructure.servers.costs.totalCost'),
        data: months.map((_, i) => baseValue * (1 - i * 0.02) + Math.random() * 500 - 250),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
        fill: true
      }]
    }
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
    scales: {
      x: {
        stacked: true,
        ticks: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' }
        },
        grid: {
          display: false
        }
      },
      y: {
        stacked: true,
        ticks: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' },
          callback: (value) => `$${value}`
        },
        grid: {
          color: theme === 'dark' ? '#374151' : '#e5e7eb'
        }
      }
    },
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

  const lineOptions: ChartOptions<'line'> = {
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
          color: theme === 'dark' ? '#374151' : '#e5e7eb'
        }
      },
      y: {
        ticks: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' },
          callback: (value) => `$${value}`
        },
        grid: {
          color: theme === 'dark' ? '#374151' : '#e5e7eb'
        }
      }
    }
  }

  const getPeriodMultiplier = () => {
    switch (selectedPeriod) {
      case 'quarterly': return 3
      case 'yearly': return 12
      default: return 1
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount * getPeriodMultiplier())
  }

  return (
    <div className={`space-y-6 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Cost Overview */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.servers.costs.overview')}
          </h3>
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value as 'monthly' | 'quarterly' | 'yearly')}
            className={`px-4 py-2 rounded-lg border ${
              theme === 'dark' 
                ? 'bg-gray-700 border-gray-600 text-white' 
                : 'bg-white border-gray-300 text-gray-900'
            } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
          >
            <option value="monthly">{t('common.monthly')}</option>
            <option value="quarterly">{t('common.quarterly')}</option>
            <option value="yearly">{t('common.yearly')}</option>
          </select>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.costs.totalCost')}
            </h4>
            <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {formatCurrency(metrics.totalMonthlyCost)}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.costs.costPerServer')}
            </h4>
            <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {formatCurrency(metrics.totalMonthlyCost / servers.length)}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.costs.avgUtilization')}
            </h4>
            <p className={`text-2xl font-bold ${
              metrics.avgUtilization < 50 ? 'text-red-600' : 
              metrics.avgUtilization < 70 ? 'text-yellow-600' : 
              'text-green-600'
            }`}>
              {metrics.avgUtilization.toFixed(1)}%
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.costs.underutilized')}
            </h4>
            <p className={`text-2xl font-bold ${metrics.underutilizedServers > 0 ? 'text-red-600' : 'text-green-600'}`}>
              {metrics.underutilizedServers}
            </p>
          </div>
        </div>
      </div>

      {/* Cost Breakdown and Trend */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.servers.costs.breakdown')}
          </h3>
          <div className="h-64">
            <Doughnut data={costBreakdownData} options={chartOptions} />
          </div>
        </div>

        <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.servers.costs.trend')}
          </h3>
          <div className="h-64">
            <Line data={generateTrendData()} options={lineOptions} />
          </div>
        </div>
      </div>

      {/* Cost per Server Chart */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.servers.costs.perServer')}
        </h3>
        <div className="h-64">
          <Bar data={costPerServerData} options={barOptions} />
        </div>
      </div>

      {/* Efficiency Analysis */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.servers.costs.efficiencyAnalysis')}
          </h3>
          <button
            onClick={() => setShowOptimizationModal(true)}
            className={`px-4 py-2 rounded-lg ${
              theme === 'dark'
                ? 'bg-green-600 hover:bg-green-700 text-white'
                : 'bg-green-500 hover:bg-green-600 text-white'
            } transition-colors`}
          >
            {t('infrastructure.servers.costs.optimizationRecommendations')}
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.costs.server')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.costs.cpuUsage')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.costs.memoryUsage')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.costs.monthlyCost')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.costs.costPerCpu')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.costs.efficiency')}
                </th>
              </tr>
            </thead>
            <tbody>
              {servers.map((server) => {
                const totalCost = server.costs.monthlyPower + server.costs.monthlyMaintenance + server.costs.monthlyLicense
                const memoryUsage = (server.specifications.memory.used / server.specifications.memory.total) * 100
                const efficiency = (server.specifications.cpu.usage + memoryUsage) / 2
                const costPerCpu = totalCost / server.specifications.cpu.cores
                
                return (
                  <tr key={server.id} className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                    <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                      {server.hostname}
                    </td>
                    <td className={`px-4 py-3 text-sm font-medium ${
                      server.specifications.cpu.usage < 30 ? 'text-red-600' :
                      server.specifications.cpu.usage < 60 ? 'text-yellow-600' :
                      'text-green-600'
                    }`}>
                      {server.specifications.cpu.usage}%
                    </td>
                    <td className={`px-4 py-3 text-sm font-medium ${
                      memoryUsage < 30 ? 'text-red-600' :
                      memoryUsage < 60 ? 'text-yellow-600' :
                      'text-green-600'
                    }`}>
                      {memoryUsage.toFixed(1)}%
                    </td>
                    <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                      ${totalCost}
                    </td>
                    <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                      ${costPerCpu.toFixed(2)}
                    </td>
                    <td className={`px-4 py-3 text-sm font-medium ${
                      efficiency < 40 ? 'text-red-600' :
                      efficiency < 70 ? 'text-yellow-600' :
                      'text-green-600'
                    }`}>
                      {efficiency.toFixed(1)}%
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Total Assets Value */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.servers.costs.assetValue')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.costs.totalDepreciation')}
            </h4>
            <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              ${metrics.totalDepreciation.toLocaleString()}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.costs.avgServerAge')}
            </h4>
            <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              3.2 {t('common.years')}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.costs.replacementCost')}
            </h4>
            <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              ${(metrics.totalDepreciation * 1.5).toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Optimization Recommendations Modal */}
      {showOptimizationModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`p-6 rounded-lg shadow-xl max-w-2xl w-full ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {t('infrastructure.servers.costs.optimizationRecommendations')}
              </h3>
              <button
                onClick={() => setShowOptimizationModal(false)}
                className={`text-2xl ${theme === 'dark' ? 'text-gray-400 hover:text-gray-300' : 'text-gray-600 hover:text-gray-700'}`}
              >
                ×
              </button>
            </div>
            <div className="space-y-3">
              <div className={`p-3 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
                <h4 className={`font-medium mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {t('infrastructure.servers.costs.consolidateWorkloads')}
                </h4>
                <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {t('infrastructure.servers.costs.consolidateDesc')}
                </p>
                <p className={`text-sm mt-1 font-medium text-green-600`}>
                  {t('infrastructure.servers.costs.potentialSavings')}: $2,500/{t('common.month')}
                </p>
              </div>
              <div className={`p-3 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
                <h4 className={`font-medium mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {t('infrastructure.servers.costs.rightSizing')}
                </h4>
                <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {t('infrastructure.servers.costs.rightSizingDesc')}
                </p>
                <p className={`text-sm mt-1 font-medium text-green-600`}>
                  {t('infrastructure.servers.costs.potentialSavings')}: $1,800/{t('common.month')}
                </p>
              </div>
              <div className={`p-3 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
                <h4 className={`font-medium mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {t('infrastructure.servers.costs.powerOptimization')}
                </h4>
                <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {t('infrastructure.servers.costs.powerOptimizationDesc')}
                </p>
                <p className={`text-sm mt-1 font-medium text-green-600`}>
                  {t('infrastructure.servers.costs.potentialSavings')}: $800/{t('common.month')}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CostEfficiencyDashboard
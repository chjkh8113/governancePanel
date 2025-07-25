import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '../../../hooks/useLanguage'
import { useTheme } from '../../../hooks/useTheme'
import { Server } from '../../../data/mockServerData'
import { Doughnut, Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

interface HardwareLifecycleProps {
  servers: Server[]
}

const HardwareLifecycle = ({ servers }: HardwareLifecycleProps) => {
  const { t } = useTranslation('common')
  const { language } = useLanguage()
  const { theme } = useTheme()
  const [selectedView, setSelectedView] = useState<'overview' | 'warranty' | 'depreciation' | 'replacement'>('overview')
  const isRTL = language === 'fa'

  const textColor = theme === 'dark' ? '#e5e7eb' : '#374151'
  const gridColor = theme === 'dark' ? '#374151' : '#e5e7eb'

  // Calculate lifecycle statistics
  const calculateLifecycleStats = () => {
    const now = new Date()
    const stats = {
      totalServers: servers.length,
      underWarranty: 0,
      warrantyExpiring: 0,
      warrantyExpired: 0,
      needingReplacement: 0,
      avgAge: 0,
      totalDepreciation: 0,
      plannedReplacements: []
    }

    servers.forEach(server => {
      const purchaseDate = new Date(server.hardware.purchaseDate)
      const warrantyExpiry = new Date(server.hardware.warrantyExpiry)
      const age = (now.getTime() - purchaseDate.getTime()) / (1000 * 60 * 60 * 24 * 365)
      
      stats.avgAge += age

      if (warrantyExpiry > now) {
        stats.underWarranty++
        const monthsUntilExpiry = (warrantyExpiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24 * 30)
        if (monthsUntilExpiry <= 3) {
          stats.warrantyExpiring++
        }
      } else {
        stats.warrantyExpired++
      }

      // Calculate depreciation (assuming 5 year lifecycle)
      const depreciationRate = 0.2 // 20% per year
      const currentValue = server.costs.depreciationValue * Math.pow(1 - depreciationRate, age)
      stats.totalDepreciation += server.costs.depreciationValue - currentValue

      // Check if needs replacement (>4 years old or critical components failing)
      if (age > 4 || server.specifications.storage.disks.some(d => d.health === 'critical')) {
        stats.needingReplacement++
      }
    })

    stats.avgAge = stats.avgAge / servers.length

    return stats
  }

  const stats = calculateLifecycleStats()

  // Warranty status chart data
  const warrantyChartData = {
    labels: [
      t('infrastructure.servers.lifecycle.underWarranty'),
      t('infrastructure.servers.lifecycle.warrantyExpiring'),
      t('infrastructure.servers.lifecycle.warrantyExpired')
    ],
    datasets: [{
      data: [
        stats.underWarranty - stats.warrantyExpiring,
        stats.warrantyExpiring,
        stats.warrantyExpired
      ],
      backgroundColor: [
        'rgba(16, 185, 129, 0.8)',
        'rgba(245, 158, 11, 0.8)',
        'rgba(239, 68, 68, 0.8)'
      ],
      borderColor: [
        'rgb(16, 185, 129)',
        'rgb(245, 158, 11)',
        'rgb(239, 68, 68)'
      ],
      borderWidth: 1
    }]
  }

  // Depreciation timeline
  const generateDepreciationData = () => {
    const years = 5
    const data = []
    
    for (let i = 0; i <= years; i++) {
      const totalValue = servers.reduce((acc, server) => {
        const age = (new Date().getTime() - new Date(server.hardware.purchaseDate).getTime()) / (1000 * 60 * 60 * 24 * 365)
        const futureAge = age + i
        if (futureAge < 0) return acc
        const value = server.costs.depreciationValue * Math.pow(0.8, futureAge)
        return acc + value
      }, 0)
      
      data.push({
        year: new Date().getFullYear() + i,
        value: totalValue
      })
    }
    
    return data
  }

  const depreciationData = generateDepreciationData()

  const depreciationChartData = {
    labels: depreciationData.map(d => d.year),
    datasets: [{
      label: t('infrastructure.servers.lifecycle.assetValue'),
      data: depreciationData.map(d => d.value),
      borderColor: 'rgb(59, 130, 246)',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      tension: 0.4
    }]
  }

  const depreciationChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          label: (context: Record<string, unknown>) => {
            return `${t('infrastructure.servers.lifecycle.value')}: $${context.parsed.y.toLocaleString()}`
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          color: gridColor
        },
        ticks: {
          color: textColor
        }
      },
      y: {
        grid: {
          color: gridColor
        },
        ticks: {
          color: textColor,
          callback: (value: number) => `$${(value / 1000).toFixed(0)}k`
        }
      }
    }
  }

  // Sort servers by various criteria for replacement planning
  const getReplacementPriority = (server: Server) => {
    const age = (new Date().getTime() - new Date(server.hardware.purchaseDate).getTime()) / (1000 * 60 * 60 * 24 * 365)
    const warrantyExpired = new Date(server.hardware.warrantyExpiry) < new Date()
    const hasCriticalDisk = server.specifications.storage.disks.some(d => d.health === 'critical')
    const highUsage = server.specifications.cpu.usage > 80 || (server.specifications.memory.used / server.specifications.memory.total) > 0.8
    
    let priority = 0
    if (age > 5) priority += 3
    else if (age > 4) priority += 2
    else if (age > 3) priority += 1
    
    if (warrantyExpired) priority += 2
    if (hasCriticalDisk) priority += 3
    if (highUsage) priority += 1
    
    return priority
  }

  const replacementCandidates = [...servers]
    .map(server => ({
      ...server,
      priority: getReplacementPriority(server),
      age: (new Date().getTime() - new Date(server.hardware.purchaseDate).getTime()) / (1000 * 60 * 60 * 24 * 365)
    }))
    .sort((a, b) => b.priority - a.priority)
    .slice(0, 10)

  return (
    <div className={`space-y-6 ${isRTL ? 'dir-rtl' : ''}`}>
      {/* View Selection */}
      <div className="flex gap-2 flex-wrap">
        {(['overview', 'warranty', 'depreciation', 'replacement'] as const).map(view => (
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
            {t(`infrastructure.servers.lifecycle.${view}`)}
          </button>
        ))}
      </div>

      {/* Overview */}
      {selectedView === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
            <h3 className="text-lg font-semibold mb-4">{t('infrastructure.servers.lifecycle.summary')}</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.lifecycle.totalAssets')}</span>
                <span className="font-semibold">{stats.totalServers}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.lifecycle.avgAge')}</span>
                <span className="font-semibold">{stats.avgAge.toFixed(1)} years</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.lifecycle.totalDepreciation')}</span>
                <span className="font-semibold">${stats.totalDepreciation.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.lifecycle.needingReplacement')}</span>
                <span className="font-semibold text-red-500">{stats.needingReplacement}</span>
              </div>
            </div>
          </div>

          <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
            <h3 className="text-lg font-semibold mb-4">{t('infrastructure.servers.lifecycle.warrantyStatus')}</h3>
            <div style={{ height: '200px' }}>
              <Doughnut 
                data={warrantyChartData} 
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      position: 'bottom',
                      labels: {
                        color: textColor,
                        padding: 10,
                        font: {
                          size: 11
                        }
                      }
                    }
                  }
                }}
              />
            </div>
          </div>

          <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow col-span-1 lg:col-span-2`}>
            <h3 className="text-lg font-semibold mb-4">{t('infrastructure.servers.lifecycle.depreciationTrend')}</h3>
            <div style={{ height: '200px' }}>
              <Line data={depreciationChartData} options={depreciationChartOptions} />
            </div>
          </div>
        </div>
      )}

      {/* Warranty Details */}
      {selectedView === 'warranty' && (
        <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
          <h3 className="text-lg font-semibold mb-4">{t('infrastructure.servers.lifecycle.warrantyDetails')}</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className={`${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.lifecycle.server')}</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.lifecycle.manufacturer')}</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.lifecycle.model')}</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.lifecycle.purchaseDate')}</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.lifecycle.warrantyExpiry')}</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.lifecycle.status')}</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.lifecycle.daysRemaining')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {servers.map(server => {
                  const warrantyExpiry = new Date(server.hardware.warrantyExpiry)
                  const now = new Date()
                  const daysRemaining = Math.floor((warrantyExpiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
                  const status = daysRemaining > 90 ? 'active' : daysRemaining > 0 ? 'expiring' : 'expired'
                  
                  return (
                    <tr key={server.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td className="px-4 py-3 font-medium">{server.hostname}</td>
                      <td className="px-4 py-3">{server.hardware.manufacturer}</td>
                      <td className="px-4 py-3">{server.hardware.model}</td>
                      <td className="px-4 py-3">{new Date(server.hardware.purchaseDate).toLocaleDateString()}</td>
                      <td className="px-4 py-3">{warrantyExpiry.toLocaleDateString()}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          status === 'active' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                          status === 'expiring' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                          'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                        }`}>
                          {t(`infrastructure.servers.lifecycle.warranty${status.charAt(0).toUpperCase() + status.slice(1)}`)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {daysRemaining > 0 ? (
                          <span className={daysRemaining <= 90 ? 'text-yellow-600 font-medium' : ''}>
                            {daysRemaining} days
                          </span>
                        ) : (
                          <span className="text-red-600 font-medium">Expired</span>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Depreciation Details */}
      {selectedView === 'depreciation' && (
        <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
          <h3 className="text-lg font-semibold mb-4">{t('infrastructure.servers.lifecycle.depreciationDetails')}</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className={`${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.lifecycle.server')}</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.lifecycle.purchaseValue')}</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.lifecycle.age')}</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.lifecycle.currentValue')}</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.lifecycle.totalDepreciated')}</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.lifecycle.monthlyDepreciation')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {servers.map(server => {
                  const age = (new Date().getTime() - new Date(server.hardware.purchaseDate).getTime()) / (1000 * 60 * 60 * 24 * 365)
                  const currentValue = server.costs.depreciationValue * Math.pow(0.8, age)
                  const totalDepreciated = server.costs.depreciationValue - currentValue
                  const monthlyDepreciation = server.costs.depreciationValue * 0.2 / 12
                  
                  return (
                    <tr key={server.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td className="px-4 py-3 font-medium">{server.hostname}</td>
                      <td className="px-4 py-3">${server.costs.depreciationValue.toLocaleString()}</td>
                      <td className="px-4 py-3">{age.toFixed(1)} years</td>
                      <td className="px-4 py-3">${currentValue.toLocaleString()}</td>
                      <td className="px-4 py-3 text-red-600">${totalDepreciated.toLocaleString()}</td>
                      <td className="px-4 py-3">${monthlyDepreciation.toFixed(0)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Replacement Planning */}
      {selectedView === 'replacement' && (
        <>
          <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
            <h3 className="text-lg font-semibold mb-4">{t('infrastructure.servers.lifecycle.replacementCandidates')}</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className={`${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.lifecycle.priority')}</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.lifecycle.server')}</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.lifecycle.age')}</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.lifecycle.warrantyStatus')}</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.lifecycle.issues')}</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.lifecycle.estimatedCost')}</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">{t('infrastructure.servers.lifecycle.recommendation')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {replacementCandidates.map((server, index) => {
                    const warrantyExpired = new Date(server.hardware.warrantyExpiry) < new Date()
                    const criticalDisks = server.specifications.storage.disks.filter(d => d.health === 'critical').length
                    const warningDisks = server.specifications.storage.disks.filter(d => d.health === 'warning').length
                    const estimatedCost = server.costs.depreciationValue * 1.2 // 20% inflation
                    
                    return (
                      <tr key={server.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-medium ${
                            server.priority >= 6 ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                            server.priority >= 4 ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                            'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                          }`}>
                            {index + 1}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-medium">{server.hostname}</td>
                        <td className="px-4 py-3">{server.age.toFixed(1)} years</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            warrantyExpired 
                              ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                              : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                          }`}>
                            {warrantyExpired ? t('infrastructure.servers.lifecycle.expired') : t('infrastructure.servers.lifecycle.active')}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          {criticalDisks > 0 && (
                            <span className="text-red-600 text-sm">{criticalDisks} critical disk(s)</span>
                          )}
                          {warningDisks > 0 && (
                            <span className="text-yellow-600 text-sm ml-2">{warningDisks} warning disk(s)</span>
                          )}
                          {criticalDisks === 0 && warningDisks === 0 && (
                            <span className="text-green-600 text-sm">No issues</span>
                          )}
                        </td>
                        <td className="px-4 py-3">${estimatedCost.toLocaleString()}</td>
                        <td className="px-4 py-3">
                          <span className={`text-sm ${
                            server.priority >= 6 ? 'text-red-600 font-medium' :
                            server.priority >= 4 ? 'text-yellow-600' :
                            'text-gray-600'
                          }`}>
                            {server.priority >= 6 ? t('infrastructure.servers.lifecycle.immediateReplacement') :
                             server.priority >= 4 ? t('infrastructure.servers.lifecycle.planReplacement') :
                             t('infrastructure.servers.lifecycle.monitor')}
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
            <h3 className="text-lg font-semibold mb-4">{t('infrastructure.servers.lifecycle.replacementBudget')}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
                <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.lifecycle.immediate')}</p>
                <p className="text-2xl font-bold text-red-600">
                  ${replacementCandidates
                    .filter(s => s.priority >= 6)
                    .reduce((acc, s) => acc + s.costs.depreciationValue * 1.2, 0)
                    .toLocaleString()}
                </p>
              </div>
              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
                <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.lifecycle.sixMonths')}</p>
                <p className="text-2xl font-bold text-yellow-600">
                  ${replacementCandidates
                    .filter(s => s.priority >= 4 && s.priority < 6)
                    .reduce((acc, s) => acc + s.costs.depreciationValue * 1.2, 0)
                    .toLocaleString()}
                </p>
              </div>
              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
                <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.servers.lifecycle.oneYear')}</p>
                <p className="text-2xl font-bold">
                  ${replacementCandidates
                    .reduce((acc, s) => acc + s.costs.depreciationValue * 1.2, 0)
                    .toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default HardwareLifecycle
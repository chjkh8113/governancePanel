import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '../../hooks/useLanguage'
import { useTheme } from '../../hooks/useTheme'
import { DataCenter } from '../../data/mockInfrastructureData'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js'
import { Bar, Doughnut } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement)

interface InfrastructureCapacityProps {
  dataCenters: DataCenter[]
}

const InfrastructureCapacity = ({ dataCenters }: InfrastructureCapacityProps) => {
  const { t } = useTranslation('common')
  const { currentLanguage } = useLanguage()
  const { theme } = useTheme()
  const [selectedView, setSelectedView] = useState<'racks' | 'power' | 'cooling' | 'network'>('racks')
  const isRTL = currentLanguage === 'fa'

  const textColor = theme === 'dark' ? '#e5e7eb' : '#374151'
  const gridColor = theme === 'dark' ? '#374151' : '#e5e7eb'

  // Calculate capacity metrics
  const calculateCapacityMetrics = () => {
    const metrics = {
      racks: dataCenters.map(dc => ({
        name: dc.name,
        used: dc.capacity.usedRacks,
        total: dc.capacity.totalRacks,
        percentage: (dc.capacity.usedRacks / dc.capacity.totalRacks) * 100
      })),
      power: dataCenters.map(dc => ({
        name: dc.name,
        used: dc.capacity.powerUsage,
        total: dc.capacity.powerCapacity,
        percentage: (dc.capacity.powerUsage / dc.capacity.powerCapacity) * 100
      })),
      cooling: dataCenters.map(dc => ({
        name: dc.name,
        used: dc.capacity.coolingUsage,
        total: dc.capacity.coolingCapacity,
        percentage: (dc.capacity.coolingUsage / dc.capacity.coolingCapacity) * 100
      })),
      network: dataCenters.map(dc => ({
        name: dc.name,
        used: (dc.network.bandwidth * dc.network.utilization) / 100,
        total: dc.network.bandwidth,
        percentage: dc.network.utilization
      }))
    }
    return metrics
  }

  const metrics = calculateCapacityMetrics()

  // Chart data
  const getChartData = () => {
    const data = metrics[selectedView]
    return {
      labels: data.map(d => d.name),
      datasets: [
        {
          label: t('infrastructure.capacity.used'),
          data: data.map(d => d.used),
          backgroundColor: 'rgba(59, 130, 246, 0.8)',
          borderColor: 'rgba(59, 130, 246, 1)',
          borderWidth: 1
        },
        {
          label: t('infrastructure.capacity.available'),
          data: data.map(d => d.total - d.used),
          backgroundColor: 'rgba(229, 231, 235, 0.8)',
          borderColor: 'rgba(229, 231, 235, 1)',
          borderWidth: 1
        }
      ]
    }
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: textColor,
          font: {
            family: isRTL ? 'Vazirmatn' : 'Inter'
          }
        }
      },
      title: {
        display: false
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            const label = context.dataset.label || ''
            const value = context.parsed.y
            const unit = selectedView === 'racks' ? '' : 
                        selectedView === 'power' ? ' kW' :
                        selectedView === 'cooling' ? ' tons' : ' Gbps'
            return `${label}: ${value}${unit}`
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
          color: textColor,
          font: {
            family: isRTL ? 'Vazirmatn' : 'Inter'
          }
        }
      },
      y: {
        stacked: true,
        grid: {
          color: gridColor
        },
        ticks: {
          color: textColor,
          font: {
            family: isRTL ? 'Vazirmatn' : 'Inter'
          }
        }
      }
    }
  }

  // Overall utilization chart
  const getOverallUtilization = () => {
    const totalMetrics = metrics[selectedView].reduce((acc, curr) => ({
      used: acc.used + curr.used,
      total: acc.total + curr.total
    }), { used: 0, total: 0 })

    const percentage = (totalMetrics.used / totalMetrics.total) * 100

    return {
      labels: [t('infrastructure.capacity.used'), t('infrastructure.capacity.available')],
      datasets: [{
        data: [totalMetrics.used, totalMetrics.total - totalMetrics.used],
        backgroundColor: [
          percentage > 80 ? 'rgba(239, 68, 68, 0.8)' : percentage > 60 ? 'rgba(245, 158, 11, 0.8)' : 'rgba(16, 185, 129, 0.8)',
          'rgba(229, 231, 235, 0.3)'
        ],
        borderColor: [
          percentage > 80 ? 'rgba(239, 68, 68, 1)' : percentage > 60 ? 'rgba(245, 158, 11, 1)' : 'rgba(16, 185, 129, 1)',
          'rgba(229, 231, 235, 0.5)'
        ],
        borderWidth: 1
      }]
    }
  }

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          color: textColor,
          font: {
            family: isRTL ? 'Vazirmatn' : 'Inter'
          }
        }
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            const label = context.label || ''
            const value = context.parsed
            const unit = selectedView === 'racks' ? ' racks' : 
                        selectedView === 'power' ? ' kW' :
                        selectedView === 'cooling' ? ' tons' : ' Gbps'
            return `${label}: ${value}${unit}`
          }
        }
      }
    }
  }

  // Floor plan mock (simplified representation)
  const FloorPlanView = ({ dc }: { dc: DataCenter }) => {
    const rackRows = 5
    const racksPerRow = Math.ceil(dc.capacity.totalRacks / rackRows)
    
    return (
      <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
        <h4 className="font-semibold mb-3">{dc.name} - {t('infrastructure.capacity.floorPlan')}</h4>
        <div className="grid gap-2">
          {Array.from({ length: rackRows }).map((_, rowIndex) => (
            <div key={rowIndex} className="flex gap-1">
              {Array.from({ length: racksPerRow }).map((_, rackIndex) => {
                const rackNumber = rowIndex * racksPerRow + rackIndex
                const isOccupied = rackNumber < dc.capacity.usedRacks
                const isExcess = rackNumber >= dc.capacity.totalRacks
                
                if (isExcess) return null
                
                return (
                  <div
                    key={rackIndex}
                    className={`w-8 h-12 rounded ${
                      isOccupied 
                        ? 'bg-blue-500' 
                        : theme === 'dark' ? 'bg-gray-600' : 'bg-gray-300'
                    }`}
                    title={`Rack ${rackNumber + 1} - ${isOccupied ? t('infrastructure.capacity.occupied') : t('infrastructure.capacity.available')}`}
                  />
                )
              })}
            </div>
          ))}
        </div>
        <div className="flex items-center gap-4 mt-3 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded"></div>
            <span>{t('infrastructure.capacity.occupied')}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className={`w-4 h-4 rounded ${theme === 'dark' ? 'bg-gray-600' : 'bg-gray-300'}`}></div>
            <span>{t('infrastructure.capacity.available')}</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`space-y-6 ${isRTL ? 'dir-rtl' : ''}`}>
      {/* View Selector */}
      <div className="flex flex-wrap gap-2 mb-6">
        {(['racks', 'power', 'cooling', 'network'] as const).map((view) => (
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
            {t(`infrastructure.capacity.${view}`)}
          </button>
        ))}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {metrics[selectedView].map((metric, index) => (
          <div key={index} className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
            <h4 className="font-semibold mb-2">{metric.name}</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>{t('infrastructure.capacity.utilization')}</span>
                <span className={`font-bold ${
                  metric.percentage > 80 ? 'text-red-500' :
                  metric.percentage > 60 ? 'text-yellow-500' : 'text-green-500'
                }`}>
                  {metric.percentage.toFixed(1)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${
                    metric.percentage > 80 ? 'bg-red-500' :
                    metric.percentage > 60 ? 'bg-yellow-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${metric.percentage}%` }}
                />
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                {metric.used} / {metric.total} {
                  selectedView === 'racks' ? t('infrastructure.capacity.racks') :
                  selectedView === 'power' ? 'kW' :
                  selectedView === 'cooling' ? 'tons' : 'Gbps'
                }
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className={`lg:col-span-2 p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
          <h3 className="text-lg font-semibold mb-4">{t('infrastructure.capacity.comparison')}</h3>
          <div style={{ height: '400px' }}>
            <Bar data={getChartData()} options={chartOptions} />
          </div>
        </div>

        <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
          <h3 className="text-lg font-semibold mb-4">{t('infrastructure.capacity.overallUtilization')}</h3>
          <div style={{ height: '300px' }}>
            <Doughnut data={getOverallUtilization()} options={doughnutOptions} />
          </div>
          <div className="mt-4 text-center">
            <p className="text-2xl font-bold">
              {((metrics[selectedView].reduce((acc, curr) => acc + curr.used, 0) / 
                 metrics[selectedView].reduce((acc, curr) => acc + curr.total, 0)) * 100).toFixed(1)}%
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {t('infrastructure.capacity.totalUtilization')}
            </p>
          </div>
        </div>
      </div>

      {/* Floor Plans */}
      {selectedView === 'racks' && (
        <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
          <h3 className="text-lg font-semibold mb-4">{t('infrastructure.capacity.floorPlans')}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {dataCenters.map((dc) => (
              <FloorPlanView key={dc.id} dc={dc} />
            ))}
          </div>
        </div>
      )}

      {/* Capacity Forecasting */}
      <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
        <h3 className="text-lg font-semibold mb-4">{t('infrastructure.capacity.forecasting')}</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {dataCenters.map((dc) => {
            const currentUtilization = metrics[selectedView].find(m => m.name === dc.name)?.percentage || 0
            const monthlyGrowth = 2.5 // Mock growth rate
            const monthsUntilFull = currentUtilization >= 100 ? 0 : Math.ceil((100 - currentUtilization) / monthlyGrowth)
            
            return (
              <div key={dc.id} className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
                <h4 className="font-semibold mb-2">{dc.name}</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>{t('infrastructure.capacity.currentUtilization')}</span>
                    <span className="font-semibold">{currentUtilization.toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{t('infrastructure.capacity.monthlyGrowth')}</span>
                    <span className="font-semibold">+{monthlyGrowth}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{t('infrastructure.capacity.timeToFull')}</span>
                    <span className={`font-semibold ${monthsUntilFull < 6 ? 'text-red-500' : monthsUntilFull < 12 ? 'text-yellow-500' : 'text-green-500'}`}>
                      {monthsUntilFull === 0 ? t('infrastructure.capacity.full') : `${monthsUntilFull} ${t('infrastructure.capacity.months')}`}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default InfrastructureCapacity
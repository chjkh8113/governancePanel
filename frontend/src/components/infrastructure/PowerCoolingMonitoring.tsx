import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '../../hooks/useLanguage'
import { useTheme } from '../../hooks/useTheme'
import { DataCenter, generateSensorData, generateHistoricalData } from '../../data/mockInfrastructureData'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, RadialLinearScale } from 'chart.js'
import { Line, Radar } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, RadialLinearScale)

interface PowerCoolingMonitoringProps {
  dataCenters: DataCenter[]
}

const PowerCoolingMonitoring = ({ dataCenters }: PowerCoolingMonitoringProps) => {
  const { t } = useTranslation('common')
  const { currentLanguage } = useLanguage()
  const { theme } = useTheme()
  const [selectedDC, setSelectedDC] = useState<string>('all')
  const [timeRange, setTimeRange] = useState<'1h' | '24h' | '7d' | '30d'>('24h')
  const [realtimeData, setRealtimeData] = useState<any[]>([])
  const isRTL = currentLanguage === 'fa'

  const textColor = theme === 'dark' ? '#e5e7eb' : '#374151'
  const gridColor = theme === 'dark' ? '#374151' : '#e5e7eb'

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      const newData = dataCenters.map(dc => ({
        id: dc.id,
        name: dc.name,
        ...generateSensorData(dc)
      }))
      setRealtimeData(newData)
    }, 5000) // Update every 5 seconds

    return () => clearInterval(interval)
  }, [dataCenters])

  const filteredDataCenters = selectedDC === 'all' 
    ? dataCenters 
    : dataCenters.filter(dc => dc.id === selectedDC)

  // Power metrics component
  const PowerMetrics = ({ dc }: { dc: DataCenter }) => {
    const realtime = realtimeData.find(d => d.id === dc.id) || {}
    const powerUsage = realtime.powerUsage || dc.power.totalConsumption

    return (
      <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
        <h3 className="text-lg font-semibold mb-4">{dc.name} - {t('infrastructure.power.title')}</h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Total Power Consumption */}
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm">{t('infrastructure.power.consumption')}</span>
              <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <p className="text-2xl font-bold">{powerUsage.toFixed(0)} kW</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {t('infrastructure.power.capacity')}: {dc.capacity.powerCapacity} kW
            </p>
          </div>

          {/* PUE */}
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm">{t('infrastructure.power.pue')}</span>
              <div className={`w-3 h-3 rounded-full ${
                dc.power.pue < 1.5 ? 'bg-green-500' : dc.power.pue < 1.8 ? 'bg-yellow-500' : 'bg-red-500'
              }`}></div>
            </div>
            <p className="text-2xl font-bold">{dc.power.pue.toFixed(2)}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {dc.power.pue < 1.5 ? t('infrastructure.power.excellent') : 
               dc.power.pue < 1.8 ? t('infrastructure.power.good') : t('infrastructure.power.needsImprovement')}
            </p>
          </div>

          {/* UPS Status */}
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm">{t('infrastructure.power.ups')}</span>
              <div className={`px-2 py-1 rounded text-xs ${
                dc.power.upsStatus === 'normal' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                dc.power.upsStatus === 'battery' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
              }`}>
                {t(`infrastructure.power.upsStatus.${dc.power.upsStatus}`)}
              </div>
            </div>
            <p className="text-2xl font-bold">{dc.power.batteryHealth}%</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {t('infrastructure.power.batteryHealth')}
            </p>
          </div>

          {/* Redundancy */}
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm">{t('infrastructure.power.redundancy')}</span>
              <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <p className="text-2xl font-bold">{dc.power.redundancyLevel}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {t('infrastructure.power.redundancyLevel')}
            </p>
          </div>
        </div>

        {/* Generator Status */}
        <div className={`mt-4 p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold">{t('infrastructure.power.generator')}</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {t('infrastructure.power.generatorStatus')}: {t(`infrastructure.power.generatorStates.${dc.power.generatorStatus}`)}
              </p>
            </div>
            <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
              dc.power.generatorStatus === 'standby' ? 'bg-green-100 dark:bg-green-900' :
              dc.power.generatorStatus === 'running' ? 'bg-yellow-100 dark:bg-yellow-900' :
              'bg-gray-100 dark:bg-gray-700'
            }`}>
              <svg className={`w-8 h-8 ${
                dc.power.generatorStatus === 'standby' ? 'text-green-600 dark:text-green-400' :
                dc.power.generatorStatus === 'running' ? 'text-yellow-600 dark:text-yellow-400' :
                'text-gray-600 dark:text-gray-400'
              }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Cooling metrics component
  const CoolingMetrics = ({ dc }: { dc: DataCenter }) => {
    const realtime = realtimeData.find(d => d.id === dc.id) || {}
    const temperature = realtime.temperature || dc.environmental.temperature

    return (
      <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
        <h3 className="text-lg font-semibold mb-4">{dc.name} - {t('infrastructure.cooling.title')}</h3>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {/* Temperature */}
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm">{t('infrastructure.cooling.temperature')}</span>
              <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <p className="text-2xl font-bold">{temperature.toFixed(1)}°C</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {t('infrastructure.cooling.target')}: 22°C
            </p>
            <div className="mt-2 w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${
                  temperature < 20 || temperature > 25 ? 'bg-red-500' :
                  temperature < 21 || temperature > 24 ? 'bg-yellow-500' : 'bg-green-500'
                }`}
                style={{ width: `${Math.min(100, (temperature / 30) * 100)}%` }}
              />
            </div>
          </div>

          {/* Cooling Capacity */}
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm">{t('infrastructure.cooling.capacity')}</span>
              <svg className="w-5 h-5 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
              </svg>
            </div>
            <p className="text-2xl font-bold">{dc.capacity.coolingUsage} tons</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {t('infrastructure.cooling.total')}: {dc.capacity.coolingCapacity} tons
            </p>
            <div className="mt-2">
              <span className={`text-sm font-semibold ${
                (dc.capacity.coolingUsage / dc.capacity.coolingCapacity) > 0.8 ? 'text-red-500' :
                (dc.capacity.coolingUsage / dc.capacity.coolingCapacity) > 0.6 ? 'text-yellow-500' : 'text-green-500'
              }`}>
                {((dc.capacity.coolingUsage / dc.capacity.coolingCapacity) * 100).toFixed(1)}% {t('infrastructure.cooling.utilized')}
              </span>
            </div>
          </div>

          {/* Humidity */}
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm">{t('infrastructure.cooling.humidity')}</span>
              <svg className="w-5 h-5 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <p className="text-2xl font-bold">{dc.environmental.humidity}%</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {t('infrastructure.cooling.optimalRange')}: 40-60%
            </p>
            <div className={`mt-2 text-sm ${
              dc.environmental.humidity < 40 || dc.environmental.humidity > 60 ? 'text-yellow-500' : 'text-green-500'
            }`}>
              {dc.environmental.humidity < 40 || dc.environmental.humidity > 60 
                ? t('infrastructure.cooling.outsideOptimal') 
                : t('infrastructure.cooling.optimal')}
            </div>
          </div>
        </div>

        {/* CRAC/CRAH Units Status */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          {['CRAC-1', 'CRAC-2', 'CRAH-1', 'CRAH-2'].map((unit, index) => (
            <div key={unit} className={`p-3 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
              <div className="flex items-center justify-between">
                <span className="font-medium">{unit}</span>
                <span className={`px-2 py-1 rounded text-xs ${
                  index === 1 ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' : 
                  'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                }`}>
                  {index === 1 ? t('infrastructure.cooling.maintenance') : t('infrastructure.cooling.operational')}
                </span>
              </div>
              <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                {t('infrastructure.cooling.efficiency')}: {(85 + Math.random() * 10).toFixed(1)}%
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // Historical data chart
  const getHistoricalChartData = (metric: 'power' | 'temperature') => {
    const hours = timeRange === '1h' ? 1 : timeRange === '24h' ? 24 : timeRange === '7d' ? 168 : 720
    const data = generateHistoricalData(metric, Math.ceil(hours / 24))
    
    return {
      labels: data.slice(-hours).map(d => {
        const date = new Date(d.timestamp)
        return timeRange === '1h' || timeRange === '24h' 
          ? date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          : date.toLocaleDateString([], { month: 'short', day: 'numeric' })
      }),
      datasets: filteredDataCenters.map((dc, index) => ({
        label: dc.name,
        data: data.slice(-hours).map(d => d.value + (index * 50) + (Math.random() - 0.5) * 20),
        borderColor: ['#3b82f6', '#10b981', '#f59e0b'][index],
        backgroundColor: ['rgba(59, 130, 246, 0.1)', 'rgba(16, 185, 129, 0.1)', 'rgba(245, 158, 11, 0.1)'][index],
        tension: 0.3
      }))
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
      tooltip: {
        mode: 'index' as const,
        intersect: false,
      }
    },
    scales: {
      x: {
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

  // Efficiency radar chart
  const getEfficiencyRadarData = () => {
    return {
      labels: [
        t('infrastructure.efficiency.powerUsage'),
        t('infrastructure.efficiency.coolingEfficiency'),
        t('infrastructure.efficiency.spaceUtilization'),
        t('infrastructure.efficiency.networkUtilization'),
        t('infrastructure.efficiency.redundancy'),
        t('infrastructure.efficiency.reliability')
      ],
      datasets: filteredDataCenters.map((dc, index) => ({
        label: dc.name,
        data: [
          100 - ((dc.power.pue - 1) * 100), // Lower PUE is better
          (dc.capacity.coolingCapacity / dc.capacity.coolingUsage) * 50, // Higher ratio is better
          (dc.capacity.usedRacks / dc.capacity.totalRacks) * 100,
          dc.network.utilization,
          dc.power.redundancyLevel === '2N+1' ? 100 : dc.power.redundancyLevel === '2N' ? 80 : 60,
          dc.security.complianceScore
        ],
        borderColor: ['#3b82f6', '#10b981', '#f59e0b'][index],
        backgroundColor: ['rgba(59, 130, 246, 0.2)', 'rgba(16, 185, 129, 0.2)', 'rgba(245, 158, 11, 0.2)'][index],
        pointBackgroundColor: ['#3b82f6', '#10b981', '#f59e0b'][index],
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: ['#3b82f6', '#10b981', '#f59e0b'][index]
      }))
    }
  }

  const radarOptions = {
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
      }
    },
    scales: {
      r: {
        angleLines: {
          color: gridColor
        },
        grid: {
          color: gridColor
        },
        pointLabels: {
          color: textColor,
          font: {
            family: isRTL ? 'Vazirmatn' : 'Inter',
            size: 11
          }
        },
        ticks: {
          color: textColor,
          backdropColor: 'transparent'
        }
      }
    }
  }

  return (
    <div className={`space-y-6 ${isRTL ? 'dir-rtl' : ''}`}>
      {/* Filters */}
      <div className="flex flex-wrap gap-4">
        <select
          value={selectedDC}
          onChange={(e) => setSelectedDC(e.target.value)}
          className={`px-4 py-2 rounded-lg border ${
            theme === 'dark' 
              ? 'bg-gray-800 border-gray-700 text-white' 
              : 'bg-white border-gray-300 text-gray-900'
          } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
        >
          <option value="all">{t('infrastructure.allDataCenters')}</option>
          {dataCenters.map(dc => (
            <option key={dc.id} value={dc.id}>
              {dc.name}
            </option>
          ))}
        </select>

        <div className="flex gap-2">
          {(['1h', '24h', '7d', '30d'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                timeRange === range
                  ? theme === 'dark'
                    ? 'bg-blue-600 text-white'
                    : 'bg-blue-500 text-white'
                  : theme === 'dark'
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {t(`infrastructure.timeRange.${range}`)}
            </button>
          ))}
        </div>
      </div>

      {/* Power Metrics */}
      <div className="space-y-4">
        {filteredDataCenters.map(dc => (
          <PowerMetrics key={dc.id} dc={dc} />
        ))}
      </div>

      {/* Cooling Metrics */}
      <div className="space-y-4">
        {filteredDataCenters.map(dc => (
          <CoolingMetrics key={dc.id} dc={dc} />
        ))}
      </div>

      {/* Historical Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
          <h3 className="text-lg font-semibold mb-4">{t('infrastructure.power.historicalUsage')}</h3>
          <div style={{ height: '300px' }}>
            <Line data={getHistoricalChartData('power')} options={chartOptions} />
          </div>
        </div>

        <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
          <h3 className="text-lg font-semibold mb-4">{t('infrastructure.cooling.temperatureTrend')}</h3>
          <div style={{ height: '300px' }}>
            <Line data={getHistoricalChartData('temperature')} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* Efficiency Radar */}
      <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
        <h3 className="text-lg font-semibold mb-4">{t('infrastructure.efficiency.overallEfficiency')}</h3>
        <div style={{ height: '400px' }}>
          <Radar data={getEfficiencyRadarData()} options={radarOptions} />
        </div>
      </div>
    </div>
  )
}

export default PowerCoolingMonitoring
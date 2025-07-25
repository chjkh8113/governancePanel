import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '../../hooks/useLanguage'
import { useTheme } from '../../hooks/useTheme'
import { DataCenter, generateSensorData, generateHistoricalData } from '../../data/mockInfrastructureData'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js'
import { Line } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)

interface EnvironmentalMonitoringProps {
  dataCenters: DataCenter[]
}

interface SensorData {
  id: string
  zone: string
  temperature: number
  humidity: number
  airPressure: number
  status: 'normal' | 'warning' | 'critical'
}

const EnvironmentalMonitoring = ({ dataCenters }: EnvironmentalMonitoringProps) => {
  const { t } = useTranslation('common')
  const { language } = useLanguage()
  const { theme } = useTheme()
  const [selectedDC, setSelectedDC] = useState<string>('all')
  const [selectedMetric, setSelectedMetric] = useState<'temperature' | 'humidity' | 'pressure'>('temperature')
  const [timeRange, setTimeRange] = useState<'1h' | '24h' | '7d'>('24h')
  const [sensorData, setSensorData] = useState<Record<string, SensorData[]>>({})
  const [alerts, setAlerts] = useState<any[]>([])
  const isRTL = language === 'fa'

  const textColor = theme === 'dark' ? '#e5e7eb' : '#374151'
  const gridColor = theme === 'dark' ? '#374151' : '#e5e7eb'

  // Generate mock sensor data for zones
  useEffect(() => {
    const generateZoneSensors = (dc: DataCenter): SensorData[] => {
      const zones = ['Hot Aisle A', 'Hot Aisle B', 'Cold Aisle A', 'Cold Aisle B', 'Server Room 1', 'Server Room 2']
      return zones.map(zone => {
        const baseTemp = dc.environmental.temperature
        const isHotAisle = zone.includes('Hot')
        const tempVariation = isHotAisle ? 3 + Math.random() * 2 : -2 + Math.random() * 2
        const temp = baseTemp + tempVariation
        
        return {
          id: `${dc.id}-${zone.replace(/\s/g, '-').toLowerCase()}`,
          zone,
          temperature: temp,
          humidity: dc.environmental.humidity + (Math.random() - 0.5) * 10,
          airPressure: dc.environmental.airPressure + (Math.random() - 0.5) * 100,
          status: temp > 27 || temp < 18 ? 'critical' : temp > 25 || temp < 20 ? 'warning' : 'normal'
        }
      })
    }

    const newSensorData: Record<string, SensorData[]> = {}
    dataCenters.forEach(dc => {
      newSensorData[dc.id] = generateZoneSensors(dc)
    })
    setSensorData(newSensorData)

    // Generate mock alerts
    const mockAlerts = dataCenters.flatMap(dc => {
      const dcAlerts = []
      if (dc.environmental.temperature > 24) {
        dcAlerts.push({
          id: `${dc.id}-temp-alert`,
          datacenter: dc.name,
          type: 'temperature',
          severity: 'warning',
          message: t('infrastructure.environmental.alerts.highTemp'),
          timestamp: new Date().toISOString(),
          value: dc.environmental.temperature
        })
      }
      if (dc.environmental.waterLeakDetected) {
        dcAlerts.push({
          id: `${dc.id}-water-alert`,
          datacenter: dc.name,
          type: 'waterLeak',
          severity: 'critical',
          message: t('infrastructure.environmental.alerts.waterLeak'),
          timestamp: new Date().toISOString()
        })
      }
      return dcAlerts
    })
    setAlerts(mockAlerts)
  }, [dataCenters, t])

  // Real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSensorData(prev => {
        const updated = { ...prev }
        Object.keys(updated).forEach(dcId => {
          updated[dcId] = updated[dcId].map(sensor => ({
            ...sensor,
            temperature: sensor.temperature + (Math.random() - 0.5) * 0.5,
            humidity: sensor.humidity + (Math.random() - 0.5) * 2,
            airPressure: sensor.airPressure + (Math.random() - 0.5) * 20
          }))
        })
        return updated
      })
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const filteredDataCenters = selectedDC === 'all' 
    ? dataCenters 
    : dataCenters.filter(dc => dc.id === selectedDC)

  // Heat map visualization
  const HeatMap = ({ dc }: { dc: DataCenter }) => {
    const zones = sensorData[dc.id] || []
    const maxTemp = Math.max(...zones.map(z => z.temperature))
    const minTemp = Math.min(...zones.map(z => z.temperature))

    const getHeatColor = (temp: number) => {
      const normalized = (temp - minTemp) / (maxTemp - minTemp)
      if (normalized > 0.8) return theme === 'dark' ? '#dc2626' : '#ef4444'
      if (normalized > 0.6) return theme === 'dark' ? '#ea580c' : '#f97316'
      if (normalized > 0.4) return theme === 'dark' ? '#ca8a04' : '#f59e0b'
      if (normalized > 0.2) return theme === 'dark' ? '#65a30d' : '#84cc16'
      return theme === 'dark' ? '#16a34a' : '#22c55e'
    }

    return (
      <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
        <h3 className="text-lg font-semibold mb-4">{dc.name} - {t('infrastructure.environmental.heatMap')}</h3>
        
        <div className="grid grid-cols-3 gap-2">
          {zones.map(zone => (
            <div
              key={zone.id}
              className="p-4 rounded-lg text-center transition-all hover:scale-105"
              style={{ backgroundColor: getHeatColor(zone.temperature) }}
            >
              <p className="font-semibold text-white text-sm">{zone.zone}</p>
              <p className="text-2xl font-bold text-white mt-1">{zone.temperature.toFixed(1)}°C</p>
              <p className="text-xs text-white opacity-80 mt-1">
                {zone.humidity.toFixed(0)}% RH
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: '#22c55e' }}></div>
            <span>{t('infrastructure.environmental.cool')}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: '#f59e0b' }}></div>
            <span>{t('infrastructure.environmental.normal')}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: '#ef4444' }}></div>
            <span>{t('infrastructure.environmental.hot')}</span>
          </div>
        </div>
      </div>
    )
  }

  // Sensor grid
  const SensorGrid = ({ dc }: { dc: DataCenter }) => {
    const zones = sensorData[dc.id] || []

    return (
      <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
        <h3 className="text-lg font-semibold mb-4">{dc.name} - {t('infrastructure.environmental.sensorReadings')}</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {zones.map(zone => (
            <div key={zone.id} className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium">{zone.zone}</h4>
                <span className={`w-3 h-3 rounded-full ${
                  zone.status === 'critical' ? 'bg-red-500' :
                  zone.status === 'warning' ? 'bg-yellow-500' : 'bg-green-500'
                }`}></span>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">{t('infrastructure.environmental.temperature')}</span>
                  <span className={`font-semibold ${
                    zone.status === 'critical' ? 'text-red-500' :
                    zone.status === 'warning' ? 'text-yellow-500' : ''
                  }`}>
                    {zone.temperature.toFixed(1)}°C
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">{t('infrastructure.environmental.humidity')}</span>
                  <span className="font-semibold">{zone.humidity.toFixed(0)}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">{t('infrastructure.environmental.pressure')}</span>
                  <span className="font-semibold">{(zone.airPressure / 1000).toFixed(1)} kPa</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // Historical trends chart
  const getHistoricalData = () => {
    const hours = timeRange === '1h' ? 1 : timeRange === '24h' ? 24 : 168
    const data = generateHistoricalData(selectedMetric === 'temperature' ? 'temperature' : 'network', Math.ceil(hours / 24))
    
    return {
      labels: data.slice(-hours).map(d => {
        const date = new Date(d.timestamp)
        return timeRange === '1h' || timeRange === '24h' 
          ? date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          : date.toLocaleDateString([], { month: 'short', day: 'numeric' })
      }),
      datasets: filteredDataCenters.map((dc, index) => ({
        label: dc.name,
        data: data.slice(-hours).map(d => {
          if (selectedMetric === 'temperature') return d.value
          if (selectedMetric === 'humidity') return 45 + Math.sin(d.value / 10) * 15
          return 101.3 + Math.cos(d.value / 20) * 0.5
        }),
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
        callbacks: {
          label: function(context: any) {
            const label = context.dataset.label || ''
            const value = context.parsed.y
            const unit = selectedMetric === 'temperature' ? '°C' :
                        selectedMetric === 'humidity' ? '%' : ' kPa'
            return `${label}: ${value.toFixed(1)}${unit}`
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
          },
          callback: function(value: any) {
            const unit = selectedMetric === 'temperature' ? '°C' :
                        selectedMetric === 'humidity' ? '%' : ' kPa'
            return value + unit
          }
        }
      }
    }
  }

  // Alert panel
  const AlertPanel = () => {
    return (
      <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">{t('infrastructure.environmental.activeAlerts')}</h3>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            alerts.length > 0 
              ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
              : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
          }`}>
            {alerts.length} {t('infrastructure.environmental.alerts.active')}
          </span>
        </div>

        {alerts.length === 0 ? (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p>{t('infrastructure.environmental.alerts.noAlerts')}</p>
          </div>
        ) : (
          <div className="space-y-3">
            {alerts.map(alert => (
              <div
                key={alert.id}
                className={`p-4 rounded-lg border ${
                  alert.severity === 'critical'
                    ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                    : 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-full ${
                    alert.severity === 'critical' ? 'bg-red-500' : 'bg-yellow-500'
                  }`}>
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">{alert.datacenter}</h4>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {new Date(alert.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    <p className="text-sm mt-1">{alert.message}</p>
                    {alert.value && (
                      <p className="text-sm font-semibold mt-1">
                        {t('infrastructure.environmental.currentValue')}: {alert.value}°C
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    )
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
          {(['temperature', 'humidity', 'pressure'] as const).map((metric) => (
            <button
              key={metric}
              onClick={() => setSelectedMetric(metric)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedMetric === metric
                  ? theme === 'dark'
                    ? 'bg-blue-600 text-white'
                    : 'bg-blue-500 text-white'
                  : theme === 'dark'
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {t(`infrastructure.environmental.${metric}`)}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          {(['1h', '24h', '7d'] as const).map((range) => (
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

      {/* Alert Panel */}
      <AlertPanel />

      {/* Heat Maps */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredDataCenters.map(dc => (
          <HeatMap key={dc.id} dc={dc} />
        ))}
      </div>

      {/* Sensor Grids */}
      <div className="space-y-6">
        {filteredDataCenters.map(dc => (
          <SensorGrid key={dc.id} dc={dc} />
        ))}
      </div>

      {/* Historical Trends */}
      <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
        <h3 className="text-lg font-semibold mb-4">
          {t('infrastructure.environmental.historicalTrends')} - {t(`infrastructure.environmental.${selectedMetric}`)}
        </h3>
        <div style={{ height: '400px' }}>
          <Line data={getHistoricalData()} options={chartOptions} />
        </div>
      </div>

      {/* Threshold Configuration */}
      <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
        <h3 className="text-lg font-semibold mb-4">{t('infrastructure.environmental.thresholds')}</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-medium mb-3">{t('infrastructure.environmental.temperature')}</h4>
            <div className="space-y-3">
              <div>
                <label className="text-sm">{t('infrastructure.environmental.thresholds.min')}</label>
                <input
                  type="number"
                  defaultValue={18}
                  className={`w-full mt-1 px-3 py-2 rounded-lg border ${
                    theme === 'dark' 
                      ? 'bg-gray-700 border-gray-600 text-white' 
                      : 'bg-white border-gray-300'
                  }`}
                />
              </div>
              <div>
                <label className="text-sm">{t('infrastructure.environmental.thresholds.max')}</label>
                <input
                  type="number"
                  defaultValue={27}
                  className={`w-full mt-1 px-3 py-2 rounded-lg border ${
                    theme === 'dark' 
                      ? 'bg-gray-700 border-gray-600 text-white' 
                      : 'bg-white border-gray-300'
                  }`}
                />
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-3">{t('infrastructure.environmental.humidity')}</h4>
            <div className="space-y-3">
              <div>
                <label className="text-sm">{t('infrastructure.environmental.thresholds.min')}</label>
                <input
                  type="number"
                  defaultValue={40}
                  className={`w-full mt-1 px-3 py-2 rounded-lg border ${
                    theme === 'dark' 
                      ? 'bg-gray-700 border-gray-600 text-white' 
                      : 'bg-white border-gray-300'
                  }`}
                />
              </div>
              <div>
                <label className="text-sm">{t('infrastructure.environmental.thresholds.max')}</label>
                <input
                  type="number"
                  defaultValue={60}
                  className={`w-full mt-1 px-3 py-2 rounded-lg border ${
                    theme === 'dark' 
                      ? 'bg-gray-700 border-gray-600 text-white' 
                      : 'bg-white border-gray-300'
                  }`}
                />
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-3">{t('infrastructure.environmental.alerts.notifications')}</h4>
            <div className="space-y-3">
              <label className="flex items-center gap-2">
                <input type="checkbox" defaultChecked className="rounded" />
                <span className="text-sm">{t('infrastructure.environmental.alerts.email')}</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" defaultChecked className="rounded" />
                <span className="text-sm">{t('infrastructure.environmental.alerts.sms')}</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">{t('infrastructure.environmental.alerts.dashboard')}</span>
              </label>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button className={`px-6 py-2 rounded-lg font-medium ${
            theme === 'dark'
              ? 'bg-blue-600 hover:bg-blue-700 text-white'
              : 'bg-blue-500 hover:bg-blue-600 text-white'
          }`}>
            {t('infrastructure.environmental.saveThresholds')}
          </button>
        </div>
      </div>
    </div>
  )
}

export default EnvironmentalMonitoring
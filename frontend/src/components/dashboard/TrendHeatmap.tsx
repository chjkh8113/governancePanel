import React, { useState } from 'react'

interface HeatmapData {
  date: string
  value: number
  intensity: number
}

interface MetricOption {
  key: string
  name: { en: string; fa: string }
  description: { en: string; fa: string }
}

interface TrendHeatmapProps {
  data: Record<string, HeatmapData[]>
  metricOptions: MetricOption[]
}

const TrendHeatmap: React.FC<TrendHeatmapProps> = ({ data, metricOptions }) => {
  const [selectedMetric, setSelectedMetric] = useState('revenue')

  const getIntensityColor = (intensity: number): string => {
    const opacity = Math.max(0.1, intensity)
    return `rgba(59, 130, 246, ${opacity})`
  }

  const formatValue = (value: number, metric: string): string => {
    switch (metric) {
      case 'revenue':
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', notation: 'compact' }).format(value)
      case 'customerActivity':
        return value.toLocaleString()
      case 'serviceProvisioning':
        return `${value} services`
      case 'supportTicketVolume':
        return `${value} tickets`
      default:
        return value.toString()
    }
  }

  const currentData = data[selectedMetric] || []

  // Generate a simple grid layout for the last 20 days
  const generateCalendarGrid = () => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    const weeks = []
    
    // Create 4 weeks of data
    for (let week = 0; week < 4; week++) {
      const weekData = []
      for (let day = 0; day < 7; day++) {
        const dataIndex = week * 7 + day
        if (dataIndex < currentData.length) {
          const item = currentData[dataIndex]
          weekData.push({
            day: days[day],
            date: item.date,
            value: item.value,
            intensity: item.intensity
          })
        } else {
          weekData.push(null)
        }
      }
      weeks.push(weekData)
    }
    
    return weeks
  }

  const calendarData = generateCalendarGrid()

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 compact-card">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Activity Heatmap
          </h3>
          <p className="text-sm text-gray-500">
            Daily activity intensity over the last month
          </p>
        </div>
        
        <select
          value={selectedMetric}
          onChange={(e) => setSelectedMetric(e.target.value)}
          className="mt-2 sm:mt-0 compact-btn border border-gray-300 rounded-md text-sm"
        >
          {metricOptions.map((option) => (
            <option key={option.key} value={option.key}>
              {option.name.en}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-4">
        <div className="grid grid-cols-7 gap-1 text-xs text-gray-500 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="text-center py-1">
              {day}
            </div>
          ))}
        </div>
        
        <div className="space-y-1">
          {calendarData.map((week, weekIndex) => (
            <div key={weekIndex} className="grid grid-cols-7 gap-1">
              {week.map((day, dayIndex) => (
                <div key={dayIndex} className="aspect-square">
                  {day ? (
                    <div
                      className="w-full h-full rounded border border-gray-200 hover:border-blue-300 cursor-pointer transition-colors flex items-center justify-center group relative"
                      style={{ backgroundColor: getIntensityColor(day.intensity) }}
                      title={`${new Date(day.date).toLocaleDateString()}: ${formatValue(day.value, selectedMetric)}`}
                    >
                      <span className="text-xs font-medium text-gray-700 opacity-0 group-hover:opacity-100">
                        {new Date(day.date).getDate()}
                      </span>
                      
                      {/* Tooltip */}
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                        {new Date(day.date).toLocaleDateString()}<br />
                        {formatValue(day.value, selectedMetric)}
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full bg-gray-100 rounded" />
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-between text-xs text-gray-500">
        <span>Less</span>
        <div className="flex items-center gap-1">
          {[0.1, 0.3, 0.5, 0.7, 1.0].map((intensity, index) => (
            <div
              key={index}
              className="w-3 h-3 rounded border"
              style={{ backgroundColor: getIntensityColor(intensity) }}
            />
          ))}
        </div>
        <span>More</span>
      </div>
    </div>
  )
}

export default TrendHeatmap
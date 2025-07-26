import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '../../hooks/useLanguage'
import { approximateJalaliDate, getBusinessPeriod } from '../../utils/jalaliCalendar'
import { formatIranianRial } from '../../utils/currencyFormatter'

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
  const { i18n, t } = useTranslation()
  const { isRTL } = useLanguage()
  const [selectedMetric, setSelectedMetric] = useState('revenue')

  const getIntensityColor = (intensity: number, date?: string): string => {
    const opacity = Math.max(0.1, intensity)
    
    // Apply different colors based on Persian business periods
    if (date) {
      const jalaliDate = approximateJalaliDate(new Date(date))
      const businessPeriod = getBusinessPeriod(jalaliDate)
      
      switch (businessPeriod.type) {
        case 'nowruz':
          return `rgba(244, 63, 94, ${opacity})` // Red for holidays
        case 'peak_q2':
        case 'peak_q4':
          return `rgba(34, 197, 94, ${opacity})` // Green for peak seasons
        default:
          return `rgba(59, 130, 246, ${opacity})` // Blue for normal
      }
    }
    
    return `rgba(59, 130, 246, ${opacity})`
  }

  const formatValue = (value: number, metric: string): string => {
    switch (metric) {
      case 'revenue':
        return formatIranianRial(value, 'compact', isRTL ? 'fa-IR' : 'en-US')
      case 'customerActivity':
        return value.toLocaleString()
      case 'serviceProvisioning':
        return `${value} ${t('common.dashboard-page.components.services')}`
      case 'supportTicketVolume':
        return `${value} ${t('common.dashboard-page.components.tickets')}`
      default:
        return value.toString()
    }
  }

  const currentData = data[selectedMetric] || []

  // Generate a simple grid layout for the last 20 days
  const generateCalendarGrid = () => {
    // Persian/Jalali calendar week starts Saturday and ends Friday
    const days = isRTL ? 
      [t('common.days.full.sat'), t('common.days.full.sun'), t('common.days.full.mon'), t('common.days.full.tue'), t('common.days.full.wed'), t('common.days.full.thu'), t('common.days.full.fri')] :
      ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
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
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary compact-card stacking-context">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">
            {t('common.dashboard-page.components.activity-heatmap')}
          </h3>
          <p className="text-sm text-text-tertiary">
            {t('common.dashboard-page.components.daily-activity')}
          </p>
        </div>
        
        <select
          value={selectedMetric}
          onChange={(e) => setSelectedMetric(e.target.value)}
          className="mt-2 sm:mt-0 compact-btn border border-border-secondary rounded-md text-sm"
        >
          {metricOptions.map((option) => (
            <option key={option.key} value={option.key}>
              {option.name[i18n.language as 'en' | 'fa']}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-4">
        <div className="grid grid-cols-7 gap-1 text-xs text-text-tertiary mb-2">
          {(isRTL ? 
            [t('common.days.full.sat'), t('common.days.full.sun'), t('common.days.full.mon'), t('common.days.full.tue'), t('common.days.full.wed'), t('common.days.full.thu'), t('common.days.full.fri')] :
            ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
          ).map(day => (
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
                      className="w-full h-full rounded border border-border-primary hover:border-blue-300 cursor-pointer transition-colors flex items-center justify-center group relative"
                      style={{ backgroundColor: getIntensityColor(day.intensity, day.date) }}
                      title={`${new Date(day.date).toLocaleDateString(isRTL ? 'fa-IR' : 'en-US')}: ${formatValue(day.value, selectedMetric)}`}
                    >
                      <span className="text-xs font-medium text-text-secondary opacity-0 group-hover:opacity-100">
                        {new Date(day.date).getDate()}
                      </span>
                      
                      {/* Tooltip */}
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-tooltip pointer-events-none shadow-lg">
                        <div className="font-medium">{new Date(day.date).toLocaleDateString(isRTL ? 'fa-IR' : 'en-US')}</div>
                        <div className="text-gray-300">{formatValue(day.value, selectedMetric)}</div>
                        {/* Tooltip arrow */}
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-px">
                          <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full bg-bg-tertiary rounded" />
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-text-tertiary">
          <span className="mr-2">{t('common.dashboard-page.components.less')}</span>
          <div className="flex items-center gap-1 md:gap-2 mx-2">
            {[0.1, 0.3, 0.5, 0.7, 1.0].map((intensity, index) => (
              <div
                key={index}
                className="w-3 h-3 md:w-4 md:h-4 rounded border border-border-primary"
                style={{ backgroundColor: getIntensityColor(intensity) }}
              />
            ))}
          </div>
          <span className="ml-2">{t('common.dashboard-page.components.more')}</span>
        </div>
        
        {/* Persian Business Period Legend */}
        <div className="flex items-center justify-center gap-4 text-xs text-text-secondary pt-2 border-t">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded border" style={{ backgroundColor: 'rgba(59, 130, 246, 0.6)' }} />
            <span>{t('common.dashboard-page.components.normal-period')}</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded border" style={{ backgroundColor: 'rgba(34, 197, 94, 0.6)' }} />
            <span>{t('common.dashboard-page.components.peak-season')}</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded border" style={{ backgroundColor: 'rgba(244, 63, 94, 0.6)' }} />
            <span>{t('common.dashboard-page.components.nowruz-period')}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TrendHeatmap
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Calendar, TrendingUp, AlertCircle, Download } from 'lucide-react'
import { HeatmapData } from '../../services/mockSalesData'

interface ServicePerformanceHeatmapProps {
  data: HeatmapData[]
  isLoading: boolean
}

const ServicePerformanceHeatmap = ({ data, isLoading }: ServicePerformanceHeatmapProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'
  const [selectedPeriod, setSelectedPeriod] = useState<'30days' | '3months' | 'year'>('30days')
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [comparisonMode, setComparisonMode] = useState(false)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
      notation: 'compact'
    }).format(amount)
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return new Intl.DateTimeFormat(isRTL ? 'fa-IR' : 'en-US', {
      month: 'short',
      day: 'numeric'
    }).format(date)
  }

  const getIntensityColor = (intensity: number) => {
    if (intensity >= 80) return 'bg-green-700'
    if (intensity >= 60) return 'bg-green-600'
    if (intensity >= 40) return 'bg-green-500'
    if (intensity >= 20) return 'bg-green-400'
    return 'bg-green-300'
  }

  const getDayName = (dayOfWeek: number) => {
    const days = isRTL 
      ? ['ی', 'د', 'س', 'چ', 'پ', 'ج', 'ش']
      : ['S', 'M', 'T', 'W', 'T', 'F', 'S']
    return days[dayOfWeek]
  }

  if (isLoading) {
    return (
      <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-bg-tertiary rounded w-1/2 mb-6"></div>
          <div className="grid grid-cols-7 gap-2 mb-4">
            {[...Array(7)].map((_, i) => (
              <div key={i} className="h-6 bg-bg-tertiary rounded"></div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-2">
            {[...Array(35)].map((_, i) => (
              <div key={i} className="h-12 bg-bg-tertiary rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // Filter data based on selected period
  let filteredData = data
  
  switch (selectedPeriod) {
    case '30days':
      filteredData = data.slice(-30)
      break
    case '3months':
      filteredData = data.slice(-90)
      break
    case 'year':
      filteredData = data
      break
  }

  // Organize data by weeks
  const weeks: HeatmapData[][] = []
  let currentWeek: HeatmapData[] = []
  
  // Add empty cells for the first week if needed
  const firstDay = new Date(filteredData[0].date).getDay()
  for (let i = 0; i < firstDay; i++) {
    currentWeek.push({
      date: '',
      revenue: 0,
      intensity: 0,
      dayOfWeek: i,
      weekOfMonth: 0
    })
  }

  filteredData.forEach((day) => {
    currentWeek.push(day)
    if (currentWeek.length === 7) {
      weeks.push(currentWeek)
      currentWeek = []
    }
  })

  // Add remaining days
  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push({
        date: '',
        revenue: 0,
        intensity: 0,
        dayOfWeek: currentWeek.length,
        weekOfMonth: 0
      })
    }
    weeks.push(currentWeek)
  }

  // Calculate statistics
  const totalRevenue = filteredData.reduce((sum, day) => sum + day.revenue, 0)
  const avgRevenue = totalRevenue / filteredData.length
  const peakDay = filteredData.reduce((max, day) => day.revenue > max.revenue ? day : max, filteredData[0])
  const lowDay = filteredData.reduce((min, day) => day.revenue < min.revenue ? day : min, filteredData[0])

  // Detect patterns
  const weekendAvg = filteredData
    .filter(d => d.dayOfWeek === 0 || d.dayOfWeek === 6)
    .reduce((sum, d, _, arr) => sum + d.revenue / arr.length, 0)
  
  const weekdayAvg = filteredData
    .filter(d => d.dayOfWeek > 0 && d.dayOfWeek < 6)
    .reduce((sum, d, _, arr) => sum + d.revenue / arr.length, 0)

  const weekendPattern = weekendAvg < weekdayAvg * 0.8

  const exportData = () => {
    console.log('Exporting heatmap data...', filteredData)
  }

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-text-primary flex items-center gap-2">
          <Calendar className="text-interactive-primary" size={20} />
          {t('sales.heatmap.title')}
        </h2>
        
        <div className="flex items-center gap-2">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value as '30days' | '3months' | 'year')}
            className="px-3 py-1 text-sm border border-border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-interactive-primary"
          >
            <option value="30days">{t('sales.heatmap.last30days')}</option>
            <option value="3months">{t('sales.heatmap.last3months')}</option>
            <option value="year">{t('sales.heatmap.yearView')}</option>
          </select>
          
          <button
            onClick={() => setComparisonMode(!comparisonMode)}
            className={`px-3 py-1 text-sm rounded-lg transition-colors ${
              comparisonMode 
                ? 'bg-interactive-primary text-white' 
                : 'bg-bg-tertiary text-text-secondary hover:bg-bg-tertiary'
            }`}
          >
            {t('sales.heatmap.compare')}
          </button>
          
          <button
            onClick={exportData}
            className="p-2 text-text-secondary hover:text-text-primary"
          >
            <Download size={16} />
          </button>
        </div>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {[0, 1, 2, 3, 4, 5, 6].map(day => (
          <div key={day} className="text-center text-xs font-medium text-text-secondary">
            {getDayName(day)}
          </div>
        ))}
      </div>

      {/* Heatmap grid */}
      <div className="space-y-2 mb-6">
        {weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="grid grid-cols-7 gap-2">
            {week.map((day, dayIndex) => (
              <div
                key={`${weekIndex}-${dayIndex}`}
                onClick={() => day.date && setSelectedDate(day.date)}
                className={`
                  relative h-12 rounded cursor-pointer transition-all
                  ${day.date ? getIntensityColor(day.intensity) : 'bg-bg-tertiary'}
                  ${selectedDate === day.date ? 'ring-2 ring-interactive-primary ring-offset-2' : ''}
                  ${day.date ? 'hover:opacity-80' : ''}
                `}
              >
                {day.date && (
                  <>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xs font-medium text-white">
                        {new Date(day.date).getDate()}
                      </span>
                    </div>
                    {/* Peak day indicator */}
                    {day.date === peakDay.date && (
                      <div className="absolute top-0 right-0 w-2 h-2 bg-yellow-400 rounded-full"></div>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <span className="text-sm text-text-secondary">{t('sales.heatmap.less')}</span>
          <div className="flex gap-1">
            {[20, 40, 60, 80, 100].map(intensity => (
              <div
                key={intensity}
                className={`w-8 h-4 rounded ${getIntensityColor(intensity)}`}
              />
            ))}
          </div>
          <span className="text-sm text-text-secondary">{t('sales.heatmap.more')}</span>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-bg-secondary rounded-lg p-3">
          <p className="text-xs text-text-secondary">{t('sales.heatmap.avgDaily')}</p>
          <p className="text-lg font-semibold text-text-primary">{formatCurrency(avgRevenue)}</p>
        </div>
        <div className="bg-green-50 rounded-lg p-3">
          <p className="text-xs text-text-secondary">{t('sales.heatmap.peakDay')}</p>
          <p className="text-lg font-semibold text-green-600">{formatCurrency(peakDay.revenue)}</p>
          <p className="text-xs text-text-tertiary">{formatDate(peakDay.date)}</p>
        </div>
        <div className="bg-red-50 rounded-lg p-3">
          <p className="text-xs text-text-secondary">{t('sales.heatmap.lowDay')}</p>
          <p className="text-lg font-semibold text-red-600">{formatCurrency(lowDay.revenue)}</p>
          <p className="text-xs text-text-tertiary">{formatDate(lowDay.date)}</p>
        </div>
        <div className="bg-interactive-primary/10 rounded-lg p-3">
          <p className="text-xs text-text-secondary">{t('sales.heatmap.totalPeriod')}</p>
          <p className="text-lg font-semibold text-interactive-primary">{formatCurrency(totalRevenue)}</p>
        </div>
      </div>

      {/* Pattern Detection */}
      <div className="space-y-3">
        {weekendPattern && (
          <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg">
            <AlertCircle className="text-amber-600 mt-0.5" size={16} />
            <div>
              <p className="text-sm font-medium text-amber-900">
                {t('sales.heatmap.weekendPattern')}
              </p>
              <p className="text-xs text-amber-700 mt-1">
                {t('sales.heatmap.weekendRevenue')}: {formatCurrency(weekendAvg)} {t('sales.heatmap.vs')} {formatCurrency(weekdayAvg)}
              </p>
            </div>
          </div>
        )}
        
        {peakDay.intensity > 90 && (
          <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
            <TrendingUp className="text-green-600 mt-0.5" size={16} />
            <div>
              <p className="text-sm font-medium text-green-900">
                {t('sales.heatmap.exceptionalDays')}
              </p>
              <p className="text-xs text-green-700 mt-1">
                {filteredData.filter(d => d.intensity > 90).length} {t('sales.heatmap.daysAbove90')}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Selected Date Details */}
      {selectedDate && (
        <div className="mt-6 p-4 bg-interactive-primary/10 rounded-lg border border-interactive-primary/20">
          <p className="text-sm font-medium text-interactive-primary mb-2">
            {t('sales.heatmap.dateDetails')}: {formatDate(selectedDate)}
          </p>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-interactive-primary">{t('sales.heatmap.revenue')}:</span>
              <span className="font-medium text-interactive-primary ml-2">
                {formatCurrency(filteredData.find(d => d.date === selectedDate)?.revenue || 0)}
              </span>
            </div>
            <div>
              <span className="text-interactive-primary">{t('sales.heatmap.intensity')}:</span>
              <span className="font-medium text-interactive-primary ml-2">
                {filteredData.find(d => d.date === selectedDate)?.intensity || 0}%
              </span>
            </div>
          </div>
          <button 
            onClick={() => setSelectedDate(null)}
            className="mt-2 text-xs text-interactive-primary hover:text-interactive-hover"
          >
            {t('sales.heatmap.close')}
          </button>
        </div>
      )}
    </div>
  )
}

export default ServicePerformanceHeatmap
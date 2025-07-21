import React from 'react'
import { Calendar, Filter } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '../../hooks/useLanguage'

interface QuickFiltersProps {
  selectedTimeRange: string
  onTimeRangeChange: (range: string) => void
}

const QuickFilters: React.FC<QuickFiltersProps> = ({ selectedTimeRange, onTimeRangeChange }) => {
  const { t } = useTranslation()
  const { isRTL } = useLanguage()
  
  const timeRanges = [
    { key: 'last24hours', label: t('common.dashboard-page.time-ranges.last-24-hours') },
    { key: 'last7days', label: t('common.dashboard-page.time-ranges.last-7-days') },
    { key: 'last30days', label: t('common.dashboard-page.time-ranges.last-30-days') },
    { key: 'lastQuarter', label: t('common.dashboard-page.time-ranges.last-quarter') },
    { key: 'ytd', label: t('common.dashboard-page.time-ranges.year-to-date') }
  ]

  return (
    <div className={`flex flex-wrap items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
      <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
        <Calendar className="icon-sm text-gray-500" />
        <span className="text-sm font-medium text-gray-700">{t('common.dashboard-page.time-ranges.time-range')}:</span>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {timeRanges.map((range) => (
          <button
            key={range.key}
            onClick={() => onTimeRangeChange(range.key)}
            className={`compact-btn-sm rounded-md border transition-colors ${
              selectedTimeRange === range.key
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
            }`}
          >
            {range.label}
          </button>
        ))}
      </div>
      
      <button className="compact-btn-sm bg-white text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 flex items-center gap-2">
        <Filter className="icon-xs" />
        {t('common.buttons.advanced-filters')}
      </button>
    </div>
  )
}

export default QuickFilters
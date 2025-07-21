import React from 'react'
import { Calendar, Filter } from 'lucide-react'

interface QuickFiltersProps {
  selectedTimeRange: string
  onTimeRangeChange: (range: string) => void
}

const QuickFilters: React.FC<QuickFiltersProps> = ({ selectedTimeRange, onTimeRangeChange }) => {
  const timeRanges = [
    { key: 'last24hours', label: 'Last 24 Hours' },
    { key: 'last7days', label: 'Last 7 Days' },
    { key: 'last30days', label: 'Last 30 Days' },
    { key: 'lastQuarter', label: 'Last Quarter' },
    { key: 'ytd', label: 'Year to Date' }
  ]

  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="flex items-center gap-2">
        <Calendar className="icon-sm text-gray-500" />
        <span className="text-sm font-medium text-gray-700">Time Range:</span>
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
        Advanced Filters
      </button>
    </div>
  )
}

export default QuickFilters
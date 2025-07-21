import React from 'react'
import { useTranslation } from 'react-i18next'
import { Calendar } from 'lucide-react'

interface DailyActivityTimelineProps {
  data: unknown
  dateRange: string
}

const DailyActivityTimeline: React.FC<DailyActivityTimelineProps> = ({ _data, _dateRange }) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const _ = useTranslation()

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 compact-card">
      <div className="flex items-center gap-2 mb-4">
        <Calendar className="icon-lg text-teal-600" />
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Daily Activity Timeline
          </h3>
          <p className="text-sm text-gray-500">
            30-day Jalali timeline (Saturday-Friday weeks)
          </p>
        </div>
      </div>
      
      <div className="flex items-center justify-center h-48 text-gray-500">
        <div className="text-center">
          <Calendar size={64} className="mx-auto mb-2 opacity-50" />
          <p>Daily Activity Chart</p>
          <p className="text-xs">[Component under development]</p>
        </div>
      </div>
    </div>
  )
}

export default DailyActivityTimeline
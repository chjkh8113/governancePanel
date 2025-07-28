
import { useTranslation } from 'react-i18next'
import { Calendar } from 'lucide-react'

interface DailyActivityTimelineProps {
  data: unknown
  dateRange: string
}

const DailyActivityTimeline: React.FC<DailyActivityTimelineProps> = ({
  data: _data,
  dateRange: _dateRange
}) => {
  const { t } = useTranslation()

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary compact-card">
      <div className="flex items-center gap-2 mb-4">
        <Calendar className="icon-lg text-teal-600" />
        <div>
          <h3 className="text-lg font-semibold text-text-primary">
            {t('customer.analytics.dailyActivityTimeline')}
          </h3>
          <p className="text-sm text-text-tertiary">
            {t('customer.analytics.30DayJalaliTimeline')}
          </p>
        </div>
      </div>
      
      <div className="flex items-center justify-center h-48 text-text-tertiary">
        <div className="text-center">
          <Calendar size={64} className="mx-auto mb-2 opacity-50" />
          <p>{t('common.underDevelopment.dailyActivityChart')}</p>
          <p className="text-xs">{t('common.underDevelopment.componentInProgress')}</p>
        </div>
      </div>
    </div>
  )
}

export default DailyActivityTimeline
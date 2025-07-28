
import { useTranslation } from 'react-i18next'
import { Heart } from 'lucide-react'

interface HealthScoreDashboardProps {
  data: unknown
}

const HealthScoreDashboard: React.FC<HealthScoreDashboardProps> = ({
  data: _data
}) => {
  const { t } = useTranslation()

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary compact-card">
      <div className="flex items-center gap-2 mb-4">
        <Heart className="icon-lg text-red-600" />
        <div>
          <h3 className="text-lg font-semibold text-text-primary">
            {t('customer.analytics.customerHealthScore')}
          </h3>
          <p className="text-sm text-text-tertiary">
            {t('customer.analytics.healthMetricsDescription')}
          </p>
        </div>
      </div>
      
      <div className="flex items-center justify-center h-48 text-text-tertiary">
        <div className="text-center">
          <Heart size={64} className="mx-auto mb-2 opacity-50" />
          <p>{t('common.underDevelopment.healthScoreGauges')}</p>
          <p className="text-xs">{t('common.underDevelopment.componentInProgress')}</p>
        </div>
      </div>
    </div>
  )
}

export default HealthScoreDashboard
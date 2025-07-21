import React from 'react'
import { useTranslation } from 'react-i18next'
import { Heart } from 'lucide-react'

interface HealthScoreDashboardProps {
  data: unknown
}

const HealthScoreDashboard: React.FC<HealthScoreDashboardProps> = ({
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  data: _data
}) => {
  const { t } = useTranslation()

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 compact-card">
      <div className="flex items-center gap-2 mb-4">
        <Heart className="icon-lg text-red-600" />
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            {t('customer.analytics.customerHealthScore')}
          </h3>
          <p className="text-sm text-gray-500">
            {t('customer.analytics.healthMetricsDescription')}
          </p>
        </div>
      </div>
      
      <div className="flex items-center justify-center h-48 text-gray-500">
        <div className="text-center">
          <Heart size={64} className="mx-auto mb-2 opacity-50" />
          <p>Health Score Gauges</p>
          <p className="text-xs">[Component under development]</p>
        </div>
      </div>
    </div>
  )
}

export default HealthScoreDashboard
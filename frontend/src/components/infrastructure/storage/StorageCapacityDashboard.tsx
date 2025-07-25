import React from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'

const StorageCapacityDashboard: React.FC = () => {
  const { t } = useTranslation('common')
  const { theme } = useTheme()

  return (
    <div className={\}>
      <h3 className="text-lg font-semibold mb-4">StorageCapacityDashboard</h3>
      <p className="text-gray-600 dark:text-gray-400">
        StorageCapacityDashboard functionality is being implemented.
      </p>
    </div>
  )
}

export default StorageCapacityDashboard

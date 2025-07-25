import React from 'react'
// import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'

const CustomerStorageDistribution: React.FC = () => {
  // const { t } = useTranslation('common')
  // const { theme } = useTheme()

  return (
    <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
      <h3 className="text-lg font-semibold mb-4">Customer Storage Distribution</h3>
      <p className="text-gray-600 dark:text-gray-400">
        Customer storage distribution functionality is being implemented.
      </p>
    </div>
  )
}

export default CustomerStorageDistribution
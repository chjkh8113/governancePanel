import React from 'react'
// import { useTranslation } from 'react-i18next'

const CephClusterHealth: React.FC = () => {
  // const { t } = useTranslation('common')

  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
      <h3 className="text-lg font-semibold mb-4">Ceph Cluster Health</h3>
      <p className="text-gray-600 dark:text-gray-400">
        Ceph cluster health monitoring functionality is being implemented.
      </p>
    </div>
  )
}

export default CephClusterHealth
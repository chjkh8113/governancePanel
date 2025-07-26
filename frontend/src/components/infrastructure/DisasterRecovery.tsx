import { useTranslation } from 'react-i18next'
import { useLanguage } from '../../hooks/useLanguage'
import { useTheme } from '../../hooks/useTheme'
import { DataCenter } from '../../data/mockInfrastructureData'

interface DisasterRecoveryProps {
  dataCenters: DataCenter[]
}

const DisasterRecovery = ({ dataCenters }: DisasterRecoveryProps) => {
  const { t } = useTranslation('common')
  const { currentLanguage } = useLanguage()
  const { theme } = useTheme()
  const isRTL = currentLanguage === 'fa'

  const drMetrics = {
    rpo: '15 minutes', // Recovery Point Objective
    rto: '2 hours', // Recovery Time Objective
    lastTest: '2024-01-28',
    testResult: 'success',
    replicationStatus: 'active',
    failoverCapability: 'ready'
  }

  return (
    <div className={`space-y-6 ${isRTL ? 'dir-rtl' : ''}`}>
      <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
        <h3 className="text-lg font-semibold mb-4">{t('infrastructure.dr.title')}</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <h4 className="font-semibold mb-2">{t('infrastructure.dr.objectives')}</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">{t('infrastructure.dr.rpo')}</span>
                <span className="font-semibold">{drMetrics.rpo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">{t('infrastructure.dr.rto')}</span>
                <span className="font-semibold">{drMetrics.rto}</span>
              </div>
            </div>
          </div>

          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <h4 className="font-semibold mb-2">{t('infrastructure.dr.testing')}</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">{t('infrastructure.dr.lastTest')}</span>
                <span className="font-semibold">{drMetrics.lastTest}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">{t('infrastructure.dr.result')}</span>
                <span className={`px-2 py-1 rounded text-xs ${
                  drMetrics.testResult === 'success'
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                }`}>
                  {t(`infrastructure.dr.${drMetrics.testResult}`)}
                </span>
              </div>
            </div>
          </div>

          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <h4 className="font-semibold mb-2">{t('infrastructure.dr.readiness')}</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">{t('infrastructure.dr.replication')}</span>
                <span className={`font-semibold ${
                  drMetrics.replicationStatus === 'active' ? 'text-green-500' : 'text-red-500'
                }`}>
                  {t(`infrastructure.dr.${drMetrics.replicationStatus}`)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">{t('infrastructure.dr.failover')}</span>
                <span className={`font-semibold ${
                  drMetrics.failoverCapability === 'ready' ? 'text-green-500' : 'text-yellow-500'
                }`}>
                  {t(`infrastructure.dr.${drMetrics.failoverCapability}`)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className={`mt-6 p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
          <h4 className="font-semibold mb-3">{t('infrastructure.dr.siteRedundancy')}</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {dataCenters.map(dc => (
              <div key={dc.id} className="text-center">
                <div className={`p-3 rounded-lg ${
                  dc.status === 'operational' 
                    ? 'bg-green-100 dark:bg-green-900' 
                    : 'bg-yellow-100 dark:bg-yellow-900'
                }`}>
                  <h5 className="font-medium">{dc.name}</h5>
                  <p className="text-sm mt-1">{t(`infrastructure.dr.${dc.status}`)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default DisasterRecovery
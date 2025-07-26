import { useTranslation } from 'react-i18next'
import { useLanguage } from '../../hooks/useLanguage'
import { useTheme } from '../../hooks/useTheme'
import { DataCenter } from '../../data/mockInfrastructureData'

interface SecurityAccessProps {
  dataCenters: DataCenter[]
}

const SecurityAccess = ({ dataCenters }: SecurityAccessProps) => {
  const { t } = useTranslation('common')
  const { currentLanguage } = useLanguage()
  const { theme } = useTheme()
  const isRTL = currentLanguage === 'fa'

  return (
    <div className={`space-y-6 ${isRTL ? 'dir-rtl' : ''}`}>
      <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
        <h3 className="text-lg font-semibold mb-4">{t('infrastructure.security.title')}</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {dataCenters.map(dc => (
            <div key={dc.id} className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
              <h4 className="font-semibold mb-3">{dc.name}</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">{t('infrastructure.security.accessToday')}</span>
                  <span className="font-semibold">{dc.security.accessLogsToday}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">{t('infrastructure.security.activeVisitors')}</span>
                  <span className="font-semibold">{dc.security.activeVisitors}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">{t('infrastructure.security.alerts')}</span>
                  <span className={`font-semibold ${dc.security.securityAlerts > 0 ? 'text-red-500' : 'text-green-500'}`}>
                    {dc.security.securityAlerts}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">{t('infrastructure.security.compliance')}</span>
                  <span className="font-semibold">{dc.security.complianceScore}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SecurityAccess
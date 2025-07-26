import { useTranslation } from 'react-i18next'
import { useLanguage } from '../../hooks/useLanguage'
import { useTheme } from '../../hooks/useTheme'
import { DataCenter } from '../../data/mockInfrastructureData'

interface AssetInventoryProps {
  dataCenters: DataCenter[]
}

const AssetInventory = ({ dataCenters }: AssetInventoryProps) => {
  const { t } = useTranslation('common')
  const { currentLanguage } = useLanguage()
  const { theme } = useTheme()
  const isRTL = currentLanguage === 'fa'

  return (
    <div className={`space-y-6 ${isRTL ? 'dir-rtl' : ''}`}>
      <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
        <h3 className="text-lg font-semibold mb-4">{t('infrastructure.assets.title')}</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {dataCenters.map(dc => (
            <div key={dc.id} className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
              <h4 className="font-semibold mb-3">{dc.name}</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">{t('infrastructure.assets.total')}</span>
                  <span className="font-semibold">{dc.assets.totalAssets.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">{t('infrastructure.assets.warrantyExpiring')}</span>
                  <span className="font-semibold text-yellow-500">{dc.assets.warrantyExpiringSoon}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">{t('infrastructure.assets.maintenanceDue')}</span>
                  <span className="font-semibold text-orange-500">{dc.assets.maintenanceDue}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">{t('infrastructure.assets.endOfLife')}</span>
                  <span className="font-semibold text-red-500">{dc.assets.endOfLife}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AssetInventory
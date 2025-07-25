import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '../../hooks/useLanguage'
import { useTheme } from '../../hooks/useTheme'
import { DataCenter } from '../../data/mockInfrastructureData'

interface NetworkInfrastructureProps {
  dataCenters: DataCenter[]
}

const NetworkInfrastructure = ({ dataCenters }: NetworkInfrastructureProps) => {
  const { t } = useTranslation('common')
  const { language } = useLanguage()
  const { theme } = useTheme()
  const isRTL = language === 'fa'

  return (
    <div className={`space-y-6 ${isRTL ? 'dir-rtl' : ''}`}>
      <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
        <h3 className="text-lg font-semibold mb-4">{t('infrastructure.network.topology')}</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {dataCenters.map(dc => (
            <div key={dc.id} className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
              <h4 className="font-semibold mb-3">{dc.name}</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">{t('infrastructure.network.bandwidth')}</span>
                  <span className="font-semibold">{dc.network.bandwidth} Gbps</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">{t('infrastructure.network.utilization')}</span>
                  <span className={`font-semibold ${dc.network.utilization > 80 ? 'text-red-500' : dc.network.utilization > 60 ? 'text-yellow-500' : 'text-green-500'}`}>
                    {dc.network.utilization}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">{t('infrastructure.network.latency')}</span>
                  <span className="font-semibold">{dc.network.latency} ms</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">{t('infrastructure.overview.connections')}</span>
                  <span className="font-semibold">{dc.network.connections.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default NetworkInfrastructure
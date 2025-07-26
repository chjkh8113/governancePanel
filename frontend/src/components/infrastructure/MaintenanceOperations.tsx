import { useTranslation } from 'react-i18next'
import { useLanguage } from '../../hooks/useLanguage'
import { useTheme } from '../../hooks/useTheme'
import { DataCenter } from '../../data/mockInfrastructureData'

interface MaintenanceOperationsProps {
  dataCenters: DataCenter[]
}

const MaintenanceOperations = ({ dataCenters: _dataCenters }: MaintenanceOperationsProps) => {
  const { t } = useTranslation('common')
  const { currentLanguage } = useLanguage()
  const { theme } = useTheme()
  const isRTL = currentLanguage === 'fa'

  const maintenanceTasks = [
    { id: 1, task: t('infrastructure.maintenance.tasks.cooling'), date: '2024-02-15', status: 'scheduled' },
    { id: 2, task: t('infrastructure.maintenance.tasks.ups'), date: '2024-02-20', status: 'scheduled' },
    { id: 3, task: t('infrastructure.maintenance.tasks.generator'), date: '2024-02-10', status: 'completed' },
    { id: 4, task: t('infrastructure.maintenance.tasks.network'), date: '2024-02-25', status: 'scheduled' }
  ]

  return (
    <div className={`space-y-6 ${isRTL ? 'dir-rtl' : ''}`}>
      <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
        <h3 className="text-lg font-semibold mb-4">{t('infrastructure.maintenance.title')}</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                <th className="text-left py-3 px-4">{t('infrastructure.maintenance.task')}</th>
                <th className="text-left py-3 px-4">{t('infrastructure.maintenance.date')}</th>
                <th className="text-left py-3 px-4">{t('infrastructure.maintenance.status')}</th>
              </tr>
            </thead>
            <tbody>
              {maintenanceTasks.map(task => (
                <tr key={task.id} className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                  <td className="py-3 px-4">{task.task}</td>
                  <td className="py-3 px-4">{task.date}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded text-xs ${
                      task.status === 'completed' 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                        : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                    }`}>
                      {t(`infrastructure.maintenance.${task.status}`)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default MaintenanceOperations
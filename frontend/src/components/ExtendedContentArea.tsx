import { FileText, Activity, Settings, Bell } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface ExtendedContentAreaProps {
  className?: string
}

const ExtendedContentArea = ({ className = "" }: ExtendedContentAreaProps) => {
  const { t } = useTranslation()
  const contentItems = [
    {
      id: 1,
      typeKey: 'common.extendedContentArea.contentTypes.systemAlert',
      titleKey: 'common.extendedContentArea.systemAlert.title',
      descriptionKey: 'common.extendedContentArea.systemAlert.description',
      icon: <Settings size={16} className="text-blue-600" />,
      timeKey: 'common.extendedContentArea.timeAgo.hoursAgo',
      timeValue: 2,
      status: 'info'
    },
    {
      id: 2,
      typeKey: 'common.extendedContentArea.contentTypes.performanceReport',
      titleKey: 'common.extendedContentArea.performanceReport.title',
      descriptionKey: 'common.extendedContentArea.performanceReport.description',
      icon: <Activity size={16} className="text-green-600" />,
      timeKey: 'common.extendedContentArea.timeAgo.hoursAgo',
      timeValue: 4,
      status: 'success'
    },
    {
      id: 3,
      typeKey: 'common.extendedContentArea.contentTypes.documentation',
      titleKey: 'common.extendedContentArea.documentation.title',
      descriptionKey: 'common.extendedContentArea.documentation.description',
      icon: <FileText size={16} className="text-purple-600" />,
      timeKey: 'common.extendedContentArea.timeAgo.dayAgo',
      timeValue: 1,
      status: 'neutral'
    }
  ]

  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-200 p-4 ${className}`}>
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <Bell size={20} className="text-blue-600" />
        {t('common.extendedContentArea.title')}
      </h3>
      
      <div className="space-y-3">
        {contentItems.map(item => (
          <div key={item.id} className="border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-0.5">
                {item.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs text-gray-500 uppercase font-medium">
                    {t(item.typeKey)}
                  </span>
                  <span className="text-xs text-gray-400">• {t(item.timeKey, { count: item.timeValue })}</span>
                </div>
                <h4 className="text-sm font-medium text-gray-900 mb-1">
                  {t(item.titleKey)}
                </h4>
                <p className="text-xs text-gray-600 line-clamp-2">
                  {t(item.descriptionKey)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 pt-3 border-t border-gray-200">
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-500">{t('common.extendedContentArea.itemsShown', { shown: 3, total: 12 })}</span>
          <button className="text-blue-600 hover:text-blue-700 font-medium">
            {t('common.extendedContentArea.viewAllUpdates')}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ExtendedContentArea
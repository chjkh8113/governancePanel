import { FileText, Activity, Settings, Bell } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import LocalizedNumber from './LocalizedNumber'

interface ExtendedContentAreaProps {
  className?: string
}

const ExtendedContentArea = ({ className = "" }: ExtendedContentAreaProps) => {
  const { t } = useTranslation()
  
  const contentItems = [
    {
      id: 1,
      typeKey: 'common.extendedContentArea.security',
      titleKey: 'common.extendedContentArea.securityPatch',
      descriptionKey: 'common.extendedContentArea.securityPatchDesc',
      icon: <Settings size={16} className="text-blue-600 dark:text-blue-400" />,
      timeValue: 2,
      timeUnit: 'hours',
      status: 'info'
    },
    {
      id: 2,
      typeKey: 'common.extendedContentArea.performance',
      titleKey: 'common.extendedContentArea.performanceReport',
      descriptionKey: 'common.extendedContentArea.performanceReportDesc',
      icon: <Activity size={16} className="text-green-600 dark:text-green-400" />,
      timeValue: 4,
      timeUnit: 'hours',
      status: 'success'
    },
    {
      id: 3,
      typeKey: 'common.extendedContentArea.documentation',
      titleKey: 'common.extendedContentArea.apiDocs',
      descriptionKey: 'common.extendedContentArea.apiDocsDesc',
      icon: <FileText size={16} className="text-purple-600 dark:text-purple-400" />,
      timeValue: 1,
      timeUnit: 'days',
      status: 'neutral'
    }
  ]

  return (
    <div className={`bg-bg-primary rounded-lg shadow-sm border border-border-primary p-4 ${className}`}>
      <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
        <Bell size={20} className="text-interactive-primary" />
        {t('common.extendedContentArea.title')}
      </h3>
      
      <div className="space-y-3">
        {contentItems.map(item => (
          <div key={item.id} className="border border-border-primary rounded-lg p-3 hover:bg-bg-secondary transition-colors">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-0.5">
                {item.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs text-text-tertiary uppercase font-medium">
                    {t(item.typeKey)}
                  </span>
                  <span className="text-xs text-text-tertiary">• {t('common.extendedContentArea.updated')} <LocalizedNumber value={item.timeValue} /> {t(`common.extendedContentArea.${item.timeUnit}`)} {t('common.extendedContentArea.ago')}</span>
                </div>
                <h4 className="text-sm font-medium text-text-primary mb-1">
                  {t(item.titleKey)}
                </h4>
                <p className="text-xs text-text-secondary line-clamp-2">
                  {t(item.descriptionKey)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 pt-3 border-t border-border-primary">
        <div className="flex items-center justify-between text-xs">
          <span className="text-text-tertiary"><LocalizedNumber value={3} /> of <LocalizedNumber value={12} /> items shown</span>
          <button className="text-interactive-primary hover:text-interactive-hover font-medium">
            {t('common.extendedContentArea.viewDetails')} →
          </button>
        </div>
      </div>
    </div>
  )
}

export default ExtendedContentArea
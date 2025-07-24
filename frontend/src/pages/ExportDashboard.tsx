import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../hooks/useTheme'
import ExportTemplateManager from '../components/export/ExportTemplateManager'
import DataSourceSelector from '../components/export/DataSourceSelector'
import AdvancedFieldSelection from '../components/export/AdvancedFieldSelection'
import ExportSchedulingSystem from '../components/export/ExportSchedulingSystem'
import DataFilteringConditions from '../components/export/DataFilteringConditions'
import FormatCustomization from '../components/export/FormatCustomization'
import DataPrivacySecurity from '../components/export/DataPrivacySecurity'
import ExportQueueManagement from '../components/export/ExportQueueManagement'
import DataTransformationTools from '../components/export/DataTransformationTools'
import ExportAnalyticsMonitoring from '../components/export/ExportAnalyticsMonitoring'

const ExportDashboard = () => {
  const { t } = useTranslation()
  const { theme } = useTheme()
  const [activeSection, setActiveSection] = useState('templates')

  const sections = [
    { id: 'templates', label: t('export.sections.templates'), component: ExportTemplateManager },
    { id: 'dataSources', label: t('export.sections.dataSources'), component: DataSourceSelector },
    { id: 'fieldSelection', label: t('export.sections.fieldSelection'), component: AdvancedFieldSelection },
    { id: 'scheduling', label: t('export.sections.scheduling'), component: ExportSchedulingSystem },
    { id: 'filtering', label: t('export.sections.filtering'), component: DataFilteringConditions },
    { id: 'formatting', label: t('export.sections.formatting'), component: FormatCustomization },
    { id: 'security', label: t('export.sections.security'), component: DataPrivacySecurity },
    { id: 'queue', label: t('export.sections.queue'), component: ExportQueueManagement },
    { id: 'transformation', label: t('export.sections.transformation'), component: DataTransformationTools },
    { id: 'analytics', label: t('export.sections.analytics'), component: ExportAnalyticsMonitoring }
  ]

  const ActiveComponent = sections.find(s => s.id === activeSection)?.component || ExportTemplateManager

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="container mx-auto px-4 py-8">
        <h1 className={`text-3xl font-bold mb-8 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('export.title')}
        </h1>

        {/* Section Navigation */}
        <div className="flex flex-wrap gap-2 mb-8">
          {sections.map(section => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeSection === section.id
                  ? theme === 'dark'
                    ? 'bg-blue-600 text-white'
                    : 'bg-blue-500 text-white'
                  : theme === 'dark'
                    ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              {section.label}
            </button>
          ))}
        </div>

        {/* Active Section Component */}
        <div className={`rounded-lg shadow-lg p-6 ${
          theme === 'dark' ? 'bg-gray-800' : 'bg-white'
        }`}>
          <ActiveComponent />
        </div>
      </div>
    </div>
  )
}

export default ExportDashboard
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../hooks/useTheme'
import { 
  DocumentTextIcon, 
  DocumentDuplicateIcon,
  PlusCircleIcon,
  ShareIcon,
  TrashIcon,
  PencilIcon,
  FolderOpenIcon
} from '@heroicons/react/24/outline'

interface ExportTemplate {
  id: string
  name: string
  description: string
  category: string
  fields: string[]
  isCustom: boolean
  isShared: boolean
  lastModified: string
  createdBy: string
}

const ExportTemplateManager = () => {
  const { t } = useTranslation()
  const { theme } = useTheme()
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null)
  const [showTemplateBuilder, setShowTemplateBuilder] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const templates: ExportTemplate[] = [
    {
      id: '1',
      name: t('export.templates.executiveSummary'),
      description: t('export.templates.executiveSummaryDesc'),
      category: 'executive',
      fields: ['revenue', 'customers', 'services', 'performance'],
      isCustom: false,
      isShared: true,
      lastModified: '2024-01-15',
      createdBy: 'System'
    },
    {
      id: '2',
      name: t('export.templates.financialReport'),
      description: t('export.templates.financialReportDesc'),
      category: 'financial',
      fields: ['revenue', 'expenses', 'profit', 'cashflow'],
      isCustom: false,
      isShared: true,
      lastModified: '2024-01-14',
      createdBy: 'System'
    },
    {
      id: '3',
      name: t('export.templates.customerList'),
      description: t('export.templates.customerListDesc'),
      category: 'customers',
      fields: ['name', 'email', 'phone', 'status', 'revenue'],
      isCustom: false,
      isShared: true,
      lastModified: '2024-01-13',
      createdBy: 'System'
    },
    {
      id: '4',
      name: t('export.templates.serviceInventory'),
      description: t('export.templates.serviceInventoryDesc'),
      category: 'services',
      fields: ['service', 'status', 'customers', 'revenue'],
      isCustom: false,
      isShared: true,
      lastModified: '2024-01-12',
      createdBy: 'System'
    },
    {
      id: '5',
      name: t('export.templates.monthlyPerformance'),
      description: t('export.templates.monthlyPerformanceDesc'),
      category: 'performance',
      fields: ['metrics', 'targets', 'achievements', 'trends'],
      isCustom: false,
      isShared: true,
      lastModified: '2024-01-11',
      createdBy: 'System'
    }
  ]

  const categories = [
    { id: 'all', name: t('export.categories.all') },
    { id: 'executive', name: t('export.categories.executive') },
    { id: 'financial', name: t('export.categories.financial') },
    { id: 'customers', name: t('export.categories.customers') },
    { id: 'services', name: t('export.categories.services') },
    { id: 'performance', name: t('export.categories.performance') }
  ]

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('export.templateManager.title')}
        </h2>
        <button
          onClick={() => setShowTemplateBuilder(true)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
            theme === 'dark'
              ? 'bg-blue-600 hover:bg-blue-700 text-white'
              : 'bg-blue-500 hover:bg-blue-600 text-white'
          }`}
        >
          <PlusCircleIcon className="w-5 h-5" />
          {t('export.templateManager.createTemplate')}
        </button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder={t('export.templateManager.searchPlaceholder')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full px-4 py-2 rounded-lg border ${
              theme === 'dark'
                ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
            }`}
          />
        </div>
        <div className="flex gap-2">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedCategory === category.id
                  ? theme === 'dark'
                    ? 'bg-blue-600 text-white'
                    : 'bg-blue-500 text-white'
                  : theme === 'dark'
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTemplates.map(template => (
          <div
            key={template.id}
            className={`p-4 rounded-lg border cursor-pointer transition-all ${
              selectedTemplate === template.id
                ? theme === 'dark'
                  ? 'border-blue-500 bg-gray-700'
                  : 'border-blue-500 bg-blue-50'
                : theme === 'dark'
                  ? 'border-gray-700 bg-gray-800 hover:border-gray-600'
                  : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
            onClick={() => setSelectedTemplate(template.id)}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <DocumentTextIcon className={`w-5 h-5 ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                }`} />
                <h3 className={`font-semibold ${
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}>
                  {template.name}
                </h3>
              </div>
              {template.isShared && (
                <ShareIcon className={`w-4 h-4 ${
                  theme === 'dark' ? 'text-blue-400' : 'text-blue-500'
                }`} />
              )}
            </div>
            <p className={`text-sm mb-3 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
            }`}>
              {template.description}
            </p>
            <div className="flex items-center justify-between text-xs">
              <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}>
                {template.createdBy}
              </span>
              <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}>
                {template.lastModified}
              </span>
            </div>
            {selectedTemplate === template.id && (
              <div className="mt-3 pt-3 border-t flex gap-2">
                <button className={`flex-1 flex items-center justify-center gap-1 px-2 py-1 rounded text-sm ${
                  theme === 'dark'
                    ? 'bg-gray-700 hover:bg-gray-600 text-gray-300 border-gray-600'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300'
                } border`}>
                  <DocumentDuplicateIcon className="w-4 h-4" />
                  {t('export.actions.duplicate')}
                </button>
                <button className={`flex-1 flex items-center justify-center gap-1 px-2 py-1 rounded text-sm ${
                  theme === 'dark'
                    ? 'bg-gray-700 hover:bg-gray-600 text-gray-300 border-gray-600'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300'
                } border`}>
                  <PencilIcon className="w-4 h-4" />
                  {t('export.actions.edit')}
                </button>
                {template.isCustom && (
                  <button className={`flex items-center justify-center px-2 py-1 rounded text-sm ${
                    theme === 'dark'
                      ? 'bg-red-600 hover:bg-red-700 text-white'
                      : 'bg-red-500 hover:bg-red-600 text-white'
                  }`}>
                    <TrashIcon className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Template Builder Modal (placeholder) */}
      {showTemplateBuilder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`p-6 rounded-lg max-w-2xl w-full mx-4 ${
            theme === 'dark' ? 'bg-gray-800' : 'bg-white'
          }`}>
            <h3 className={`text-xl font-bold mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              {t('export.templateBuilder.title')}
            </h3>
            <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>
              {t('export.templateBuilder.placeholder')}
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setShowTemplateBuilder(false)}
                className={`px-4 py-2 rounded-lg ${
                  theme === 'dark'
                    ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                }`}
              >
                {t('common.cancel')}
              </button>
              <button
                onClick={() => setShowTemplateBuilder(false)}
                className={`px-4 py-2 rounded-lg ${
                  theme === 'dark'
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : 'bg-blue-500 hover:bg-blue-600 text-white'
                }`}
              >
                {t('common.save')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ExportTemplateManager
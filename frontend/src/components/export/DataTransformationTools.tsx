import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../hooks/useTheme'
import {
  ArrowsRightLeftIcon,
  PlusIcon,
  TrashIcon,
  ArrowRightIcon,
  CodeBracketIcon,
  CircleStackIcon,
  CalendarIcon,
  CurrencyDollarIcon,
  LanguageIcon,
  CalculatorIcon,
  PencilIcon,
  BeakerIcon
} from '@heroicons/react/24/outline'

interface TransformationRule {
  id: string
  name: string
  sourceField: string
  targetField: string
  transformationType: string
  parameters: Record<string, any>
  enabled: boolean
  preview?: string
}

interface TransformationTemplate {
  id: string
  name: string
  description: string
  type: string
  icon: React.ElementType
}

const DataTransformationTools = () => {
  const { t } = useTranslation()
  const { theme } = useTheme()
  const [activeTab, setActiveTab] = useState<'rules' | 'templates'>('rules')
  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedTransform, setSelectedTransform] = useState<string | null>(null)
  
  const [transformations, setTransformations] = useState<TransformationRule[]>([
    {
      id: '1',
      name: t('export.transform.rules.formatPhone'),
      sourceField: 'phone',
      targetField: 'formatted_phone',
      transformationType: 'format',
      parameters: { pattern: '(###) ###-####' },
      enabled: true,
      preview: '(555) 123-4567'
    },
    {
      id: '2',
      name: t('export.transform.rules.calculateAge'),
      sourceField: 'birthdate',
      targetField: 'age',
      transformationType: 'calculate',
      parameters: { formula: 'YEARS_BETWEEN(NOW, birthdate)' },
      enabled: true,
      preview: '25'
    },
    {
      id: '3',
      name: t('export.transform.rules.mergeNames'),
      sourceField: 'first_name,last_name',
      targetField: 'full_name',
      transformationType: 'concatenate',
      parameters: { separator: ' ' },
      enabled: false,
      preview: 'John Doe'
    },
    {
      id: '4',
      name: t('export.transform.rules.convertCurrency'),
      sourceField: 'amount_usd',
      targetField: 'amount_eur',
      transformationType: 'currency',
      parameters: { from: 'USD', to: 'EUR', rate: 0.85 },
      enabled: true,
      preview: '€850.00'
    },
    {
      id: '5',
      name: t('export.transform.rules.persianCalendar'),
      sourceField: 'date',
      targetField: 'persian_date',
      transformationType: 'calendar',
      parameters: { from: 'gregorian', to: 'persian' },
      enabled: true,
      preview: '1402/10/30'
    }
  ])

  const transformationTypes = [
    { id: 'format', name: t('export.transform.types.format'), icon: CodeBracketIcon },
    { id: 'calculate', name: t('export.transform.types.calculate'), icon: CalculatorIcon },
    { id: 'concatenate', name: t('export.transform.types.concatenate'), icon: ArrowsRightLeftIcon },
    { id: 'split', name: t('export.transform.types.split'), icon: ArrowsRightLeftIcon },
    { id: 'replace', name: t('export.transform.types.replace'), icon: PencilIcon },
    { id: 'lookup', name: t('export.transform.types.lookup'), icon: CircleStackIcon },
    { id: 'currency', name: t('export.transform.types.currency'), icon: CurrencyDollarIcon },
    { id: 'calendar', name: t('export.transform.types.calendar'), icon: CalendarIcon },
    { id: 'translate', name: t('export.transform.types.translate'), icon: LanguageIcon }
  ]

  const commonTemplates: TransformationTemplate[] = [
    {
      id: 'date-format',
      name: t('export.transform.templates.dateFormat'),
      description: t('export.transform.templates.dateFormatDesc'),
      type: 'format',
      icon: CalendarIcon
    },
    {
      id: 'currency-convert',
      name: t('export.transform.templates.currencyConvert'),
      description: t('export.transform.templates.currencyConvertDesc'),
      type: 'currency',
      icon: CurrencyDollarIcon
    },
    {
      id: 'text-clean',
      name: t('export.transform.templates.textClean'),
      description: t('export.transform.templates.textCleanDesc'),
      type: 'format',
      icon: BeakerIcon
    },
    {
      id: 'aggregate',
      name: t('export.transform.templates.aggregate'),
      description: t('export.transform.templates.aggregateDesc'),
      type: 'calculate',
      icon: CalculatorIcon
    },
    {
      id: 'persian-calendar',
      name: t('export.transform.templates.persianCalendar'),
      description: t('export.transform.templates.persianCalendarDesc'),
      type: 'calendar',
      icon: CalendarIcon
    },
    {
      id: 'duplicate-remove',
      name: t('export.transform.templates.duplicateRemove'),
      description: t('export.transform.templates.duplicateRemoveDesc'),
      type: 'filter',
      icon: ArrowsRightLeftIcon
    }
  ]

  const toggleTransformation = (id: string) => {
    setTransformations(prev =>
      prev.map(transform =>
        transform.id === id ? { ...transform, enabled: !transform.enabled } : transform
      )
    )
  }

  const removeTransformation = (id: string) => {
    setTransformations(prev => prev.filter(transform => transform.id !== id))
  }

  const getTransformIcon = (type: string) => {
    const transform = transformationTypes.find(t => t.id === type)
    return transform ? transform.icon : CodeBracketIcon
  }

  const getTransformColor = (type: string) => {
    switch (type) {
      case 'format':
      case 'concatenate':
      case 'split':
        return theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
      case 'calculate':
      case 'aggregate':
        return theme === 'dark' ? 'text-green-400' : 'text-green-600'
      case 'currency':
      case 'calendar':
      case 'translate':
        return theme === 'dark' ? 'text-purple-400' : 'text-purple-600'
      default:
        return theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('export.transform.title')}
        </h2>
        <button
          onClick={() => setShowAddModal(true)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
            theme === 'dark'
              ? 'bg-blue-600 hover:bg-blue-700 text-white'
              : 'bg-blue-500 hover:bg-blue-600 text-white'
          }`}
        >
          <PlusIcon className="w-5 h-5" />
          {t('export.transform.addTransformation')}
        </button>
      </div>

      <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
        {t('export.transform.description')}
      </p>

      {/* Tabs */}
      <div className={`flex gap-1 p-1 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'}`}>
        <button
          onClick={() => setActiveTab('rules')}
          className={`flex-1 px-4 py-2 rounded font-medium transition-colors ${
            activeTab === 'rules'
              ? theme === 'dark'
                ? 'bg-gray-700 text-white'
                : 'bg-white text-gray-900 shadow'
              : theme === 'dark'
                ? 'text-gray-400'
                : 'text-gray-600'
          }`}
        >
          {t('export.transform.activeRules')} ({transformations.filter(t => t.enabled).length})
        </button>
        <button
          onClick={() => setActiveTab('templates')}
          className={`flex-1 px-4 py-2 rounded font-medium transition-colors ${
            activeTab === 'templates'
              ? theme === 'dark'
                ? 'bg-gray-700 text-white'
                : 'bg-white text-gray-900 shadow'
              : theme === 'dark'
                ? 'text-gray-400'
                : 'text-gray-600'
          }`}
        >
          {t('export.transform.templates')}
        </button>
      </div>

      {activeTab === 'rules' && (
        <>
          {/* Transformation Rules */}
          <div className="space-y-4">
            {transformations.map((transform) => {
              const Icon = getTransformIcon(transform.transformationType)
              return (
                <div
                  key={transform.id}
                  className={`p-4 rounded-lg border transition-all ${
                    transform.enabled
                      ? theme === 'dark'
                        ? 'border-blue-500 bg-blue-900/20'
                        : 'border-blue-500 bg-blue-50'
                      : theme === 'dark'
                        ? 'border-gray-700 bg-gray-800 opacity-60'
                        : 'border-gray-200 bg-gray-50 opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      <Icon className={`w-5 h-5 ${getTransformColor(transform.transformationType)}`} />
                      <div className="flex-1">
                        <h4 className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                          {transform.name}
                        </h4>
                        <div className={`flex items-center gap-2 mt-1 text-sm ${
                          theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          <span className="font-mono">{transform.sourceField}</span>
                          <ArrowRightIcon className="w-4 h-4" />
                          <span className="font-mono">{transform.targetField}</span>
                          {transform.preview && (
                            <>
                              <span className="mx-2">•</span>
                              <span className={`font-mono ${
                                theme === 'dark' ? 'text-green-400' : 'text-green-600'
                              }`}>
                                {t('export.transform.preview')}: {transform.preview}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedTransform(transform.id)}
                        className={`px-3 py-1 rounded text-sm transition-colors ${
                          theme === 'dark'
                            ? 'text-gray-400 hover:bg-gray-700'
                            : 'text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        {t('export.transform.edit')}
                      </button>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={transform.enabled}
                          onChange={() => toggleTransformation(transform.id)}
                          className="sr-only peer"
                        />
                        <div className={`w-11 h-6 rounded-full peer transition-colors ${
                          theme === 'dark'
                            ? 'bg-gray-700 peer-checked:bg-blue-600'
                            : 'bg-gray-200 peer-checked:bg-blue-500'
                        }`}>
                          <div className={`absolute top-[2px] left-[2px] bg-white rounded-full h-5 w-5 transition-transform ${
                            transform.enabled ? 'translate-x-5' : ''
                          }`}></div>
                        </div>
                      </label>
                      <button
                        onClick={() => removeTransformation(transform.id)}
                        className={`p-2 rounded-lg transition-colors ${
                          theme === 'dark'
                            ? 'text-red-400 hover:bg-gray-700'
                            : 'text-red-600 hover:bg-gray-100'
                        }`}
                      >
                        <TrashIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {transformations.length === 0 && (
            <div className={`text-center py-12 rounded-lg ${
              theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'
            }`}>
              <ArrowsRightLeftIcon className={`w-12 h-12 mx-auto mb-4 ${
                theme === 'dark' ? 'text-gray-600' : 'text-gray-400'
              }`} />
              <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                {t('export.transform.noTransformations')}
              </p>
              <button
                onClick={() => setShowAddModal(true)}
                className={`mt-4 ${
                  theme === 'dark' ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
                }`}
              >
                {t('export.transform.addFirstTransformation')}
              </button>
            </div>
          )}

          {/* Transformation Order */}
          {transformations.length > 1 && (
            <div className={`p-4 rounded-lg ${
              theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'
            }`}>
              <h3 className={`font-medium mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {t('export.transform.executionOrder')}
              </h3>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {t('export.transform.executionOrderDesc')}
              </p>
            </div>
          )}
        </>
      )}

      {activeTab === 'templates' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {commonTemplates.map(template => {
            const Icon = template.icon
            return (
              <div
                key={template.id}
                className={`p-4 rounded-lg border cursor-pointer transition-all ${
                  theme === 'dark'
                    ? 'border-gray-700 bg-gray-800 hover:border-gray-600'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${
                    theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'
                  }`}>
                    <Icon className={`w-5 h-5 ${getTransformColor(template.type)}`} />
                  </div>
                  <div className="flex-1">
                    <h4 className={`font-medium mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                      {template.name}
                    </h4>
                    <p className={`text-sm mb-3 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                      {template.description}
                    </p>
                    <button className={`text-sm ${
                      theme === 'dark' ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
                    }`}>
                      {t('export.transform.useTemplate')}
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Add Transformation Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`p-6 rounded-lg max-w-2xl w-full mx-4 ${
            theme === 'dark' ? 'bg-gray-800' : 'bg-white'
          }`}>
            <h3 className={`text-xl font-bold mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              {t('export.transform.addNewTransformation')}
            </h3>
            <div className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {t('export.transform.transformationType')}
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {transformationTypes.map((type) => {
                    const Icon = type.icon
                    return (
                      <button
                        key={type.id}
                        className={`p-3 rounded-lg border text-left transition-all ${
                          theme === 'dark'
                            ? 'border-gray-700 hover:border-blue-500 hover:bg-blue-900/20'
                            : 'border-gray-200 hover:border-blue-500 hover:bg-blue-50'
                        }`}
                      >
                        <Icon className={`w-5 h-5 mb-2 ${getTransformColor(type.id)}`} />
                        <p className={`text-sm font-medium ${
                          theme === 'dark' ? 'text-white' : 'text-gray-900'
                        }`}>
                          {type.name}
                        </p>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-4">
              <button
                onClick={() => setShowAddModal(false)}
                className={`px-4 py-2 rounded-lg ${
                  theme === 'dark'
                    ? 'text-gray-400 hover:text-gray-300'
                    : 'text-gray-600 hover:text-gray-700'
                }`}
              >
                {t('common.cancel')}
              </button>
              <button
                onClick={() => setShowAddModal(false)}
                className={`px-4 py-2 rounded-lg ${
                  theme === 'dark'
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : 'bg-blue-500 hover:bg-blue-600 text-white'
                }`}
              >
                {t('common.continue')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default DataTransformationTools
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Shuffle, Plus, Trash2, ArrowRight, Code, Database } from 'lucide-react'

interface TransformationRule {
  id: string
  name: string
  sourceField: string
  targetField: string
  transformationType: string
  parameters: Record<string, any>
  enabled: boolean
}

const DataTransformationTools = () => {
  const { t } = useTranslation()
  const [transformations, setTransformations] = useState<TransformationRule[]>([
    {
      id: '1',
      name: 'Format Phone Numbers',
      sourceField: 'phone',
      targetField: 'formatted_phone',
      transformationType: 'format',
      parameters: { pattern: '(###) ###-####' },
      enabled: true
    },
    {
      id: '2',
      name: 'Calculate Age',
      sourceField: 'birthdate',
      targetField: 'age',
      transformationType: 'calculate',
      parameters: { formula: 'YEARS_BETWEEN(NOW, birthdate)' },
      enabled: true
    },
    {
      id: '3',
      name: 'Merge Name Fields',
      sourceField: 'first_name,last_name',
      targetField: 'full_name',
      transformationType: 'concatenate',
      parameters: { separator: ' ' },
      enabled: false
    }
  ])

  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedTransform, setSelectedTransform] = useState<string | null>(null)

  const transformationTypes = [
    { id: 'format', name: t('export.transform.types.format'), icon: Code },
    { id: 'calculate', name: t('export.transform.types.calculate'), icon: Database },
    { id: 'concatenate', name: t('export.transform.types.concatenate'), icon: Database },
    { id: 'split', name: t('export.transform.types.split'), icon: Database },
    { id: 'replace', name: t('export.transform.types.replace'), icon: Code },
    { id: 'lookup', name: t('export.transform.types.lookup'), icon: Database }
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
    return transform ? transform.icon : Code
  }

  return (
    <div className="bg-bg-secondary p-6 rounded-lg border border-border-primary">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Shuffle className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-semibold text-text-primary">
            {t('export.transform.title')}
          </h2>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          {t('export.transform.addTransformation')}
        </button>
      </div>

      <p className="text-text-secondary mb-6">
        {t('export.transform.description')}
      </p>

      {/* Transformation Rules */}
      <div className="space-y-4 mb-8">
        {transformations.map((transform) => {
          const Icon = getTransformIcon(transform.transformationType)
          return (
            <div
              key={transform.id}
              className={`p-4 rounded-lg border transition-all ${
                transform.enabled
                  ? 'border-primary/50 bg-primary/5'
                  : 'border-border-secondary bg-bg-tertiary opacity-60'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5 text-primary" />
                  <div>
                    <h4 className="font-medium text-text-primary">{transform.name}</h4>
                    <div className="flex items-center gap-2 mt-1 text-sm text-text-secondary">
                      <span>{transform.sourceField}</span>
                      <ArrowRight className="w-4 h-4" />
                      <span>{transform.targetField}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedTransform(transform.id)}
                    className="px-3 py-1 text-sm text-primary hover:bg-primary/10 rounded-lg transition-colors"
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
                    <div className="w-11 h-6 bg-bg-tertiary peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                  <button
                    onClick={() => removeTransformation(transform.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {transformations.length === 0 && (
        <div className="text-center py-12 bg-bg-tertiary rounded-lg border border-border-secondary mb-8">
          <Shuffle className="w-12 h-12 text-text-tertiary mx-auto mb-4" />
          <p className="text-text-secondary">
            {t('export.transform.noTransformations')}
          </p>
          <button
            onClick={() => setShowAddModal(true)}
            className="mt-4 text-primary hover:text-primary-dark underline"
          >
            {t('export.transform.addFirstTransformation')}
          </button>
        </div>
      )}

      {/* Common Transformations */}
      <div>
        <h3 className="text-lg font-medium text-text-primary mb-4">
          {t('export.transform.commonTransformations')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-bg-tertiary p-4 rounded-lg border border-border-secondary">
            <h4 className="font-medium text-text-primary mb-2">
              {t('export.transform.dateFormatting')}
            </h4>
            <p className="text-sm text-text-secondary mb-3">
              {t('export.transform.dateFormattingDesc')}
            </p>
            <button className="text-sm text-primary hover:text-primary-dark underline">
              {t('export.transform.addTemplate')}
            </button>
          </div>
          <div className="bg-bg-tertiary p-4 rounded-lg border border-border-secondary">
            <h4 className="font-medium text-text-primary mb-2">
              {t('export.transform.currencyConversion')}
            </h4>
            <p className="text-sm text-text-secondary mb-3">
              {t('export.transform.currencyConversionDesc')}
            </p>
            <button className="text-sm text-primary hover:text-primary-dark underline">
              {t('export.transform.addTemplate')}
            </button>
          </div>
          <div className="bg-bg-tertiary p-4 rounded-lg border border-border-secondary">
            <h4 className="font-medium text-text-primary mb-2">
              {t('export.transform.textCleaning')}
            </h4>
            <p className="text-sm text-text-secondary mb-3">
              {t('export.transform.textCleaningDesc')}
            </p>
            <button className="text-sm text-primary hover:text-primary-dark underline">
              {t('export.transform.addTemplate')}
            </button>
          </div>
          <div className="bg-bg-tertiary p-4 rounded-lg border border-border-secondary">
            <h4 className="font-medium text-text-primary mb-2">
              {t('export.transform.dataAggregation')}
            </h4>
            <p className="text-sm text-text-secondary mb-3">
              {t('export.transform.dataAggregationDesc')}
            </p>
            <button className="text-sm text-primary hover:text-primary-dark underline">
              {t('export.transform.addTemplate')}
            </button>
          </div>
        </div>
      </div>

      {/* Add Transformation Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-bg-primary p-6 rounded-lg max-w-2xl w-full mx-4">
            <h3 className="text-xl font-bold text-text-primary mb-4">
              {t('export.transform.addNewTransformation')}
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  {t('export.transform.transformationType')}
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {transformationTypes.map((type) => {
                    const Icon = type.icon
                    return (
                      <button
                        key={type.id}
                        className="p-3 rounded-lg border border-border-secondary hover:border-primary hover:bg-primary/5 transition-all text-left"
                      >
                        <Icon className="w-5 h-5 text-primary mb-2" />
                        <p className="text-sm font-medium text-text-primary">{type.name}</p>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-4">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 text-text-secondary hover:text-text-primary transition-colors"
              >
                {t('common.cancel')}
              </button>
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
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
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../hooks/useTheme'
import {
  Squares2X2Icon,
  CalculatorIcon,
  CalendarIcon,
  PlusIcon,
  XMarkIcon,
  ArrowsUpDownIcon,
  FunnelIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline'

interface Field {
  id: string
  name: string
  type: 'string' | 'number' | 'date' | 'boolean' | 'calculated'
  category: string
  isSelected: boolean
  formula?: string
  dependencies?: string[]
}

interface FieldCategory {
  id: string
  name: string
  fields: Field[]
  isExpanded: boolean
}

const AdvancedFieldSelection = () => {
  const { t } = useTranslation()
  const { theme } = useTheme()
  const [searchQuery, setSearchQuery] = useState('')
  const [showFormulaBuilder, setShowFormulaBuilder] = useState(false)
  const [selectedFields, setSelectedFields] = useState<string[]>([])
  const [categories, setCategories] = useState<FieldCategory[]>([
    {
      id: 'customer',
      name: t('export.fieldSelection.categories.customer'),
      isExpanded: true,
      fields: [
        { id: 'customer_id', name: t('export.fields.customerId'), type: 'string', category: 'customer', isSelected: false },
        { id: 'customer_name', name: t('export.fields.customerName'), type: 'string', category: 'customer', isSelected: false },
        { id: 'customer_email', name: t('export.fields.customerEmail'), type: 'string', category: 'customer', isSelected: false },
        { id: 'customer_phone', name: t('export.fields.customerPhone'), type: 'string', category: 'customer', isSelected: false },
        { id: 'customer_status', name: t('export.fields.customerStatus'), type: 'string', category: 'customer', isSelected: false },
        { id: 'customer_created', name: t('export.fields.customerCreated'), type: 'date', category: 'customer', isSelected: false }
      ]
    },
    {
      id: 'financial',
      name: t('export.fieldSelection.categories.financial'),
      isExpanded: true,
      fields: [
        { id: 'revenue', name: t('export.fields.revenue'), type: 'number', category: 'financial', isSelected: false },
        { id: 'expenses', name: t('export.fields.expenses'), type: 'number', category: 'financial', isSelected: false },
        { id: 'profit', name: t('export.fields.profit'), type: 'calculated', category: 'financial', isSelected: false, formula: 'revenue - expenses', dependencies: ['revenue', 'expenses'] },
        { id: 'payment_date', name: t('export.fields.paymentDate'), type: 'date', category: 'financial', isSelected: false },
        { id: 'payment_method', name: t('export.fields.paymentMethod'), type: 'string', category: 'financial', isSelected: false }
      ]
    },
    {
      id: 'service',
      name: t('export.fieldSelection.categories.service'),
      isExpanded: false,
      fields: [
        { id: 'service_name', name: t('export.fields.serviceName'), type: 'string', category: 'service', isSelected: false },
        { id: 'service_status', name: t('export.fields.serviceStatus'), type: 'string', category: 'service', isSelected: false },
        { id: 'service_price', name: t('export.fields.servicePrice'), type: 'number', category: 'service', isSelected: false },
        { id: 'service_duration', name: t('export.fields.serviceDuration'), type: 'number', category: 'service', isSelected: false }
      ]
    },
    {
      id: 'calculated',
      name: t('export.fieldSelection.categories.calculated'),
      isExpanded: false,
      fields: [
        { id: 'profit_margin', name: t('export.fields.profitMargin'), type: 'calculated', category: 'calculated', isSelected: false, formula: '(revenue - expenses) / revenue * 100', dependencies: ['revenue', 'expenses'] },
        { id: 'customer_lifetime_value', name: t('export.fields.customerLifetimeValue'), type: 'calculated', category: 'calculated', isSelected: false, formula: 'SUM(revenue) GROUP BY customer_id', dependencies: ['revenue', 'customer_id'] }
      ]
    }
  ])

  const toggleCategory = (categoryId: string) => {
    setCategories(prev => prev.map(cat => 
      cat.id === categoryId ? { ...cat, isExpanded: !cat.isExpanded } : cat
    ))
  }

  const toggleField = (fieldId: string) => {
    setCategories(prev => prev.map(cat => ({
      ...cat,
      fields: cat.fields.map(field => 
        field.id === fieldId ? { ...field, isSelected: !field.isSelected } : field
      )
    })))
    
    setSelectedFields(prev => 
      prev.includes(fieldId) 
        ? prev.filter(id => id !== fieldId)
        : [...prev, fieldId]
    )
  }

  const removeSelectedField = (fieldId: string) => {
    toggleField(fieldId)
  }

  const getFieldTypeIcon = (type: string) => {
    switch (type) {
      case 'string': return DocumentTextIcon
      case 'number': return CalculatorIcon
      case 'date': return CalendarIcon
      case 'calculated': return Squares2X2Icon
      default: return DocumentTextIcon
    }
  }

  const allFields = categories.flatMap(cat => cat.fields)
  const filteredFields = searchQuery
    ? allFields.filter(field => 
        field.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        field.id.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : null

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('export.fieldSelection.title')}
        </h2>
        <button
          onClick={() => setShowFormulaBuilder(true)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
            theme === 'dark'
              ? 'bg-blue-600 hover:bg-blue-700 text-white'
              : 'bg-blue-500 hover:bg-blue-600 text-white'
          }`}
        >
          <CalculatorIcon className="w-5 h-5" />
          {t('export.fieldSelection.createCalculatedField')}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Available Fields */}
        <div className="space-y-4">
          <h3 className={`font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
            {t('export.fieldSelection.availableFields')}
          </h3>
          
          {/* Search */}
          <input
            type="text"
            placeholder={t('export.fieldSelection.searchPlaceholder')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full px-4 py-2 rounded-lg border ${
              theme === 'dark'
                ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
            }`}
          />

          {/* Field Categories */}
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {filteredFields ? (
              // Show filtered results
              <div className="space-y-1">
                {filteredFields.map(field => {
                  const Icon = getFieldTypeIcon(field.type)
                  return (
                    <div
                      key={field.id}
                      onClick={() => toggleField(field.id)}
                      className={`p-3 rounded-lg cursor-pointer flex items-center justify-between transition-colors ${
                        field.isSelected
                          ? theme === 'dark'
                            ? 'bg-blue-900 text-blue-200'
                            : 'bg-blue-50 text-blue-700'
                          : theme === 'dark'
                            ? 'bg-gray-800 hover:bg-gray-700 text-gray-300'
                            : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5" />
                        <span className="font-medium">{field.name}</span>
                        <span className={`text-xs px-2 py-1 rounded ${
                          theme === 'dark' ? 'bg-gray-700 text-gray-400' : 'bg-gray-200 text-gray-600'
                        }`}>
                          {field.type}
                        </span>
                      </div>
                      {field.isSelected && (
                        <PlusIcon className="w-5 h-5 rotate-45" />
                      )}
                    </div>
                  )
                })}
              </div>
            ) : (
              // Show categorized fields
              categories.map(category => (
                <div key={category.id} className={`rounded-lg border ${
                  theme === 'dark' ? 'border-gray-700' : 'border-gray-200'
                }`}>
                  <button
                    onClick={() => toggleCategory(category.id)}
                    className={`w-full px-4 py-3 flex items-center justify-between transition-colors ${
                      theme === 'dark'
                        ? 'hover:bg-gray-800 text-gray-300'
                        : 'hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    <span className="font-medium">{category.name}</span>
                    <ArrowsUpDownIcon className={`w-5 h-5 transition-transform ${
                      category.isExpanded ? 'rotate-180' : ''
                    }`} />
                  </button>
                  {category.isExpanded && (
                    <div className="px-2 pb-2">
                      {category.fields.map(field => {
                        const Icon = getFieldTypeIcon(field.type)
                        return (
                          <div
                            key={field.id}
                            onClick={() => toggleField(field.id)}
                            className={`p-2 rounded cursor-pointer flex items-center justify-between transition-colors ${
                              field.isSelected
                                ? theme === 'dark'
                                  ? 'bg-blue-900 text-blue-200'
                                  : 'bg-blue-50 text-blue-700'
                                : theme === 'dark'
                                  ? 'hover:bg-gray-700 text-gray-400'
                                  : 'hover:bg-gray-100 text-gray-600'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <Icon className="w-4 h-4" />
                              <span className="text-sm">{field.name}</span>
                              {field.formula && (
                                <span className={`text-xs px-2 py-0.5 rounded ${
                                  theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'
                                }`}>
                                  {field.formula}
                                </span>
                              )}
                            </div>
                            {field.isSelected && (
                              <PlusIcon className="w-4 h-4 rotate-45" />
                            )}
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Selected Fields */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className={`font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              {t('export.fieldSelection.selectedFields')} ({selectedFields.length})
            </h3>
            <button className={`text-sm ${
              theme === 'dark' ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
            }`}>
              {t('export.fieldSelection.clearAll')}
            </button>
          </div>

          <div className={`min-h-[24rem] rounded-lg border-2 border-dashed p-4 ${
            theme === 'dark' ? 'border-gray-700 bg-gray-900' : 'border-gray-300 bg-gray-50'
          }`}>
            {selectedFields.length === 0 ? (
              <div className={`h-full flex flex-col items-center justify-center ${
                theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
              }`}>
                <FunnelIcon className="w-12 h-12 mb-3" />
                <p className="text-center">{t('export.fieldSelection.dragFieldsHere')}</p>
              </div>
            ) : (
              <div className="space-y-2">
                {selectedFields.map((fieldId, index) => {
                  const field = allFields.find(f => f.id === fieldId)
                  if (!field) return null
                  const Icon = getFieldTypeIcon(field.type)
                  return (
                    <div
                      key={fieldId}
                      className={`p-3 rounded-lg flex items-center justify-between ${
                        theme === 'dark' ? 'bg-gray-800' : 'bg-white border border-gray-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`text-sm font-medium ${
                          theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                        }`}>
                          {index + 1}
                        </span>
                        <Icon className={`w-5 h-5 ${
                          theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                        }`} />
                        <span className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
                          {field.name}
                        </span>
                      </div>
                      <button
                        onClick={() => removeSelectedField(fieldId)}
                        className={`p-1 rounded hover:bg-opacity-10 ${
                          theme === 'dark'
                            ? 'text-gray-400 hover:text-red-400 hover:bg-red-400'
                            : 'text-gray-500 hover:text-red-500 hover:bg-red-500'
                        }`}
                      >
                        <XMarkIcon className="w-5 h-5" />
                      </button>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* Field Preview */}
          {selectedFields.length > 0 && (
            <div className={`p-4 rounded-lg ${
              theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'
            }`}>
              <h4 className={`text-sm font-medium mb-2 ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}>
                {t('export.fieldSelection.preview')}
              </h4>
              <div className={`text-xs font-mono ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>
                {selectedFields.map(id => allFields.find(f => f.id === id)?.name).join(' | ')}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Formula Builder Modal (placeholder) */}
      {showFormulaBuilder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`p-6 rounded-lg max-w-2xl w-full mx-4 ${
            theme === 'dark' ? 'bg-gray-800' : 'bg-white'
          }`}>
            <h3 className={`text-xl font-bold mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              {t('export.formulaBuilder.title')}
            </h3>
            <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>
              {t('export.formulaBuilder.placeholder')}
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setShowFormulaBuilder(false)}
                className={`px-4 py-2 rounded-lg ${
                  theme === 'dark'
                    ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                }`}
              >
                {t('common.cancel')}
              </button>
              <button
                onClick={() => setShowFormulaBuilder(false)}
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

export default AdvancedFieldSelection
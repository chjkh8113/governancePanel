import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../hooks/useTheme'
import {
  FunnelIcon,
  PlusIcon,
  TrashIcon,
  BookmarkIcon,
  ClockIcon,
  ChevronDownIcon,
  CalendarIcon
} from '@heroicons/react/24/outline'

interface FilterCondition {
  id: string
  field: string
  operator: string
  value: string | number | Date
  logic?: 'AND' | 'OR'
}

interface FilterSet {
  id: string
  name: string
  conditions: FilterCondition[]
  isActive: boolean
  resultCount?: number
}

const DataFilteringConditions = () => {
  const { t } = useTranslation()
  const { theme } = useTheme()
  const [filterSets, setFilterSets] = useState<FilterSet[]>([
    {
      id: '1',
      name: t('export.filters.activeCustomers'),
      isActive: true,
      resultCount: 8543,
      conditions: [
        { id: '1-1', field: 'status', operator: 'equals', value: 'active' },
        { id: '1-2', field: 'last_purchase', operator: 'within', value: '90 days', logic: 'AND' }
      ]
    },
    {
      id: '2',
      name: t('export.filters.highValueTransactions'),
      isActive: false,
      resultCount: 1256,
      conditions: [
        { id: '2-1', field: 'amount', operator: 'greater_than', value: 10000 },
        { id: '2-2', field: 'currency', operator: 'equals', value: 'USD', logic: 'AND' }
      ]
    }
  ])
  const [activeFilter, setActiveFilter] = useState<string>('1')
  const [showFilterBuilder, setShowFilterBuilder] = useState(false)

  const fields = [
    { id: 'status', name: t('export.fields.status'), type: 'string' },
    { id: 'amount', name: t('export.fields.amount'), type: 'number' },
    { id: 'date', name: t('export.fields.date'), type: 'date' },
    { id: 'customer_type', name: t('export.fields.customerType'), type: 'string' },
    { id: 'revenue', name: t('export.fields.revenue'), type: 'number' },
    { id: 'last_purchase', name: t('export.fields.lastPurchase'), type: 'date' }
  ]

  const operators = {
    string: [
      { id: 'equals', name: t('export.operators.equals') },
      { id: 'not_equals', name: t('export.operators.notEquals') },
      { id: 'contains', name: t('export.operators.contains') },
      { id: 'starts_with', name: t('export.operators.startsWith') },
      { id: 'ends_with', name: t('export.operators.endsWith') }
    ],
    number: [
      { id: 'equals', name: t('export.operators.equals') },
      { id: 'not_equals', name: t('export.operators.notEquals') },
      { id: 'greater_than', name: t('export.operators.greaterThan') },
      { id: 'less_than', name: t('export.operators.lessThan') },
      { id: 'between', name: t('export.operators.between') }
    ],
    date: [
      { id: 'equals', name: t('export.operators.equals') },
      { id: 'before', name: t('export.operators.before') },
      { id: 'after', name: t('export.operators.after') },
      { id: 'between', name: t('export.operators.between') },
      { id: 'within', name: t('export.operators.within') }
    ]
  }

  const addCondition = (filterSetId: string) => {
    setFilterSets(prev => prev.map(set => {
      if (set.id === filterSetId) {
        const newCondition: FilterCondition = {
          id: `${set.id}-${Date.now()}`,
          field: 'status',
          operator: 'equals',
          value: '',
          logic: 'AND'
        }
        return {
          ...set,
          conditions: [...set.conditions, newCondition]
        }
      }
      return set
    }))
  }

  const removeCondition = (filterSetId: string, conditionId: string) => {
    setFilterSets(prev => prev.map(set => {
      if (set.id === filterSetId) {
        return {
          ...set,
          conditions: set.conditions.filter(c => c.id !== conditionId)
        }
      }
      return set
    }))
  }

  const toggleFilterSet = (filterSetId: string) => {
    setFilterSets(prev => prev.map(set => ({
      ...set,
      isActive: set.id === filterSetId ? !set.isActive : set.isActive
    })))
  }

  const activeFilterSet = filterSets.find(set => set.id === activeFilter)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('export.filtering.title')}
        </h2>
        <button
          onClick={() => setShowFilterBuilder(true)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
            theme === 'dark'
              ? 'bg-blue-600 hover:bg-blue-700 text-white'
              : 'bg-blue-500 hover:bg-blue-600 text-white'
          }`}
        >
          <PlusIcon className="w-5 h-5" />
          {t('export.filtering.createFilter')}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Saved Filters */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className={`font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
            {t('export.filtering.savedFilters')}
          </h3>
          <div className="space-y-2">
            {filterSets.map(filterSet => (
              <div
                key={filterSet.id}
                onClick={() => setActiveFilter(filterSet.id)}
                className={`p-3 rounded-lg cursor-pointer transition-all ${
                  activeFilter === filterSet.id
                    ? theme === 'dark'
                      ? 'bg-blue-900 border-blue-700'
                      : 'bg-blue-50 border-blue-300'
                    : theme === 'dark'
                      ? 'bg-gray-800 hover:bg-gray-700 border-gray-700'
                      : 'bg-white hover:bg-gray-50 border-gray-200'
                } border`}
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <BookmarkIcon className={`w-4 h-4 ${
                      filterSet.isActive
                        ? theme === 'dark' ? 'text-green-400' : 'text-green-600'
                        : theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                    }`} />
                    <span className={`font-medium ${
                      theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>
                      {filterSet.name}
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={filterSet.isActive}
                    onChange={(e) => {
                      e.stopPropagation()
                      toggleFilterSet(filterSet.id)
                    }}
                    className="rounded"
                  />
                </div>
                <div className={`text-xs ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                }`}>
                  {filterSet.conditions.length} {t('export.filtering.conditions')}
                  {filterSet.resultCount && (
                    <span className="ml-2">• {filterSet.resultCount.toLocaleString()} {t('export.filtering.results')}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Filters */}
          <div className="mt-6">
            <h4 className={`font-medium mb-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              {t('export.filtering.quickFilters')}
            </h4>
            <div className="space-y-2">
              <button className={`w-full text-left px-3 py-2 rounded-lg flex items-center gap-2 ${
                theme === 'dark'
                  ? 'bg-gray-800 hover:bg-gray-700 text-gray-300'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}>
                <CalendarIcon className="w-4 h-4" />
                <span className="text-sm">{t('export.filtering.lastWeek')}</span>
              </button>
              <button className={`w-full text-left px-3 py-2 rounded-lg flex items-center gap-2 ${
                theme === 'dark'
                  ? 'bg-gray-800 hover:bg-gray-700 text-gray-300'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}>
                <CalendarIcon className="w-4 h-4" />
                <span className="text-sm">{t('export.filtering.lastMonth')}</span>
              </button>
              <button className={`w-full text-left px-3 py-2 rounded-lg flex items-center gap-2 ${
                theme === 'dark'
                  ? 'bg-gray-800 hover:bg-gray-700 text-gray-300'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}>
                <ClockIcon className="w-4 h-4" />
                <span className="text-sm">{t('export.filtering.recentlyUpdated')}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Filter Builder */}
        <div className="lg:col-span-2">
          <div className={`p-4 rounded-lg border ${
            theme === 'dark'
              ? 'bg-gray-800 border-gray-700'
              : 'bg-white border-gray-200'
          }`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {activeFilterSet?.name || t('export.filtering.newFilter')}
              </h3>
              <button
                onClick={() => activeFilterSet && addCondition(activeFilterSet.id)}
                className={`flex items-center gap-1 px-3 py-1 rounded-lg text-sm ${
                  theme === 'dark'
                    ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
              >
                <PlusIcon className="w-4 h-4" />
                {t('export.filtering.addCondition')}
              </button>
            </div>

            {/* Conditions */}
            {activeFilterSet && (
              <div className="space-y-3">
                {activeFilterSet.conditions.map((condition, index) => (
                  <div key={condition.id} className="space-y-2">
                    {index > 0 && (
                      <div className="flex items-center gap-2">
                        <div className={`flex-1 h-px ${
                          theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'
                        }`} />
                        <select
                          value={condition.logic}
                          className={`px-3 py-1 rounded text-sm ${
                            theme === 'dark'
                              ? 'bg-gray-700 text-gray-300 border-gray-600'
                              : 'bg-white text-gray-700 border-gray-300'
                          } border`}
                        >
                          <option value="AND">{t('export.filtering.and')}</option>
                          <option value="OR">{t('export.filtering.or')}</option>
                        </select>
                        <div className={`flex-1 h-px ${
                          theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'
                        }`} />
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <select
                        value={condition.field}
                        className={`flex-1 px-3 py-2 rounded-lg ${
                          theme === 'dark'
                            ? 'bg-gray-700 text-white border-gray-600'
                            : 'bg-gray-50 text-gray-900 border-gray-300'
                        } border`}
                      >
                        {fields.map(field => (
                          <option key={field.id} value={field.id}>{field.name}</option>
                        ))}
                      </select>
                      <select
                        value={condition.operator}
                        className={`flex-1 px-3 py-2 rounded-lg ${
                          theme === 'dark'
                            ? 'bg-gray-700 text-white border-gray-600'
                            : 'bg-gray-50 text-gray-900 border-gray-300'
                        } border`}
                      >
                        {operators.string.map(op => (
                          <option key={op.id} value={op.id}>{op.name}</option>
                        ))}
                      </select>
                      <input
                        type="text"
                        value={condition.value as string}
                        placeholder={t('export.filtering.value')}
                        className={`flex-1 px-3 py-2 rounded-lg ${
                          theme === 'dark'
                            ? 'bg-gray-700 text-white border-gray-600'
                            : 'bg-gray-50 text-gray-900 border-gray-300'
                        } border`}
                      />
                      <button
                        onClick={() => removeCondition(activeFilterSet.id, condition.id)}
                        className={`p-2 rounded-lg transition-colors ${
                          theme === 'dark'
                            ? 'text-red-400 hover:bg-gray-700'
                            : 'text-red-600 hover:bg-gray-100'
                        }`}
                      >
                        <TrashIcon className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Preview Results */}
            {activeFilterSet && activeFilterSet.resultCount && (
              <div className={`mt-6 p-4 rounded-lg ${
                theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'
              }`}>
                <div className="flex items-center justify-between">
                  <span className={`text-sm font-medium ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {t('export.filtering.preview')}
                  </span>
                  <span className={`text-2xl font-bold ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    {activeFilterSet.resultCount.toLocaleString()}
                  </span>
                </div>
                <p className={`text-xs mt-1 ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                }`}>
                  {t('export.filtering.recordsMatch')}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Filter Builder Modal (placeholder) */}
      {showFilterBuilder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`p-6 rounded-lg max-w-2xl w-full mx-4 ${
            theme === 'dark' ? 'bg-gray-800' : 'bg-white'
          }`}>
            <h3 className={`text-xl font-bold mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              {t('export.filtering.createFilterTitle')}
            </h3>
            <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>
              {t('export.filtering.createFilterPlaceholder')}
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setShowFilterBuilder(false)}
                className={`px-4 py-2 rounded-lg ${
                  theme === 'dark'
                    ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                }`}
              >
                {t('common.cancel')}
              </button>
              <button
                onClick={() => setShowFilterBuilder(false)}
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

export default DataFilteringConditions
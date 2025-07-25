import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../hooks/useTheme'
import {
  DocumentArrowDownIcon,
  SwatchIcon,
  PhotoIcon,
  TableCellsIcon,
  ChartBarIcon,
  DocumentTextIcon,
  EyeIcon
} from '@heroicons/react/24/outline'

interface FormatOption {
  id: string
  name: string
  value: string | boolean | number
  type: 'color' | 'boolean' | 'select' | 'number'
  options?: Array<{ id: string; name: string }>
}

interface FormatCategory {
  id: string
  name: string
  icon: React.ElementType
  options: FormatOption[]
}

const FormatCustomization = () => {
  const { t } = useTranslation()
  const { theme } = useTheme()
  const [activeCategory, setActiveCategory] = useState('excel')
  const [showPreview, setShowPreview] = useState(false)

  const formatCategories: FormatCategory[] = [
    {
      id: 'excel',
      name: t('export.format.categories.excel'),
      icon: TableCellsIcon,
      options: [
        { id: 'includeHeaders', name: t('export.format.includeHeaders'), value: true, type: 'boolean' },
        { id: 'freezeHeaders', name: t('export.format.freezeHeaders'), value: true, type: 'boolean' },
        { id: 'autoFilter', name: t('export.format.autoFilter'), value: true, type: 'boolean' },
        { id: 'cellBorders', name: t('export.format.cellBorders'), value: false, type: 'boolean' },
        { id: 'alternateRows', name: t('export.format.alternateRows'), value: true, type: 'boolean' },
        { id: 'headerColor', name: t('export.format.headerColor'), value: '#1E40AF', type: 'color' },
        { id: 'fontSize', name: t('export.format.fontSize'), value: 11, type: 'number' }
      ]
    },
    {
      id: 'branding',
      name: t('export.format.categories.branding'),
      icon: PhotoIcon,
      options: [
        { id: 'includeLogo', name: t('export.format.includeLogo'), value: true, type: 'boolean' },
        { id: 'logoPosition', name: t('export.format.logoPosition'), value: 'top-left', type: 'select', 
          options: [
            { id: 'top-left', name: t('export.format.positions.topLeft') },
            { id: 'top-right', name: t('export.format.positions.topRight') },
            { id: 'bottom-left', name: t('export.format.positions.bottomLeft') },
            { id: 'bottom-right', name: t('export.format.positions.bottomRight') }
          ]
        },
        { id: 'companyName', name: t('export.format.companyName'), value: true, type: 'boolean' },
        { id: 'primaryColor', name: t('export.format.primaryColor'), value: '#2563EB', type: 'color' },
        { id: 'secondaryColor', name: t('export.format.secondaryColor'), value: '#6B7280', type: 'color' }
      ]
    },
    {
      id: 'sheets',
      name: t('export.format.categories.sheets'),
      icon: DocumentTextIcon,
      options: [
        { id: 'multipleSheets', name: t('export.format.multipleSheets'), value: true, type: 'boolean' },
        { id: 'sheetNaming', name: t('export.format.sheetNaming'), value: 'category', type: 'select',
          options: [
            { id: 'category', name: t('export.format.naming.byCategory') },
            { id: 'date', name: t('export.format.naming.byDate') },
            { id: 'custom', name: t('export.format.naming.custom') }
          ]
        },
        { id: 'summarySheet', name: t('export.format.summarySheet'), value: true, type: 'boolean' },
        { id: 'indexSheet', name: t('export.format.indexSheet'), value: false, type: 'boolean' }
      ]
    },
    {
      id: 'charts',
      name: t('export.format.categories.charts'),
      icon: ChartBarIcon,
      options: [
        { id: 'includeCharts', name: t('export.format.includeCharts'), value: true, type: 'boolean' },
        { id: 'chartType', name: t('export.format.chartType'), value: 'column', type: 'select',
          options: [
            { id: 'column', name: t('export.format.charts.column') },
            { id: 'line', name: t('export.format.charts.line') },
            { id: 'pie', name: t('export.format.charts.pie') },
            { id: 'area', name: t('export.format.charts.area') }
          ]
        },
        { id: 'chartPosition', name: t('export.format.chartPosition'), value: 'right', type: 'select',
          options: [
            { id: 'right', name: t('export.format.positions.right') },
            { id: 'bottom', name: t('export.format.positions.bottom') },
            { id: 'separate', name: t('export.format.positions.separateSheet') }
          ]
        }
      ]
    },
    {
      id: 'conditional',
      name: t('export.format.categories.conditional'),
      icon: SwatchIcon,
      options: [
        { id: 'highlightNegative', name: t('export.format.highlightNegative'), value: true, type: 'boolean' },
        { id: 'negativeColor', name: t('export.format.negativeColor'), value: '#DC2626', type: 'color' },
        { id: 'highlightThresholds', name: t('export.format.highlightThresholds'), value: true, type: 'boolean' },
        { id: 'dataBarEnabled', name: t('export.format.dataBarEnabled'), value: false, type: 'boolean' },
        { id: 'iconSetsEnabled', name: t('export.format.iconSetsEnabled'), value: false, type: 'boolean' }
      ]
    }
  ]

  const activeFormatCategory = formatCategories.find(cat => cat.id === activeCategory)

  const handleOptionChange = (optionId: string, value: string | boolean | number) => {
    // Handle option change logic here
    console.log('Option changed:', optionId, value)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('export.format.title')}
        </h2>
        <button
          onClick={() => setShowPreview(true)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
            theme === 'dark'
              ? 'bg-blue-600 hover:bg-blue-700 text-white'
              : 'bg-blue-500 hover:bg-blue-600 text-white'
          }`}
        >
          <EyeIcon className="w-5 h-5" />
          {t('export.format.preview')}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Categories */}
        <div className="lg:col-span-1">
          <h3 className={`font-semibold mb-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
            {t('export.format.categories.title')}
          </h3>
          <div className="space-y-2">
            {formatCategories.map(category => {
              const Icon = category.icon
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-colors ${
                    activeCategory === category.id
                      ? theme === 'dark'
                        ? 'bg-blue-900 text-blue-200 border-blue-700'
                        : 'bg-blue-50 text-blue-700 border-blue-300'
                      : theme === 'dark'
                        ? 'bg-gray-800 hover:bg-gray-700 text-gray-300 border-gray-700'
                        : 'bg-white hover:bg-gray-50 text-gray-700 border-gray-200'
                  } border`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{category.name}</span>
                </button>
              )
            })}
          </div>

          {/* Format Templates */}
          <div className="mt-6">
            <h4 className={`font-medium mb-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              {t('export.format.templates')}
            </h4>
            <div className="space-y-2">
              <button className={`w-full text-left px-3 py-2 rounded-lg text-sm ${
                theme === 'dark'
                  ? 'bg-gray-800 hover:bg-gray-700 text-gray-300'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}>
                {t('export.format.templates.professional')}
              </button>
              <button className={`w-full text-left px-3 py-2 rounded-lg text-sm ${
                theme === 'dark'
                  ? 'bg-gray-800 hover:bg-gray-700 text-gray-300'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}>
                {t('export.format.templates.minimal')}
              </button>
              <button className={`w-full text-left px-3 py-2 rounded-lg text-sm ${
                theme === 'dark'
                  ? 'bg-gray-800 hover:bg-gray-700 text-gray-300'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}>
                {t('export.format.templates.detailed')}
              </button>
            </div>
          </div>
        </div>

        {/* Options */}
        <div className="lg:col-span-3">
          <div className={`p-6 rounded-lg border ${
            theme === 'dark'
              ? 'bg-gray-800 border-gray-700'
              : 'bg-white border-gray-200'
          }`}>
            <div className="flex items-center gap-3 mb-6">
              {activeFormatCategory && <activeFormatCategory.icon className={`w-6 h-6 ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
              }`} />}
              <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {activeFormatCategory?.name}
              </h3>
            </div>

            <div className="space-y-4">
              {activeFormatCategory?.options.map(option => (
                <div key={option.id} className="flex items-center justify-between py-3">
                  <label className={`font-medium ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {option.name}
                  </label>
                  <div className="flex items-center gap-2">
                    {option.type === 'boolean' && (
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={option.value as boolean}
                          onChange={(e) => handleOptionChange(option.id, e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className={`w-11 h-6 rounded-full peer transition-colors ${
                          theme === 'dark'
                            ? 'bg-gray-700 peer-checked:bg-blue-600'
                            : 'bg-gray-200 peer-checked:bg-blue-500'
                        }`}>
                          <div className={`absolute top-[2px] left-[2px] bg-white rounded-full h-5 w-5 transition-transform ${
                            option.value ? 'translate-x-5' : ''
                          }`}></div>
                        </div>
                      </label>
                    )}
                    {option.type === 'color' && (
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={option.value as string}
                          onChange={(e) => handleOptionChange(option.id, e.target.value)}
                          className="w-10 h-10 rounded cursor-pointer"
                        />
                        <span className={`text-sm font-mono ${
                          theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                        }`}>
                          {option.value as string}
                        </span>
                      </div>
                    )}
                    {option.type === 'select' && (
                      <select
                        value={option.value as string}
                        onChange={(e) => handleOptionChange(option.id, e.target.value)}
                        className={`px-3 py-1.5 rounded-lg ${
                          theme === 'dark'
                            ? 'bg-gray-700 text-white border-gray-600'
                            : 'bg-gray-50 text-gray-900 border-gray-300'
                        } border`}
                      >
                        {option.options?.map(opt => (
                          <option key={opt.id} value={opt.id}>{opt.name}</option>
                        ))}
                      </select>
                    )}
                    {option.type === 'number' && (
                      <input
                        type="number"
                        value={option.value as number}
                        onChange={(e) => handleOptionChange(option.id, parseInt(e.target.value))}
                        className={`w-20 px-3 py-1.5 rounded-lg ${
                          theme === 'dark'
                            ? 'bg-gray-700 text-white border-gray-600'
                            : 'bg-gray-50 text-gray-900 border-gray-300'
                        } border`}
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className={`mt-6 pt-6 border-t ${
              theme === 'dark' ? 'border-gray-700' : 'border-gray-200'
            }`}>
              <div className="flex gap-2">
                <button className={`px-4 py-2 rounded-lg text-sm ${
                  theme === 'dark'
                    ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}>
                  {t('export.format.resetDefaults')}
                </button>
                <button className={`px-4 py-2 rounded-lg text-sm ${
                  theme === 'dark'
                    ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}>
                  {t('export.format.saveAsTemplate')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Modal (placeholder) */}
      {showPreview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`p-6 rounded-lg max-w-4xl w-full mx-4 ${
            theme === 'dark' ? 'bg-gray-800' : 'bg-white'
          }`}>
            <h3 className={`text-xl font-bold mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              {t('export.format.previewTitle')}
            </h3>
            <div className={`h-96 rounded-lg flex items-center justify-center ${
              theme === 'dark' ? 'bg-gray-900' : 'bg-gray-100'
            }`}>
              <DocumentArrowDownIcon className={`w-16 h-16 ${
                theme === 'dark' ? 'text-gray-600' : 'text-gray-400'
              }`} />
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setShowPreview(false)}
                className={`px-4 py-2 rounded-lg ${
                  theme === 'dark'
                    ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                }`}
              >
                {t('common.close')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default FormatCustomization
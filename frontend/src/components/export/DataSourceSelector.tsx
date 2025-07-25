import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../hooks/useTheme'
import {
  UserGroupIcon,
  CurrencyDollarIcon,
  ServerIcon,
  TicketIcon,
  ChartBarIcon,
  MagnifyingGlassIcon,
  ClockIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline'

interface DataSource {
  id: string
  name: string
  category: string
  description: string
  recordCount: number
  lastUpdated: string
  isSelected: boolean
  icon: React.ElementType
}

const DataSourceSelector = () => {
  const { t } = useTranslation()
  const { theme } = useTheme()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [dataSources, setDataSources] = useState<DataSource[]>([
    {
      id: 'customers',
      name: t('export.dataSources.customers'),
      category: 'customer',
      description: t('export.dataSources.customersDesc'),
      recordCount: 15420,
      lastUpdated: '2024-01-20',
      isSelected: false,
      icon: UserGroupIcon
    },
    {
      id: 'transactions',
      name: t('export.dataSources.transactions'),
      category: 'financial',
      description: t('export.dataSources.transactionsDesc'),
      recordCount: 48750,
      lastUpdated: '2024-01-20',
      isSelected: false,
      icon: CurrencyDollarIcon
    },
    {
      id: 'services',
      name: t('export.dataSources.services'),
      category: 'service',
      description: t('export.dataSources.servicesDesc'),
      recordCount: 245,
      lastUpdated: '2024-01-19',
      isSelected: false,
      icon: ServerIcon
    },
    {
      id: 'tickets',
      name: t('export.dataSources.tickets'),
      category: 'support',
      description: t('export.dataSources.ticketsDesc'),
      recordCount: 3250,
      lastUpdated: '2024-01-20',
      isSelected: false,
      icon: TicketIcon
    },
    {
      id: 'analytics',
      name: t('export.dataSources.analytics'),
      category: 'analytics',
      description: t('export.dataSources.analyticsDesc'),
      recordCount: 125000,
      lastUpdated: '2024-01-20',
      isSelected: false,
      icon: ChartBarIcon
    }
  ])

  const categories = [
    { id: 'all', name: t('export.categories.all'), icon: null },
    { id: 'customer', name: t('export.categories.customerManagement'), icon: UserGroupIcon },
    { id: 'financial', name: t('export.categories.financialData'), icon: CurrencyDollarIcon },
    { id: 'service', name: t('export.categories.serviceInfrastructure'), icon: ServerIcon },
    { id: 'support', name: t('export.categories.supportTickets'), icon: TicketIcon },
    { id: 'analytics', name: t('export.categories.analyticsReports'), icon: ChartBarIcon }
  ]

  const recentlyUsed = ['customers', 'transactions', 'analytics']

  const filteredDataSources = dataSources.filter(source => {
    const matchesSearch = source.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         source.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || source.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const toggleSelection = (id: string) => {
    setDataSources(prev => prev.map(source => 
      source.id === id ? { ...source, isSelected: !source.isSelected } : source
    ))
  }

  const toggleAll = () => {
    const allSelected = filteredDataSources.every(source => source.isSelected)
    setDataSources(prev => prev.map(source => {
      if (filteredDataSources.find(f => f.id === source.id)) {
        return { ...source, isSelected: !allSelected }
      }
      return source
    }))
  }

  const selectedCount = dataSources.filter(source => source.isSelected).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('export.dataSourceSelector.title')}
        </h2>
        {selectedCount > 0 && (
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            theme === 'dark'
              ? 'bg-blue-900 text-blue-200'
              : 'bg-blue-100 text-blue-700'
          }`}>
            {selectedCount} {t('export.dataSourceSelector.selected')}
          </span>
        )}
      </div>

      {/* Search */}
      <div className="relative">
        <MagnifyingGlassIcon className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${
          theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
        }`} />
        <input
          type="text"
          placeholder={t('export.dataSourceSelector.searchPlaceholder')}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={`w-full pl-10 pr-4 py-2 rounded-lg border ${
            theme === 'dark'
              ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
              : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
          }`}
        />
      </div>

      {/* Categories */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
        {categories.map(category => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`p-3 rounded-lg flex flex-col items-center gap-2 transition-colors ${
              selectedCategory === category.id
                ? theme === 'dark'
                  ? 'bg-blue-900 text-blue-200 border-blue-700'
                  : 'bg-blue-50 text-blue-700 border-blue-300'
                : theme === 'dark'
                  ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 border-gray-700'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border-gray-200'
            } border`}
          >
            {category.icon && <category.icon className="w-5 h-5" />}
            <span className="text-xs font-medium text-center">{category.name}</span>
          </button>
        ))}
      </div>

      {/* Recently Used */}
      {recentlyUsed.length > 0 && (
        <div>
          <h3 className={`text-sm font-medium mb-2 flex items-center gap-2 ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            <ClockIcon className="w-4 h-4" />
            {t('export.dataSourceSelector.recentlyUsed')}
          </h3>
          <div className="flex flex-wrap gap-2">
            {recentlyUsed.map(id => {
              const source = dataSources.find(s => s.id === id)
              if (!source) return null
              return (
                <button
                  key={id}
                  onClick={() => toggleSelection(id)}
                  className={`px-3 py-1 rounded-full text-sm flex items-center gap-2 ${
                    source.isSelected
                      ? theme === 'dark'
                        ? 'bg-blue-900 text-blue-200'
                        : 'bg-blue-100 text-blue-700'
                      : theme === 'dark'
                        ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  <source.icon className="w-4 h-4" />
                  {source.name}
                  {source.isSelected && <CheckCircleIcon className="w-4 h-4" />}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Data Sources List */}
      <div className="space-y-2">
        <div className="flex justify-between items-center mb-2">
          <h3 className={`font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
            {t('export.dataSourceSelector.availableSources')}
          </h3>
          <button
            onClick={toggleAll}
            className={`text-sm ${
              theme === 'dark'
                ? 'text-blue-400 hover:text-blue-300'
                : 'text-blue-600 hover:text-blue-700'
            }`}
          >
            {filteredDataSources.every(source => source.isSelected)
              ? t('export.dataSourceSelector.deselectAll')
              : t('export.dataSourceSelector.selectAll')}
          </button>
        </div>
        
        {filteredDataSources.map(source => (
          <div
            key={source.id}
            className={`p-4 rounded-lg border cursor-pointer transition-all ${
              source.isSelected
                ? theme === 'dark'
                  ? 'border-blue-500 bg-blue-900/20'
                  : 'border-blue-500 bg-blue-50'
                : theme === 'dark'
                  ? 'border-gray-700 bg-gray-800 hover:border-gray-600'
                  : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
            onClick={() => toggleSelection(source.id)}
          >
            <div className="flex items-start gap-4">
              <div className={`p-2 rounded-lg ${
                source.isSelected
                  ? theme === 'dark'
                    ? 'bg-blue-800'
                    : 'bg-blue-100'
                  : theme === 'dark'
                    ? 'bg-gray-700'
                    : 'bg-gray-100'
              }`}>
                <source.icon className={`w-6 h-6 ${
                  source.isSelected
                    ? theme === 'dark' ? 'text-blue-300' : 'text-blue-600'
                    : theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className={`font-semibold ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    {source.name}
                  </h4>
                  {source.isSelected && (
                    <CheckCircleIcon className={`w-5 h-5 ${
                      theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
                    }`} />
                  )}
                </div>
                <p className={`text-sm mt-1 ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {source.description}
                </p>
                <div className={`flex items-center gap-4 mt-2 text-xs ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                }`}>
                  <span>{source.recordCount.toLocaleString()} {t('export.dataSourceSelector.records')}</span>
                  <span>{t('export.dataSourceSelector.lastUpdated')}: {source.lastUpdated}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default DataSourceSelector
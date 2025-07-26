import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { 
  ChevronDown, 
  ChevronUp, 
  ArrowUp, 
  ArrowDown, 
  Minus,
  Search,
  Download,
  ChevronRight
} from 'lucide-react'
import { ServiceRevenue } from '../../services/mockSalesData'

interface ServiceRevenueGridProps {
  data: ServiceRevenue[]
  isLoading: boolean
}

type SortKey = 'name' | 'currentMonth' | 'previousMonth' | 'changeAmount' | 'changePercentage'
type SortOrder = 'asc' | 'desc'

const ServiceRevenueGrid = ({ data, isLoading }: ServiceRevenueGridProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'
  const [sortKey, setSortKey] = useState<SortKey>('currentMonth')
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc')
  const [searchTerm, setSearchTerm] = useState('')
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set())
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatPercentage = (percentage: number) => {
    const formatted = new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }).format(Math.abs(percentage))
    
    return `${percentage >= 0 ? '+' : '-'}${formatted}%`
  }

  const getTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up':
        return <ArrowUp className="text-status-success" size={16} />
      case 'down':
        return <ArrowDown className="text-status-error" size={16} />
      default:
        return <Minus className="text-text-tertiary" size={16} />
    }
  }

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(key)
      setSortOrder('desc')
    }
  }

  const toggleRowExpansion = (id: string) => {
    const newExpanded = new Set(expandedRows)
    if (newExpanded.has(id)) {
      newExpanded.delete(id)
    } else {
      newExpanded.add(id)
    }
    setExpandedRows(newExpanded)
  }

  // Filter data based on search term
  const filteredData = data.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.type.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Sort data
  const sortedData = [...filteredData].sort((a, b) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let aValue: any = a[sortKey]
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let bValue: any = b[sortKey]
    
    if (sortKey === 'name') {
      aValue = aValue.toLowerCase()
      bValue = bValue.toLowerCase()
    }
    
    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1
    }
    return aValue < bValue ? 1 : -1
  })

  // Paginate data
  const totalPages = Math.ceil(sortedData.length / itemsPerPage)
  const paginatedData = sortedData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const exportToExcel = () => {
    // In a real implementation, this would export to Excel
    console.log('Exporting to Excel...', sortedData)
  }

  if (isLoading) {
    return (
      <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
        <div className="animate-pulse">
          <div className="h-8 bg-bg-tertiary rounded w-1/3 mb-6"></div>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="h-16 bg-bg-tertiary rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary">
      <div className="p-4 sm:p-6 border-b border-border-primary">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <h2 className="text-lg font-semibold text-text-primary">
            {t('sales.grid.title')}
          </h2>
          <button
            onClick={exportToExcel}
            className="flex items-center justify-center gap-2 px-4 py-2 text-sm text-text-secondary bg-bg-tertiary rounded-lg hover:bg-bg-tertiary min-h-[44px] transition-colors"
          >
            <Download size={16} />
            <span className="hidden sm:inline">{t('sales.grid.export')}</span>
          </button>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-tertiary" size={20} />
          <input
            type="text"
            placeholder={t('sales.grid.search')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-interactive-focus bg-bg-primary text-text-primary text-base"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px]">
          <thead>
            <tr className="bg-bg-secondary border-b border-border-primary">
              <th className="px-3 sm:px-6 py-3 text-left min-w-[200px]">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center gap-1 text-xs font-medium text-text-secondary uppercase tracking-wider hover:text-text-primary min-h-[44px] py-2"
                >
                  {t('sales.grid.serviceName')}
                  {sortKey === 'name' && (
                    sortOrder === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />
                  )}
                </button>
              </th>
              <th className="px-3 sm:px-6 py-3 text-right min-w-[120px]">
                <button
                  onClick={() => handleSort('currentMonth')}
                  className="flex items-center gap-1 text-xs font-medium text-text-secondary uppercase tracking-wider hover:text-text-primary ml-auto min-h-[44px] py-2"
                >
                  <span className="hidden sm:inline">{t('sales.grid.currentMonth')}</span>
                  <span className="sm:hidden">Current</span>
                  {sortKey === 'currentMonth' && (
                    sortOrder === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />
                  )}
                </button>
              </th>
              <th className="px-3 sm:px-6 py-3 text-right min-w-[120px]">
                <button
                  onClick={() => handleSort('previousMonth')}
                  className="flex items-center gap-1 text-xs font-medium text-text-secondary uppercase tracking-wider hover:text-text-primary ml-auto min-h-[44px] py-2"
                >
                  <span className="hidden sm:inline">{t('sales.grid.previousMonth')}</span>
                  <span className="sm:hidden">Previous</span>
                  {sortKey === 'previousMonth' && (
                    sortOrder === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />
                  )}
                </button>
              </th>
              <th className="px-3 sm:px-6 py-3 text-right min-w-[100px]">
                <button
                  onClick={() => handleSort('changeAmount')}
                  className="flex items-center gap-1 text-xs font-medium text-text-secondary uppercase tracking-wider hover:text-text-primary ml-auto min-h-[44px] py-2"
                >
                  {t('sales.grid.change')}
                  {sortKey === 'changeAmount' && (
                    sortOrder === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />
                  )}
                </button>
              </th>
              <th className="px-3 sm:px-6 py-3 text-right min-w-[100px]">
                <button
                  onClick={() => handleSort('changePercentage')}
                  className="flex items-center gap-1 text-xs font-medium text-text-secondary uppercase tracking-wider hover:text-text-primary ml-auto min-h-[44px] py-2"
                >
                  <span className="hidden sm:inline">{t('sales.grid.changePercent')}</span>
                  <span className="sm:hidden">%</span>
                  {sortKey === 'changePercentage' && (
                    sortOrder === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />
                  )}
                </button>
              </th>
              <th className="px-3 sm:px-6 py-3 text-center min-w-[80px]">
                <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">
                  {t('sales.grid.trend')}
                </span>
              </th>
            </tr>
          </thead>
          <tbody className="bg-bg-primary divide-y divide-border-primary">
            {paginatedData.map((service) => (
              <>
                <tr 
                  key={service.id}
                  className="hover:bg-bg-secondary cursor-pointer"
                  onClick={() => service.subcategories && toggleRowExpansion(service.id)}
                >
                  <td className="px-3 sm:px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      {service.subcategories && (
                        <ChevronRight 
                          className={`text-text-tertiary transition-transform flex-shrink-0 ${
                            expandedRows.has(service.id) ? 'transform rotate-90' : ''
                          }`} 
                          size={16} 
                        />
                      )}
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-text-primary truncate">{service.name}</div>
                        <div className="text-xs text-text-tertiary">{service.customerCount} {t('sales.grid.customers')}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 sm:px-6 py-4 whitespace-nowrap text-right">
                    <span className="text-sm font-semibold text-text-primary">
                      {formatCurrency(service.currentMonth)}
                    </span>
                  </td>
                  <td className="px-3 sm:px-6 py-4 whitespace-nowrap text-right">
                    <span className="text-sm text-text-secondary">
                      {formatCurrency(service.previousMonth)}
                    </span>
                  </td>
                  <td className="px-3 sm:px-6 py-4 whitespace-nowrap text-right">
                    <span className={`text-sm font-medium ${
                      service.changeAmount >= 0 ? 'text-status-success' : 'text-status-error'
                    }`}>
                      {formatCurrency(service.changeAmount)}
                    </span>
                  </td>
                  <td className="px-3 sm:px-6 py-4 whitespace-nowrap text-right">
                    <span className={`inline-flex items-center px-2 sm:px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      service.changePercentage >= 0 
                        ? 'bg-status-success/10 text-status-success' 
                        : 'bg-status-error/10 text-status-error'
                    }`}>
                      {formatPercentage(service.changePercentage)}
                    </span>
                  </td>
                  <td className="px-3 sm:px-6 py-4 whitespace-nowrap text-center">
                    {getTrendIcon(service.trend)}
                  </td>
                </tr>
                
                {/* Subcategories */}
                {service.subcategories && expandedRows.has(service.id) && 
                  service.subcategories.map(sub => (
                    <tr key={sub.id} className="bg-bg-secondary">
                      <td className="px-3 sm:px-6 py-3 whitespace-nowrap pl-8 sm:pl-12">
                        <div className="min-w-0">
                          <div className="text-sm text-text-secondary truncate">{sub.name}</div>
                          <div className="text-xs text-text-tertiary">{sub.customerCount} {t('sales.grid.customers')}</div>
                        </div>
                      </td>
                      <td className="px-3 sm:px-6 py-3 whitespace-nowrap text-right">
                        <span className="text-sm text-text-secondary">
                          {formatCurrency(sub.currentMonth)}
                        </span>
                      </td>
                      <td className="px-3 sm:px-6 py-3 whitespace-nowrap text-right">
                        <span className="text-sm text-text-secondary">
                          {formatCurrency(sub.previousMonth)}
                        </span>
                      </td>
                      <td className="px-3 sm:px-6 py-3 whitespace-nowrap text-right">
                        <span className={`text-sm ${
                          sub.changeAmount >= 0 ? 'text-status-success' : 'text-status-error'
                        }`}>
                          {formatCurrency(sub.changeAmount)}
                        </span>
                      </td>
                      <td className="px-3 sm:px-6 py-3 whitespace-nowrap text-right">
                        <span className={`inline-flex items-center px-1.5 sm:px-2 py-0.5 rounded-full text-xs ${
                          sub.changePercentage >= 0 
                            ? 'bg-status-success/5 text-status-success' 
                            : 'bg-status-error/5 text-status-error'
                        }`}>
                          {formatPercentage(sub.changePercentage)}
                        </span>
                      </td>
                      <td className="px-3 sm:px-6 py-3 whitespace-nowrap text-center">
                        {getTrendIcon(sub.trend)}
                      </td>
                    </tr>
                  ))
                }
              </>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="px-4 sm:px-6 py-4 border-t border-border-primary flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-text-secondary text-center sm:text-left">
            {t('sales.grid.showing')} {((currentPage - 1) * itemsPerPage) + 1} - {Math.min(currentPage * itemsPerPage, sortedData.length)} {t('sales.grid.of')} {sortedData.length}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 text-sm border border-border-secondary rounded-lg hover:bg-bg-secondary disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px] flex items-center justify-center transition-colors"
            >
              {t('sales.grid.previous')}
            </button>
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="px-4 py-2 text-sm border border-border-secondary rounded-lg hover:bg-bg-secondary disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px] flex items-center justify-center transition-colors"
            >
              {t('sales.grid.next')}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default ServiceRevenueGrid
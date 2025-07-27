import React from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { StorageFinancialData } from '../../../services/storageService'
import { Pie } from 'react-chartjs-2'

interface Props {
  data: StorageFinancialData
  selectedTier: string
}

const StorageCostRevenue: React.FC<Props> = ({ data, selectedTier }) => {
  const { t } = useTranslation()
  const { theme } = useTheme()

  // Guard clause for undefined data
  if (!data) {
    return (
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <p className={`text-center ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
          Loading financial data...
        </p>
      </div>
    )
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value)
  }

  const formatPercentage = (value: number) => {
    return `${value.toFixed(1)}%`
  }

  const costBreakdownData = {
    labels: Object.keys(data.costBreakdown || {}),
    datasets: [{
      data: Object.values(data.costBreakdown || {}),
      backgroundColor: [
        '#3B82F6',
        '#10B981',
        '#F59E0B',
        '#EF4444',
        '#8B5CF6'
      ]
    }]
  }

  return (
    <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
      <h3 className="text-lg font-semibold mb-4">Storage Cost & Revenue Analysis</h3>
      <p className="text-gray-600 dark:text-gray-400">
        Financial analysis for {selectedTier === 'all' ? 'all tiers' : selectedTier} tier
      </p>
      
      {/* Financial Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400">{t('infrastructure.storage.costRevenue.totalRevenue')}</p>
          <p className="text-lg font-semibold">{formatCurrency(data.totalRevenue)}</p>
        </div>
        <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400">{t('infrastructure.storage.costRevenue.totalCost')}</p>
          <p className="text-lg font-semibold">{formatCurrency(data.totalCost)}</p>
        </div>
        <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400">{t('infrastructure.storage.costRevenue.profit')}</p>
          <p className="text-lg font-semibold">{formatCurrency(data.totalRevenue - data.totalCost)}</p>
        </div>
        <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400">{t('infrastructure.storage.costRevenue.profitMargin')}</p>
          <p className="text-lg font-semibold">{formatPercentage(data.profitMargin)}</p>
        </div>
      </div>

      {/* Revenue per TB */}
      <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
        <p className="text-sm text-gray-600 dark:text-gray-400">{t('infrastructure.storage.costRevenue.revenuePerTB')}</p>
        <p className="text-lg font-semibold">${data.revenuePerTB}/TB</p>
      </div>

      {/* Cost Breakdown Chart */}
      <div className="mt-6">
        <h4 className="text-md font-semibold mb-4">{t('infrastructure.storage.costRevenue.costBreakdown')}</h4>
        <div className="h-64">
          <Pie data={costBreakdownData} options={{ maintainAspectRatio: false }} />
        </div>
      </div>
    </div>
  )
}

export default StorageCostRevenue

import { TrendingUp, Users, UserPlus, UserMinus } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface EmployeeEntryChartProps {
  className?: string
}

const EmployeeEntryChart = ({ className = "" }: EmployeeEntryChartProps) => {
  const { t } = useTranslation()
  // Mock data for employee entries/exits
  const monthlyData = [
    { month: t('common.employeeEntryChart.months.jan'), monthKey: 'jan', entries: 12, exits: 3, net: 9 },
    { month: t('common.employeeEntryChart.months.feb'), monthKey: 'feb', entries: 8, exits: 5, net: 3 },
    { month: t('common.employeeEntryChart.months.mar'), monthKey: 'mar', entries: 15, exits: 2, net: 13 },
    { month: t('common.employeeEntryChart.months.apr'), monthKey: 'apr', entries: 10, exits: 7, net: 3 },
    { month: t('common.employeeEntryChart.months.may'), monthKey: 'may', entries: 18, exits: 4, net: 14 },
    { month: t('common.employeeEntryChart.months.jun'), monthKey: 'jun', entries: 14, exits: 6, net: 8 }
  ]

  const totalEmployees = 847
  const monthlyGrowth = monthlyData[monthlyData.length - 1].net
  const averageEntries = Math.round(monthlyData.reduce((sum, month) => sum + month.entries, 0) / monthlyData.length)

  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-200 p-4 ${className}`}>
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <Users size={20} className="text-blue-600" />
        {t('common.employeeEntryChart.title')}
      </h3>
      
      {/* Key Metrics */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Users size={16} className="text-blue-600" />
            <span className="text-xs font-medium text-blue-800">{t('common.employeeEntryChart.totalStaff')}</span>
          </div>
          <p className="text-xl font-bold text-blue-900">{totalEmployees}</p>
          <p className="text-xs text-blue-600">{t('common.employeeEntryChart.totalStaffDescription')}</p>
        </div>
        
        <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <UserPlus size={16} className="text-green-600" />
            <span className="text-xs font-medium text-green-800">{t('common.employeeEntryChart.monthlyGrowth')}</span>
          </div>
          <p className="text-xl font-bold text-green-900">+{monthlyGrowth}</p>
          <p className="text-xs text-green-600">{t('common.employeeEntryChart.monthlyGrowthDescription')}</p>
        </div>
        
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <TrendingUp size={16} className="text-purple-600" />
            <span className="text-xs font-medium text-purple-800">{t('common.employeeEntryChart.avgEntry')}</span>
          </div>
          <p className="text-xl font-bold text-purple-900">{averageEntries}</p>
          <p className="text-xs text-purple-600">{t('common.employeeEntryChart.avgEntryDescription')}</p>
        </div>
      </div>

      {/* Simulated Chart Area */}
      <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-4 mb-4 min-h-[200px] flex items-center justify-center">
        <div className="text-center text-gray-500">
          <TrendingUp size={48} className="mx-auto mb-2" />
          <p className="text-sm">{t('common.employeeEntryChart.entryExitChartTitle')}</p>
          <p className="text-xs">{t('common.employeeEntryChart.entryExitChartSubtitle')}</p>
        </div>
      </div>

      {/* Monthly Data Summary */}
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-gray-700 mb-2">{t('common.employeeEntryChart.recentActivity')}</h4>
        {monthlyData.slice(-3).reverse().map((month) => (
          <div key={month.month} className="flex items-center justify-between text-sm border-b border-gray-100 pb-2">
            <span className="text-gray-600">{month.month}</span>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <UserPlus size={12} className="text-green-600" />
                <span className="text-green-600">+{month.entries}</span>
              </div>
              <div className="flex items-center gap-1">
                <UserMinus size={12} className="text-red-600" />
                <span className="text-red-600">-{month.exits}</span>
              </div>
              <span className={`font-medium ${month.net >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {t('common.employeeEntryChart.net', { value: (month.net >= 0 ? '+' : '') + month.net })}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default EmployeeEntryChart
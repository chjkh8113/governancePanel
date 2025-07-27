import { TrendingUp, Users, UserPlus, UserMinus } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import LocalizedNumber from './LocalizedNumber'
import { getLocalizedMonthName } from '../utils/dateLocalization'

interface EmployeeEntryChartProps {
  className?: string
}

const EmployeeEntryChart = ({ className = "" }: EmployeeEntryChartProps) => {
  const { t, i18n } = useTranslation()
  
  // Mock data for employee entries/exits - using month indices
  const monthlyData = [
    { monthIndex: 0, entries: 12, exits: 3, net: 9 },  // Farvardin/Jan
    { monthIndex: 1, entries: 8, exits: 5, net: 3 },   // Ordibehesht/Feb
    { monthIndex: 2, entries: 15, exits: 2, net: 13 },  // Khordad/Mar
    { monthIndex: 3, entries: 10, exits: 7, net: 3 },   // Tir/Apr
    { monthIndex: 4, entries: 18, exits: 4, net: 14 },  // Mordad/May
    { monthIndex: 5, entries: 14, exits: 6, net: 8 }    // Shahrivar/Jun
  ]

  const totalEmployees = 847
  const monthlyGrowth = monthlyData[monthlyData.length - 1].net
  const averageEntries = Math.round(monthlyData.reduce((sum, month) => sum + month.entries, 0) / monthlyData.length)

  return (
    <div className={`bg-bg-primary rounded-lg shadow-sm border border-border-primary p-4 ${className}`}>
      <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
        <Users size={20} className="text-interactive-primary" />
        {t('common.employeeEntryChart.title')}
      </h3>
      
      {/* Key Metrics */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Users size={16} className="text-blue-600 dark:text-blue-400" />
            <span className="text-xs font-medium text-blue-800 dark:text-blue-200">{t('common.employeeEntryChart.statistics.totalTickets')}</span>
          </div>
          <p className="text-xl font-bold text-blue-900 dark:text-blue-100"><LocalizedNumber value={totalEmployees} /></p>
          <p className="text-xs text-blue-600 dark:text-blue-400">{t('common.employeeEntryChart.ticketsResolved')}</p>
        </div>
        
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <UserPlus size={16} className="text-green-600 dark:text-green-400" />
            <span className="text-xs font-medium text-green-800 dark:text-green-200">{t('common.employeeEntryChart.statistics.totalTasks')}</span>
          </div>
          <p className="text-xl font-bold text-green-900 dark:text-green-100">+<LocalizedNumber value={monthlyGrowth} /></p>
          <p className="text-xs text-green-600 dark:text-green-400">{t('common.employeeEntryChart.tasksCompleted')}</p>
        </div>
        
        <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <TrendingUp size={16} className="text-purple-600 dark:text-purple-400" />
            <span className="text-xs font-medium text-purple-800 dark:text-purple-200">{t('common.employeeEntryChart.statistics.avgResolutionTime')}</span>
          </div>
          <p className="text-xl font-bold text-purple-900 dark:text-purple-100"><LocalizedNumber value={averageEntries} /></p>
          <p className="text-xs text-purple-600 dark:text-purple-400">{t('common.employeeEntryChart.statistics.hours')}</p>
        </div>
      </div>

      {/* Chart Area */}
      <div className="bg-bg-secondary border border-border-secondary rounded-lg p-4 mb-4 min-h-[200px]">
        <div className="h-48 relative">
          <svg viewBox="0 0 400 150" className="w-full h-full">
            {/* Chart Background */}
            <defs>
              <linearGradient id="entriesGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.8"/>
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.3"/>
              </linearGradient>
              <linearGradient id="exitsGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8"/>
                <stop offset="100%" stopColor="#ef4444" stopOpacity="0.3"/>
              </linearGradient>
            </defs>
            
            {/* Grid lines */}
            {[0, 1, 2, 3, 4].map(i => (
              <line
                key={`grid-${i}`}
                x1="50"
                y1={20 + i * 25}
                x2="380"
                y2={20 + i * 25}
                stroke="currentColor"
                strokeOpacity="0.1"
                strokeWidth="1"
              />
            ))}
            
            {/* Y-axis labels */}
            {[20, 15, 10, 5, 0].map((value, i) => (
              <text
                key={`y-label-${i}`}
                x="45"
                y={25 + i * 25}
                textAnchor="end"
                fontSize="10"
                fill="currentColor"
                opacity="0.6"
              >
                {value}
              </text>
            ))}
            
            {/* Chart bars */}
            {monthlyData.map((month, index) => {
              const barWidth = 35
              const spacing = 55
              const xPos = 60 + index * spacing
              const maxValue = 20
              
              const entriesHeight = (month.entries / maxValue) * 100
              const exitsHeight = (month.exits / maxValue) * 100
              
              return (
                <g key={`bars-${index}`}>
                  {/* Entries bar */}
                  <rect
                    x={xPos}
                    y={120 - entriesHeight}
                    width={barWidth / 2 - 2}
                    height={entriesHeight}
                    fill="url(#entriesGradient)"
                    rx="2"
                  />
                  
                  {/* Exits bar */}
                  <rect
                    x={xPos + barWidth / 2}
                    y={120 - exitsHeight}
                    width={barWidth / 2 - 2}
                    height={exitsHeight}
                    fill="url(#exitsGradient)"
                    rx="2"
                  />
                  
                  {/* Month label */}
                  <text
                    x={xPos + barWidth / 2}
                    y={140}
                    textAnchor="middle"
                    fontSize="8"
                    fill="currentColor"
                    opacity="0.7"
                  >
                    {getLocalizedMonthName(month.monthIndex, i18n.language, 'short')}
                  </text>
                </g>
              )
            })}
            
            {/* Legend */}
            <g transform="translate(60, 10)">
              <rect x="0" y="0" width="8" height="8" fill="#10b981" rx="2" />
              <text x="12" y="7" fontSize="8" fill="currentColor" opacity="0.8">
                {t('common.employeeEntryChart.legend.entries')}
              </text>
              
              <rect x="80" y="0" width="8" height="8" fill="#ef4444" rx="2" />
              <text x="92" y="7" fontSize="8" fill="currentColor" opacity="0.8">
                {t('common.employeeEntryChart.legend.exits')}
              </text>
            </g>
          </svg>
        </div>
      </div>

      {/* Monthly Data Summary */}
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-text-secondary mb-2">{t('common.employeeEntryChart.subtitle')}</h4>
        {monthlyData.slice(-3).reverse().map((month, index) => (
          <div key={`month-${index}`} className="flex items-center justify-between text-sm border-b border-border-primary pb-2">
            <span className="text-text-secondary">{getLocalizedMonthName(month.monthIndex, i18n.language, 'short')}</span>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <UserPlus size={12} className="text-green-600 dark:text-green-400" />
                <span className="text-green-600 dark:text-green-400">+<LocalizedNumber value={month.entries} /></span>
              </div>
              <div className="flex items-center gap-1">
                <UserMinus size={12} className="text-red-600 dark:text-red-400" />
                <span className="text-red-600 dark:text-red-400">-<LocalizedNumber value={month.exits} /></span>
              </div>
              <span className={`font-medium ${month.net >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                Net: {month.net >= 0 ? '+' : ''}<LocalizedNumber value={Math.abs(month.net)} />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default EmployeeEntryChart
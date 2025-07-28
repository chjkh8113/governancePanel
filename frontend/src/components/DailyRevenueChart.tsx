import { useTranslation } from 'react-i18next'
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ReferenceLine,
  ReferenceArea
} from 'recharts'
import { DailyRevenue } from '../services/mockRevenueData'
import { Calendar, TrendingUp } from 'lucide-react'
import { toPersianNumbers, formatCompactNumber, formatLocalizedCurrency } from '../utils/numberLocalization'
import { formatLocalizedDate } from '../utils/dateLocalization'
import { useLanguage } from '../hooks/useLanguage'

interface DailyRevenueChartProps {
  dailyData: DailyRevenue[]
  previousMonthData?: DailyRevenue[]
  monthlyTarget: number
  isLoading: boolean
}

const DailyRevenueChart = ({ 
  dailyData, 
  previousMonthData = [], 
  monthlyTarget, 
  isLoading 
}: DailyRevenueChartProps) => {
  const { t } = useTranslation()
  const { isRTL } = useLanguage()
  
  // Prepare cumulative data
  const chartData = dailyData.map((day, index) => {
    const cumulativeRevenue = dailyData
      .slice(0, index + 1)
      .reduce((sum, d) => sum + d.revenue, 0)
    
    const dayOfMonth = new Date(day.date).getDate()
    const previousDay = previousMonthData.find(d => 
      new Date(d.date).getDate() === dayOfMonth
    )
    
    const previousCumulative = previousMonthData
      .slice(0, dayOfMonth)
      .reduce((sum, d) => sum + d.revenue, 0)
    
    return {
      date: day.date,
      day: isRTL ? toPersianNumbers(dayOfMonth.toString()) : dayOfMonth,
      revenue: day.revenue,
      cumulativeRevenue,
      previousCumulative: previousDay ? previousCumulative : null,
      targetLine: (monthlyTarget / 30) * dayOfMonth,
      isWeekend: new Date(day.date).getDay() === 0 || new Date(day.date).getDay() === 6
    }
  })
  
  const formatCurrency = (value: number) => {
    const formatted = formatCompactNumber(value, isRTL ? 'fa' : 'en', 1)
    // Add space after number for better readability
    if (isRTL && formatted.includes('میلیون') || formatted.includes('میلیارد') || formatted.includes('هزار')) {
      return `${formatted} ریال`
    }
    return isRTL ? `${formatted} ریال` : formatted
  }
  
  const formatDate = (date: string) => {
    return formatLocalizedDate(date, isRTL ? 'fa' : 'en', 'short')
  }
  
  const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ payload: { date: string; revenue: number; cumulativeRevenue: number; previousCumulative: number | null; targetLine: number } }> }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-bg-primary p-4 rounded-lg shadow-lg border border-border-primary">
          <p className="text-sm font-semibold text-text-primary">
            {formatDate(data.date)}
          </p>
          <div className="space-y-1 mt-2">
            <p className="text-sm text-text-secondary">
              {t('revenue.dailyChart.dailyRevenue')}: {formatCurrency(data.revenue)}
            </p>
            <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
              {t('revenue.dailyChart.cumulative')}: {formatCurrency(data.cumulativeRevenue)}
            </p>
            {data.previousCumulative && (
              <p className="text-sm text-text-tertiary">
                {t('revenue.dailyChart.previousMonth')}: {formatCurrency(data.previousCumulative)}
              </p>
            )}
            <p className="text-sm text-purple-600 dark:text-purple-400">
              {t('revenue.dailyChart.target')}: {formatCurrency(data.targetLine)}
              </p>
          </div>
        </div>
      )
    }
    return null
  }
  
  if (isLoading) {
    return (
      <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-bg-secondary rounded w-1/3 mb-4"></div>
          <div className="h-80 bg-bg-secondary rounded"></div>
        </div>
      </div>
    )
  }
  
  // Calculate if ahead or behind schedule
  const latestData = chartData[chartData.length - 1]
  const isAheadOfTarget = latestData?.cumulativeRevenue > latestData?.targetLine
  
  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold flex items-center gap-2 text-text-primary">
          <TrendingUp className="text-blue-600 dark:text-blue-400" size={20} />
          {t('revenue.dailyChart.title')}
        </h2>
        
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-600 dark:bg-blue-400 rounded-full"></div>
            <span className="text-text-secondary">{t('revenue.dailyChart.currentMonth')}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 border-2 border-gray-400 dark:border-gray-600 rounded-full"></div>
            <span className="text-text-secondary">{t('revenue.dailyChart.previousMonth')}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-purple-600 dark:bg-purple-400"></div>
            <span className="text-text-secondary">{t('revenue.dailyChart.targetLine')}</span>
          </div>
        </div>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart 
            data={chartData} 
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:opacity-20" />
            
            <XAxis 
              dataKey="day" 
              stroke="#6b7280"
              className="dark:stroke-gray-500"
              style={{ fontSize: '12px' }}
              reversed={isRTL}
              tick={{ textAnchor: isRTL ? 'start' : 'end' }}
            />
            
            <YAxis 
              stroke="#6b7280"
              className="dark:stroke-gray-500"
              style={{ fontSize: '12px' }}
              tickFormatter={(value) => formatCurrency(value)}
              orientation={isRTL ? 'right' : 'left'}
            />
            
            <Tooltip content={<CustomTooltip />} />
            
            {/* Weekend highlighting */}
            {chartData.map((entry, index) => {
              if (entry.isWeekend) {
                return (
                  <ReferenceArea
                    key={index}
                    x1={entry.day - 0.5}
                    x2={entry.day + 0.5}
                    fill="#f3f4f6"
                    className="dark:fill-gray-800"
                    fillOpacity={0.5}
                  />
                )
              }
              return null
            })}
            
            {/* Target line */}
            <Line
              type="monotone"
              dataKey="targetLine"
              stroke="#9333ea"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
              name={t('revenue.dailyChart.targetLine')}
            />
            
            {/* Previous month line */}
            <Line
              type="monotone"
              dataKey="previousCumulative"
              stroke="#9ca3af"
              strokeWidth={2}
              strokeDasharray="3 3"
              dot={false}
              name={t('revenue.dailyChart.previousMonth')}
            />
            
            {/* Current month line */}
            <Line
              type="monotone"
              dataKey="cumulativeRevenue"
              stroke="#2563eb"
              strokeWidth={3}
              dot={{ fill: '#2563eb', r: 4 }}
              activeDot={{ r: 6 }}
              name={t('revenue.dailyChart.currentMonth')}
            />
            
            {/* Today marker */}
            <ReferenceLine
              x={chartData[chartData.length - 1]?.day}
              stroke="#ef4444"
              strokeWidth={2}
              label={{
                value: t('revenue.dailyChart.today'),
                position: 'top',
                fill: '#ef4444',
                fontSize: 12
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      
      {/* Status indicator */}
      <div className={`mt-4 p-3 rounded-lg flex items-center gap-2 ${
        isAheadOfTarget ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400' : 'bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400'
      }`}>
        <Calendar size={16} />
        <span className="text-sm font-medium">
          {isAheadOfTarget 
            ? t('revenue.dailyChart.aheadOfSchedule', { 
                amount: formatCurrency(latestData.cumulativeRevenue - latestData.targetLine)
              })
            : t('revenue.dailyChart.behindSchedule', {
                amount: formatCurrency(latestData.targetLine - latestData.cumulativeRevenue)
              })
          }
        </span>
      </div>
    </div>
  )
}

export default DailyRevenueChart
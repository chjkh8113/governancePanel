import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '../../hooks/useLanguage'
import { toPersianNumbers, formatLocalizedNumber, formatCompactNumber } from '../../utils/numberLocalization'
import { formatLocalizedDate } from '../../utils/dateLocalization'

interface Metric {
  key: string
  name: { en: string; fa: string }
  color: string
  unit: string
  enabled: boolean
}

interface TimeSeriesChartProps {
  data: Record<string, Array<{ timestamp: string; value: number }>>
  metrics: Metric[]
  selectedMetrics: string[]
  onMetricToggle: (metric: string) => void
}

const TimeSeriesChart: React.FC<TimeSeriesChartProps> = ({ data, metrics, selectedMetrics, onMetricToggle }) => {
  const { i18n, t } = useTranslation()
  const { isRTL } = useLanguage()
  
  // Transform data for Recharts
  const chartData = data.revenue?.map((item, index) => {
    const result: Record<string, string | number> = { timestamp: item.timestamp, date: formatLocalizedDate(item.timestamp, i18n.language, 'short') }
    
    selectedMetrics.forEach(metric => {
      if (data[metric] && data[metric][index]) {
        result[metric] = data[metric][index].value
      }
    })
    
    return result
  }) || []

  const formatValue = (value: number, unit: string) => {
    switch (unit) {
      case 'currency':
        return formatLocalizedNumber(value, i18n.language, { style: 'currency', currency: 'IRR' })
      case 'percentage': {
        const percentValue = value.toFixed(1)
        return i18n.language === 'fa' ? `٪${toPersianNumbers(percentValue)}` : `${percentValue}%`
      }
      default:
        return formatLocalizedNumber(value, i18n.language)
    }
  }

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary compact-card">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-text-primary">
          {t('common.dashboard-page.components.performance-trends')}
        </h3>
        
        <div className={`flex flex-wrap gap-2 mt-2 sm:mt-0 ${isRTL ? 'flex-row-reverse' : ''}`}>
          {metrics.map((metric) => (
            <button
              key={metric.key}
              onClick={() => onMetricToggle(metric.key)}
              className={`compact-btn-sm rounded-md border transition-colors flex items-center gap-2 ${
                selectedMetrics.includes(metric.key)
                  ? 'border-border-accent text-text-accent bg-bg-accent'
                  : 'border-border-secondary text-text-secondary hover:bg-bg-secondary'
              }`}
            >
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: selectedMetrics.includes(metric.key) ? metric.color : '#d1d5db' }}
              />
              {metric.name[i18n.language as 'en' | 'fa']}
            </button>
          ))}
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ 
            top: 5, 
            right: isRTL ? 60 : 30, 
            left: isRTL ? 30 : 60, 
            bottom: 5 
          }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="date" 
              tick={(props) => {
                const { x, y, payload } = props
                return (
                  <g transform={`translate(${x},${y})`}>
                    <text
                      x={0}
                      y={0}
                      fill="#9ca3af"
                      fontSize={12}
                      textAnchor="middle"
                      dominantBaseline="hanging"
                      transform="translate(0, 10)"
                    >
                      {payload.value}
                    </text>
                  </g>
                )
              }}
              stroke="#9ca3af"
            />
            <YAxis 
              tick={(props) => {
                const { x, y, payload } = props
                const formattedValue = formatCompactNumber(payload.value, i18n.language, 1)
                
                return (
                  <g transform={`translate(${x},${y})`}>
                    <text
                      x={0}
                      y={0}
                      fill="#9ca3af"
                      fontSize={12}
                      textAnchor={isRTL ? "start" : "end"}
                      dominantBaseline="middle"
                      transform={isRTL ? "translate(-10, 0)" : "translate(-8, 0)"}
                    >
                      {formattedValue}
                    </text>
                  </g>
                )
              }}
              stroke="#9ca3af"
              width={60}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'var(--bg-primary)',
                border: '1px solid var(--border-primary)',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
              formatter={(value: number, name: string) => {
                const metric = metrics.find(m => m.key === name)
                return [formatValue(value, metric?.unit || 'number'), metric?.name[i18n.language as 'en' | 'fa'] || name]
              }}
            />
            <Legend />
            {selectedMetrics.map((metricKey) => {
              const metric = metrics.find(m => m.key === metricKey)
              if (!metric) return null
              
              return (
                <Line
                  key={metricKey}
                  type="monotone"
                  dataKey={metricKey}
                  stroke={metric.color}
                  strokeWidth={2}
                  dot={{ fill: metric.color, r: 4 }}
                  activeDot={{ r: 6, fill: metric.color }}
                  name={metric.name[i18n.language as 'en' | 'fa']}
                />
              )
            })}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default TimeSeriesChart
import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useTranslation } from 'react-i18next'
import { formatIranianRial } from '../../utils/currencyFormatter'
import { useLanguage } from '../../hooks/useLanguage'
import { formatCompactNumber } from '../../utils/numberLocalization'

interface GrowthComponent {
  name: { en: string; fa: string }
  value: number
  type: 'addition' | 'reduction'
  color: string
}

interface GrowthAnalysisChartProps {
  data: {
    startingValue: number
    endingValue: number
    components: GrowthComponent[]
  }
}

const GrowthAnalysisChart: React.FC<GrowthAnalysisChartProps> = ({ data }) => {
  const { i18n, t } = useTranslation()
  const { isRTL } = useLanguage()
  
  // Create waterfall data
  const chartData = [
    { name: t('common.dashboard-page.components.starting'), value: data.startingValue, type: 'base', color: '#6b7280' },
    ...data.components.map(component => ({
      name: component.name[i18n.language as 'en' | 'fa'],
      value: Math.abs(component.value),
      type: component.type,
      color: component.color,
      originalValue: component.value
    })),
    { name: t('common.dashboard-page.components.ending'), value: data.endingValue, type: 'base', color: '#059669' }
  ]

  const formatCurrency = (value: number) => {
    return formatIranianRial(Math.abs(value), 'compact', isRTL ? 'fa-IR' : 'en-US')
  }

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary compact-card">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-text-primary">
          {t('common.dashboard-page.components.growth-analysis')}
        </h3>
        <p className="text-sm text-text-tertiary">
          {t('common.dashboard-page.components.revenue-progression')}
        </p>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ 
            top: 20, 
            right: isRTL ? 60 : 30, 
            left: isRTL ? 30 : 60, 
            bottom: 5 
          }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="name" 
              tick={(props) => {
                const { x, y, payload } = props
                return (
                  <g transform={`translate(${x},${y})`}>
                    <text
                      x={0}
                      y={0}
                      fill="#9ca3af"
                      fontSize={11}
                      textAnchor={isRTL ? "start" : "end"}
                      transform={`rotate(${isRTL ? 45 : -45}) translate(${isRTL ? 10 : -10}, 10)`}
                    >
                      {payload.value}
                    </text>
                  </g>
                )
              }}
              stroke="#9ca3af"
              interval={0}
              height={80}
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
              formatter={(value: number, _name: string, props: { payload?: { originalValue?: number; type: string } }) => {
                const originalValue = props.payload?.originalValue
                return [
                  formatCurrency(originalValue || value), 
                  props.payload?.type === 'addition' ? t('common.dashboard-page.components.addition') : 
                  props.payload?.type === 'reduction' ? t('common.dashboard-page.components.reduction') : t('common.dashboard-page.components.value')
                ]
              }}
            />
            <Bar 
              dataKey="value" 
              fill="#3b82f6"
              radius={[2, 2, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
        <div className="text-center">
          <div className="text-text-tertiary">{t('common.dashboard-page.components.starting-value')}</div>
          <div className="font-semibold text-text-primary">{formatCurrency(data.startingValue)}</div>
        </div>
        <div className="text-center">
          <div className="text-text-tertiary">{t('common.dashboard-page.components.net-change')}</div>
          <div className={`font-semibold ${data.endingValue > data.startingValue ? 'text-green-600' : 'text-red-600'}`}>
            {formatCurrency(data.endingValue - data.startingValue)}
          </div>
        </div>
        <div className="text-center">
          <div className="text-text-tertiary">{t('common.dashboard-page.components.ending-value')}</div>
          <div className="font-semibold text-green-600">{formatCurrency(data.endingValue)}</div>
        </div>
      </div>
    </div>
  )
}

export default GrowthAnalysisChart
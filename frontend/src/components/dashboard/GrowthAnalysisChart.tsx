import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useTranslation } from 'react-i18next'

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
    return new Intl.NumberFormat('en-US', { 
      style: 'currency', 
      currency: 'USD', 
      notation: 'compact' 
    }).format(Math.abs(value))
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 compact-card">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          {t('common.dashboard-page.components.growth-analysis')}
        </h3>
        <p className="text-sm text-gray-500">
          {t('common.dashboard-page.components.revenue-progression')}
        </p>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="name" 
              tick={{ fontSize: 11 }}
              stroke="#9ca3af"
              interval={0}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis 
              tick={{ fontSize: 12 }}
              stroke="#9ca3af"
              tickFormatter={(value) => formatCurrency(value)}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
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
          <div className="text-gray-500">{t('common.dashboard-page.components.starting-value')}</div>
          <div className="font-semibold text-gray-900">{formatCurrency(data.startingValue)}</div>
        </div>
        <div className="text-center">
          <div className="text-gray-500">{t('common.dashboard-page.components.net-change')}</div>
          <div className={`font-semibold ${data.endingValue > data.startingValue ? 'text-green-600' : 'text-red-600'}`}>
            {formatCurrency(data.endingValue - data.startingValue)}
          </div>
        </div>
        <div className="text-center">
          <div className="text-gray-500">{t('common.dashboard-page.components.ending-value')}</div>
          <div className="font-semibold text-green-600">{formatCurrency(data.endingValue)}</div>
        </div>
      </div>
    </div>
  )
}

export default GrowthAnalysisChart
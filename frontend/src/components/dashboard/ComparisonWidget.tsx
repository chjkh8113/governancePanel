import React from 'react'
import { useTranslation } from 'react-i18next'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { formatIranianRial } from '../../utils/currencyFormatter'
import { useLanguage } from '../../hooks/useLanguage'

interface ComparisonData {
  period: {
    current: { en: string; fa: string }
    previous: { en: string; fa: string }
  }
  metrics: Array<{
    name: { en: string; fa: string }
    current: number
    previous: number
    change: number
    trend: 'up' | 'down' | 'stable'
    unit: string
  }>
}

interface ComparisonWidgetProps {
  data: ComparisonData
  onComparisonChange: (comparison: string) => void
}

const ComparisonWidget: React.FC<ComparisonWidgetProps> = ({ data }) => {
  const { i18n, t } = useTranslation()
  const { isRTL } = useLanguage()

  const formatValue = (value: number, unit: string): string => {
    switch (unit) {
      case 'currency':
        return formatIranianRial(value, 'compact', isRTL ? 'fa-IR' : 'en-US')
      case 'percentage':
        return `${value.toFixed(1)}%`
      case 'milliseconds':
        return `${value}ms`
      default:
        return value.toLocaleString()
    }
  }

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary compact-card">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-text-primary">
          {t('common.dashboard-page.components.period-comparison')}
        </h3>
        <p className="text-sm text-text-tertiary">
          {data.period.current[i18n.language as 'en' | 'fa']} vs {data.period.previous[i18n.language as 'en' | 'fa']}
        </p>
      </div>

      <div className="space-y-3">
        {data.metrics.map((metric, index) => (
          <div key={index} className="flex items-center justify-between p-3 bg-bg-secondary rounded-lg">
            <div className="flex-1">
              <div className="text-sm font-medium text-text-primary">
                {metric.name[i18n.language as 'en' | 'fa']}
              </div>
              <div className="text-xs text-text-tertiary mt-1">
                {formatValue(metric.previous, metric.unit)} → {formatValue(metric.current, metric.unit)}
              </div>
            </div>
            <div className={`flex items-center gap-1 text-sm font-medium ${
              metric.change > 0 ? 'text-green-600' : metric.change < 0 ? 'text-red-600' : 'text-text-tertiary'
            }`}>
              {metric.trend === 'up' && <TrendingUp className="icon-xs" />}
              {metric.trend === 'down' && <TrendingDown className="icon-xs" />}
              {Math.abs(metric.change)}%
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ComparisonWidget
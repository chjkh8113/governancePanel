import React from 'react'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '../../hooks/useLanguage'
import { 
  CheckCircle, 
  Clock, 
  Pause, 
  AlertTriangle, 
  XCircle,
  TrendingUp,
  TrendingDown,
  Minus
} from 'lucide-react'
import { toPersianNumbers } from '../../utils/numberLocalization'
// import LocalizedNumber from '../LocalizedNumber'

interface StatusData {
  count: number
  percentage: number
  change: number
  changePercent: number
  color: string
  icon: string
  description: { en: string; fa: string }
}

interface StatusBreakdown {
  active: StatusData
  trial: StatusData
  suspended: StatusData
  atRisk: StatusData
  churned: StatusData
}

interface CustomerStatusCardsProps {
  data: {
    statusBreakdown: StatusBreakdown
    totalCustomers: number
    lastUpdated: string
  }
  onSegmentClick: (segment: string | null) => void
  selectedSegment: string | null
}

const CustomerStatusCards: React.FC<CustomerStatusCardsProps> = ({ 
  data, 
  onSegmentClick, 
  selectedSegment 
}) => {
  const { t, i18n } = useTranslation()
  const { isRTL } = useLanguage()

  const getIcon = (iconName: string) => {
    const iconMap = {
      CheckCircle,
      Clock,
      Pause,
      AlertTriangle,
      XCircle
    }
    const IconComponent = iconMap[iconName as keyof typeof iconMap] || CheckCircle
    return <IconComponent className="icon-lg" />
  }

  const getTrendIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="icon-xs" />
    if (change < 0) return <TrendingDown className="icon-xs" />
    return <Minus className="icon-xs" />
  }

  const getTrendColor = (change: number, isGoodWhenUp = true) => {
    if (change === 0) return 'text-text-tertiary'
    const isPositive = change > 0
    const isGood = isGoodWhenUp ? isPositive : !isPositive
    return isGood ? 'text-green-600' : 'text-red-600'
  }

  const formatNumber = (num: number): string => {
    return isRTL 
      ? toPersianNumbers(num.toLocaleString('fa-IR'))
      : num.toLocaleString('en-US')
  }

  const statusEntries = Object.entries(data.statusBreakdown)

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary compact-card">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">
            {t('common.customers.status-breakdown')}
          </h3>
          <p className="text-sm text-text-tertiary">
            {t('common.customers.customer-segments')}
          </p>
        </div>
        
        <div className="text-right">
          <div className="text-2xl font-bold text-text-primary">
            {formatNumber(data.totalCustomers)}
          </div>
          <div className="text-xs text-text-tertiary">
            {t('common.customers.total-customers')}
          </div>
        </div>
      </div>

      {/* Status Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {statusEntries.map(([statusKey, statusData]) => {
          const isSelected = selectedSegment === statusKey
          const isChurned = statusKey === 'churned'
          
          return (
            <div
              key={statusKey}
              onClick={() => onSegmentClick(isSelected ? null : statusKey)}
              className={`
                relative p-4 rounded-lg border-2 cursor-pointer transition-all duration-200
                hover:shadow-md hover:scale-105
                ${isSelected 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-border-primary hover:border-border-secondary'
                }
              `}
              style={{
                borderTopColor: isSelected ? statusData.color : undefined,
                borderTopWidth: isSelected ? '4px' : undefined
              }}
            >
              {/* Icon and Status */}
              <div className="flex items-center gap-3 mb-3">
                <div 
                  className="p-2 rounded-lg"
                  style={{ 
                    backgroundColor: `${statusData.color}20`,
                    color: statusData.color
                  }}
                >
                  {getIcon(statusData.icon)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-text-primary truncate">
                    {t(`common.customers.status.${statusKey}`)}
                  </h4>
                  <p className="text-xs text-text-tertiary truncate">
                    {statusData.description[i18n.language as 'en' | 'fa']}
                  </p>
                </div>
              </div>

              {/* Count and Percentage */}
              <div className="mb-3">
                <div className="text-2xl font-bold text-text-primary">
                  {formatNumber(statusData.count)}
                </div>
                <div className="text-sm text-text-secondary">
                  {isRTL ? toPersianNumbers(statusData.percentage.toFixed(1)) : statusData.percentage.toFixed(1)}% {t('common.customers.of-total')}
                </div>
              </div>

              {/* Change from last period */}
              <div className="flex items-center justify-between">
                <div className={`
                  flex items-center gap-1 text-sm font-medium
                  ${getTrendColor(statusData.change, !isChurned)}
                `}>
                  {getTrendIcon(statusData.change)}
                  <span>
                    {statusData.change > 0 ? '+' : ''}{formatNumber(statusData.change)}
                  </span>
                </div>
                
                <div className={`
                  text-xs font-medium
                  ${getTrendColor(statusData.changePercent, !isChurned)}
                `}>
                  {statusData.changePercent > 0 ? '+' : ''}{isRTL ? toPersianNumbers(statusData.changePercent.toFixed(1)) : statusData.changePercent.toFixed(1)}%
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-3">
                <div className="bg-bg-tertiary rounded-full h-1">
                  <div
                    className="h-1 rounded-full transition-all duration-500"
                    style={{
                      width: `${statusData.percentage}%`,
                      backgroundColor: statusData.color
                    }}
                  />
                </div>
              </div>

              {/* Selection indicator */}
              {isSelected && (
                <div className="absolute top-2 right-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full border-2 border-white shadow-sm" />
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Summary Footer */}
      <div className="mt-6 pt-4 border-t border-border-primary">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-semibold text-green-600">
              {formatNumber(data.statusBreakdown.active.count + data.statusBreakdown.trial.count)}
            </div>
            <div className="text-xs text-text-tertiary">
              {t('common.customers.healthy-customers')}
            </div>
          </div>
          
          <div>
            <div className="text-lg font-semibold text-yellow-600">
              {formatNumber(data.statusBreakdown.suspended.count + data.statusBreakdown.atRisk.count)}
            </div>
            <div className="text-xs text-text-tertiary">
              {t('common.customers.at-risk-customers')}
            </div>
          </div>
          
          <div>
            <div className="text-lg font-semibold text-red-600">
              {formatNumber(data.statusBreakdown.churned.count)}
            </div>
            <div className="text-xs text-text-tertiary">
              {t('common.customers.lost-this-month')}
            </div>
          </div>
        </div>

        {selectedSegment && (
          <div className="mt-4 p-3 bg-blue-50 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-blue-900">
                {t('common.customers.filtered-by')}: {t(`common.customers.status.${selectedSegment}`)}
              </span>
              <button
                onClick={() => onSegmentClick(null)}
                className="text-xs text-blue-600 hover:text-blue-800"
              >
                {t('common.customers.clear-filter')}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default CustomerStatusCards
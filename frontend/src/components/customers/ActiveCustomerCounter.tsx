import React, { useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '../../hooks/useLanguage'
import { TrendingUp, TrendingDown, Users, Activity } from 'lucide-react'
import { LineChart, Line, ResponsiveContainer, Tooltip } from 'recharts'
import { formatCompactNumber, toPersianNumbers } from '../../utils/numberLocalization'
import { formatLocalizedDate } from '../../utils/dateLocalization'
// import LocalizedNumber from '../LocalizedNumber'

interface CustomerMetrics {
  total: number
  netChange: number
  percentChange: number
  comparisonPeriod: string
  sparklineData: Array<{
    jalaliDate: string
    value: number
  }>
  lastUpdated: string
  previousPeriodTotal: number
  growthRate: number
  trendDirection: 'up' | 'down'
  confidenceLevel: number
}

interface ActiveCustomerCounterProps {
  data: CustomerMetrics
  isRealTime: boolean
}

const ActiveCustomerCounter: React.FC<ActiveCustomerCounterProps> = ({ data, isRealTime }) => {
  const { t } = useTranslation()
  const { isRTL } = useLanguage()
  
  // Add safety check for data
  const safeData = data || {
    total: 0,
    netChange: 0,
    percentChange: 0,
    comparisonPeriod: '',
    sparklineData: [],
    lastUpdated: '',
    previousPeriodTotal: 0,
    growthRate: 0,
    trendDirection: 'up' as const,
    confidenceLevel: 0
  }
  
  const [displayCount, setDisplayCount] = useState(safeData.total)
  const [isAnimating, setIsAnimating] = useState(false)
  const prevCountRef = useRef(safeData.total)

  // Animate counter changes
  useEffect(() => {
    if (prevCountRef.current !== safeData.total) {
      setIsAnimating(true)
      const startValue = prevCountRef.current
      const endValue = safeData.total
      const duration = 2000 // 2 seconds
      const startTime = Date.now()

      const animate = () => {
        const now = Date.now()
        const progress = Math.min((now - startTime) / duration, 1)
        
        // Easing function for smooth animation
        const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)
        const easedProgress = easeOutCubic(progress)
        
        const currentValue = Math.round(startValue + (endValue - startValue) * easedProgress)
        setDisplayCount(currentValue)
        
        if (progress < 1) {
          requestAnimationFrame(animate)
        } else {
          setIsAnimating(false)
          prevCountRef.current = safeData.total
        }
      }
      
      requestAnimationFrame(animate)
    }
  }, [safeData.total])

  const formatNumber = (num: number): string => {
    return isRTL 
      ? toPersianNumbers(num.toLocaleString('fa-IR'))
      : num.toLocaleString('en-US')
  }

  const formatCompactNum = (num: number): string => {
    return formatCompactNumber(num, isRTL ? 'fa' : 'en', 1)
  }

  const isPositiveChange = safeData.percentChange > 0
  const TrendIcon = isPositiveChange ? TrendingUp : TrendingDown
  const trendColor = isPositiveChange ? 'text-green-600' : 'text-red-600'
  const trendBgColor = isPositiveChange ? 'bg-green-50' : 'bg-red-50'

  // Format date for display
  const formatDate = (dateStr: string | number | undefined): string => {
    if (!dateStr) return ''
    return formatLocalizedDate(String(dateStr), isRTL ? 'fa' : 'en', 'long')
  }

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary compact-card">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue-50 rounded-lg">
            <Users className="icon-lg text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-text-primary">
              {t('common.customers.active-customers')}
            </h3>
            <p className="text-xs text-text-tertiary">
              {t('common.customers.real-time-count')}
            </p>
          </div>
        </div>
        
        {/* Live indicator */}
        {isRealTime && (
          <div className="flex items-center gap-1">
            <Activity className="icon-xs text-green-500" />
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-xs text-green-600 font-medium">
              {t('common.customers.live')}
            </span>
          </div>
        )}
      </div>

      {/* Main Counter */}
      <div className="mb-6">
        <div className={`text-5xl font-bold text-text-primary mb-2 ${isAnimating ? 'text-blue-600' : ''} transition-colors duration-300`}>
          {formatCompactNum(displayCount)}
        </div>
        
        {/* Change indicator */}
        <div className="flex items-center gap-2">
          <div className={`flex items-center gap-1 px-2 py-1 rounded-full ${trendBgColor}`}>
            <TrendIcon className={`icon-xs ${trendColor}`} />
            <span className={`text-sm font-medium ${trendColor}`}>
              {isPositiveChange ? '+' : ''}{formatNumber(safeData.netChange)}
            </span>
            <span className={`text-sm font-medium ${trendColor}`}>
              ({isPositiveChange ? '+' : ''}{isRTL ? toPersianNumbers(safeData.percentChange.toFixed(1)) : safeData.percentChange.toFixed(1)}%)
            </span>
          </div>
          
          <span className="text-sm text-text-tertiary">
            {t('common.customers.since-last-month')}
          </span>
        </div>
      </div>

      {/* Sparkline Chart */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-text-secondary">
            {t('common.customers.growth-trend')}
          </span>
          <span className="text-xs text-text-tertiary">
            {t('common.customers.last-days', { count: safeData.sparklineData.length })}
          </span>
        </div>
        
        <div className="h-16">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={safeData.sparklineData}>
              <Line
                type="monotone"
                dataKey="value"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: '#3b82f6' }}
              />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-bg-primary p-2 border border-border-primary rounded-lg shadow-sm">
                        <p className="text-sm font-medium">
                          {formatCompactNum(payload[0].value as number)}
                        </p>
                        <p className="text-xs text-text-tertiary">
                          {formatDate(label)}
                        </p>
                      </div>
                    )
                  }
                  return null
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Footer Stats */}
      <div className="pt-4 border-t border-border-primary">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-semibold text-text-primary">
              {formatCompactNum(safeData.previousPeriodTotal)}
            </div>
            <div className="text-xs text-text-tertiary">
              {t('common.customers.last-month')}
            </div>
          </div>
          
          <div>
            <div className="text-lg font-semibold text-blue-600">
              {isRTL ? toPersianNumbers(safeData.growthRate.toFixed(1)) : safeData.growthRate.toFixed(1)}%
            </div>
            <div className="text-xs text-text-tertiary">
              {t('common.customers.growth-rate')}
            </div>
          </div>
          
          <div>
            <div className="text-lg font-semibold text-text-primary">
              {isRTL ? toPersianNumbers(Math.round(safeData.confidenceLevel * 100).toString()) : Math.round(safeData.confidenceLevel * 100)}%
            </div>
            <div className="text-xs text-text-tertiary">
              {t('common.customers.confidence')}
            </div>
          </div>
        </div>
        
        <div className="mt-3 text-center">
          <p className="text-xs text-text-tertiary">
            {t('common.customers.last-updated')}: {formatDate(safeData.lastUpdated)}
          </p>
        </div>
      </div>
    </div>
  )
}

export default ActiveCustomerCounter
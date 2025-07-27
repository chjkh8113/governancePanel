import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { TrendingUp, TrendingDown, ChevronDown, ChevronUp, Info } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'
import LocalizedNumber from '../LocalizedNumber'

interface HealthSubScore {
  id: string
  name: { en: string; fa: string }
  value: number
  trend: 'up' | 'down' | 'stable'
  change: number
  color: string
  description: { en: string; fa: string }
  subMetrics: Array<{
    name: { en: string; fa: string }
    value: number
    unit: string
  }>
}

interface HealthScoreWidgetProps {
  data: {
    overall: number
    financial: number
    customer: number
    infrastructure: number
    service: number
    lastUpdated: string
  }
  subScores: HealthSubScore[]
}

const HealthScoreWidget: React.FC<HealthScoreWidgetProps> = ({ data, subScores }) => {
  const { i18n, t } = useTranslation()
  const { isRTL } = useLanguage()
  const [expandedScore, setExpandedScore] = useState<string | null>(null)

  const getHealthColor = (score: number): string => {
    if (score >= 80) return '#22c55e' // Green - Excellent
    if (score >= 60) return '#f59e0b' // Yellow - Good  
    if (score >= 40) return '#f97316' // Orange - Needs Attention
    return '#dc2626' // Red - Critical
  }

  const getHealthLabel = (score: number): { en: string; fa: string } => {
    if (score >= 80) return { en: 'Excellent', fa: 'عالی' }
    if (score >= 60) return { en: 'Good', fa: 'خوب' }
    if (score >= 40) return { en: 'Needs Attention', fa: 'نیاز به توجه' }
    return { en: 'Critical', fa: 'بحرانی' }
  }

  const CircularProgress: React.FC<{ value: number; size?: number; strokeWidth?: number; color?: string }> = ({ 
    value, 
    size = 120, 
    strokeWidth = 8,
    color
  }) => {
    const radius = (size - strokeWidth) / 2
    const circumference = 2 * Math.PI * radius
    const strokeDasharray = circumference
    const strokeDashoffset = circumference - (value / 100) * circumference

    return (
      <div className="relative inline-block">
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="#e5e7eb"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke={color || getHealthColor(value)}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            style={{
              transition: 'stroke-dashoffset 1s ease-in-out, stroke 0.3s ease'
            }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-bold text-text-primary">
              <LocalizedNumber value={value} />
            </div>
            <div className="text-xs text-text-tertiary uppercase tracking-wider">{t('common.dashboard-page.components.score-label')}</div>
          </div>
        </div>
      </div>
    )
  }

  const MiniProgress: React.FC<{ value: number; color: string }> = ({ value, color }) => (
    <div className="flex-1">
      <div className="bg-bg-tertiary rounded-full h-2">
        <div 
          className="h-2 rounded-full transition-all duration-1000 ease-out"
          style={{ 
            width: `${value}%`,
            backgroundColor: color
          }}
        />
      </div>
    </div>
  )

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary compact-card">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-text-primary">
            {t('common.dashboard-page.components.health-score')}
          </h2>
          <p className="text-xs text-text-tertiary mt-1">
            {t('common.dashboard-page.components.real-time-overview')}
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-text-tertiary">
          <div className={`w-2 h-2 rounded-full bg-green-500 animate-pulse`} />
          {t('common.dashboard-page.components.live-indicator')}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Overall Score */}
        <div className="flex flex-col items-center justify-center py-4">
          <CircularProgress 
            value={data.overall} 
            size={100}
            strokeWidth={6}
          />
          <div className="mt-3 text-center">
            <div 
              className="text-sm font-medium px-2 py-1 rounded-full"
              style={{
                color: getHealthColor(data.overall),
                backgroundColor: `${getHealthColor(data.overall)}20`
              }}
            >
              {getHealthLabel(data.overall)[i18n.language as 'en' | 'fa']}
            </div>
          </div>
        </div>

        {/* Sub-Scores Grid */}
        <div className="lg:col-span-3 space-y-3">
          {subScores.map((score) => (
            <div 
              key={score.id}
              className="border border-border-secondary rounded-lg p-3 hover:shadow-sm transition-shadow"
            >
              <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="flex-1">
                  <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <h3 className="text-sm font-medium text-text-primary">
                      {score.name[i18n.language as 'en' | 'fa']}
                    </h3>
                    <div className={`flex items-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <span className="text-sm font-bold text-text-primary">
                        <LocalizedNumber value={score.value} format="percentage" />
                      </span>
                      <div className={`flex items-center gap-1 text-xs ${
                        score.change > 0 ? 'text-green-600' : score.change < 0 ? 'text-red-600' : 'text-text-tertiary'
                      } ${isRTL ? 'flex-row-reverse' : ''}`}>
                        {score.change > 0 ? (
                          <TrendingUp className="icon-xs" />
                        ) : score.change < 0 ? (
                          <TrendingDown className="icon-xs" />
                        ) : null}
                        <LocalizedNumber value={Math.abs(score.change)} format="percentage" />
                      </div>
                    </div>
                    <MiniProgress value={score.value} color={getHealthColor(score.value)} />
                  </div>
                </div>
                
                <button
                  onClick={() => setExpandedScore(expandedScore === score.id ? null : score.id)}
                  className={`compact-btn-sm text-text-tertiary hover:text-text-secondary ${isRTL ? 'mr-2' : 'ml-2'}`}
                >
                  {expandedScore === score.id ? <ChevronUp className="icon-xs" /> : <ChevronDown className="icon-xs" />}
                </button>
              </div>

              {expandedScore === score.id && (
                <div className="mt-3 pt-3 border-t border-border-secondary">
                  <p className="text-xs text-text-secondary mb-3">
                    {score.description[i18n.language as 'en' | 'fa']}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {score.subMetrics.map((metric, index) => (
                      <div key={index} className="bg-bg-secondary rounded p-2">
                        <div className="text-xs text-text-tertiary mb-1">
                          {metric.name[i18n.language as 'en' | 'fa']}
                        </div>
                        <div className="text-sm font-medium text-text-primary">
                          <LocalizedNumber value={metric.value} />
                          {metric.unit}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Health Status Summary */}
      <div className="mt-4 pt-4 border-t border-border-secondary">
        <div className={`flex items-center gap-2 text-xs text-text-tertiary ${isRTL ? 'flex-row-reverse text-right' : ''}`}>
          <Info className="icon-xs" />
          <span>
            {data.overall >= 80 
              ? t('common.dashboard-page.components.health-status.excellent')
              : data.overall >= 60
              ? t('common.dashboard-page.components.health-status.good')
              : data.overall >= 40
              ? t('common.dashboard-page.components.health-status.needs-attention')
              : t('common.dashboard-page.components.health-status.critical')
            }
          </span>
        </div>
      </div>
    </div>
  )
}

export default HealthScoreWidget
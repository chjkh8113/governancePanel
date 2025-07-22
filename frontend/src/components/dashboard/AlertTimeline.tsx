import React from 'react'
import { AlertTriangle, AlertCircle, Info, Clock } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '../../hooks/useLanguage'

interface Alert {
  id: string
  severity: 'critical' | 'warning' | 'info'
  message: { en: string; fa: string }
  timestamp: string
  source: string
  resolved: boolean
  details: { en: string; fa: string }
}

interface SeverityLevel {
  name: { en: string; fa: string }
  color: string
  icon: string
  priority: number
}

interface AlertTimelineProps {
  alerts: Alert[]
  severityLevels: Record<string, SeverityLevel>
}

const AlertTimeline: React.FC<AlertTimelineProps> = ({ alerts, severityLevels }) => {
  const { i18n, t } = useTranslation()
  const { isRTL } = useLanguage()
  const getIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <AlertTriangle className="icon-sm" />
      case 'warning':
        return <AlertCircle className="icon-sm" />
      case 'info':
        return <Info className="icon-sm" />
      default:
        return <AlertCircle className="icon-sm" />
    }
  }

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return t('common.dashboard-page.components.alerts.just-now')
    if (diffInHours < 24) return t('common.dashboard-page.components.alerts.hours-ago', { count: diffInHours })
    return date.toLocaleDateString(isRTL ? 'fa-IR' : 'en-US')
  }

  const sortedAlerts = [...alerts]
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 10) // Show last 10 alerts

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary compact-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-text-primary">
          {t('common.dashboard-page.components.recent-alerts')}
        </h3>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          <span className="text-xs text-text-tertiary">{t('common.dashboard-page.components.live-indicator')}</span>
        </div>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {sortedAlerts.map((alert, index) => {
          const severity = severityLevels[alert.severity]
          
          return (
            <div key={alert.id} className="relative">
              {/* Timeline line */}
              {index < sortedAlerts.length - 1 && (
                <div className="absolute left-4 top-8 bottom-0 w-px bg-border-secondary" />
              )}
              
              <div className="flex items-start gap-3">
                {/* Icon */}
                <div 
                  className="flex-shrink-0 p-2 rounded-full"
                  style={{ 
                    backgroundColor: `${severity.color}20`,
                    color: severity.color
                  }}
                >
                  {getIcon(alert.severity)}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span 
                      className="text-xs px-2 py-1 rounded-full font-medium"
                      style={{
                        backgroundColor: `${severity.color}15`,
                        color: severity.color
                      }}
                    >
                      {severity.name[i18n.language as 'en' | 'fa']}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-text-tertiary">
                      <Clock className="icon-xs" />
                      {formatTime(alert.timestamp)}
                    </div>
                  </div>
                  
                  <div className="mt-1">
                    <p className="text-sm font-medium text-text-primary">
                      {alert.message[i18n.language as 'en' | 'fa']}
                    </p>
                    <p className="text-xs text-text-tertiary mt-1 line-clamp-2">
                      {alert.details[i18n.language as 'en' | 'fa']}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-text-tertiary capitalize">
                      {alert.source}
                    </span>
                    {alert.resolved && (
                      <span className="text-xs text-green-600 font-medium">
                        {t('common.dashboard-page.components.alerts.resolved')}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-4 pt-3 border-t border-border-secondary">
        <button className="w-full text-sm text-blue-600 hover:text-blue-700 font-medium">
          {t('common.dashboard-page.components.view-all-alerts')}
        </button>
      </div>
    </div>
  )
}

export default AlertTimeline
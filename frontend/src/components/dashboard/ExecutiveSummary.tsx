import React, { useState } from 'react'
import { AlertTriangle, CheckCircle, Target, ChevronDown, ChevronUp } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface Achievement {
  id: string
  title: { en: string; fa: string }
  description: { en: string; fa: string }
  impact: 'high' | 'medium' | 'low'
  category: string
  metrics: Array<{ name: string; value: string; trend: string }>
}

interface Concern {
  id: string
  title: { en: string; fa: string }
  description: { en: string; fa: string }
  severity: 'high' | 'medium' | 'low'
  category: string
  metrics: Array<{ name: string; value: string; trend: string }>
}

interface Recommendation {
  id: string
  title: { en: string; fa: string }
  description: { en: string; fa: string }
  priority: 'high' | 'medium' | 'low'
  category: string
  estimatedImpact: { en: string; fa: string }
  timeframe: { en: string; fa: string }
}

interface ExecutiveSummaryProps {
  data: {
    lastUpdated: string
    period: {
      current: { en: string; fa: string }
      start: string
      end: string
    }
    overallSentiment: 'positive' | 'neutral' | 'negative'
    achievements: Achievement[]
    concerns: Concern[]
    recommendations: Recommendation[]
    keyInsights: Array<{
      insight: { en: string; fa: string }
      type: 'positive' | 'neutral' | 'negative'
    }>
  }
}

const ExecutiveSummary: React.FC<ExecutiveSummaryProps> = ({ data }) => {
  const { i18n, t } = useTranslation()
  const [expandedSection, setExpandedSection] = useState<string | null>('achievements')

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#dc2626'
      case 'medium': return '#f59e0b'
      case 'low': return '#059669'
      default: return '#6b7280'
    }
  }

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return '#059669'
      case 'negative': return '#dc2626'
      default: return '#6b7280'
    }
  }

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section)
  }

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary compact-card">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">
            {t('common.dashboard-page.components.executive-summary')}
          </h3>
          <p className="text-sm text-text-tertiary">
            {data.period.current[i18n.language as 'en' | 'fa']} • {t('common.dashboard-page.components.ai-generated-insights')}
          </p>
        </div>
        <div 
          className="px-3 py-1 rounded-full text-sm font-medium"
          style={{
            backgroundColor: `${getSentimentColor(data.overallSentiment)}20`,
            color: getSentimentColor(data.overallSentiment)
          }}
        >
          {t(`common.dashboard-page.components.sentiment.${data.overallSentiment}`)}
        </div>
      </div>

      <div className="space-y-4">
        {/* Achievements Section */}
        <div className="border border-border-primary rounded-lg">
          <button
            onClick={() => toggleSection('achievements')}
            className="w-full flex items-center justify-between p-3 text-left hover:bg-bg-secondary"
          >
            <div className="flex items-center gap-2">
              <CheckCircle className="icon-sm text-green-600" />
              <span className="font-medium text-text-primary">
                {t('common.dashboard-page.components.key-achievements')} ({data.achievements.length})
              </span>
            </div>
            {expandedSection === 'achievements' ? <ChevronUp className="icon-sm" /> : <ChevronDown className="icon-sm" />}
          </button>
          
          {expandedSection === 'achievements' && (
            <div className="border-t border-border-primary p-3">
              <div className="space-y-3">
                {data.achievements.slice(0, 3).map((achievement) => (
                  <div key={achievement.id} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-text-primary">
                        {achievement.title[i18n.language as 'en' | 'fa']}
                      </h4>
                      <p className="text-xs text-text-secondary mt-1">
                        {achievement.description[i18n.language as 'en' | 'fa']}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                          {t(`common.dashboard-page.components.impact.${achievement.impact}`)}
                        </span>
                        <span className="text-xs text-text-tertiary">
                          {achievement.category}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Concerns Section */}
        <div className="border border-border-primary rounded-lg">
          <button
            onClick={() => toggleSection('concerns')}
            className="w-full flex items-center justify-between p-3 text-left hover:bg-bg-secondary"
          >
            <div className="flex items-center gap-2">
              <AlertTriangle className="icon-sm text-yellow-600" />
              <span className="font-medium text-text-primary">
                {t('common.dashboard-page.components.areas-of-concern')} ({data.concerns.length})
              </span>
            </div>
            {expandedSection === 'concerns' ? <ChevronUp className="icon-sm" /> : <ChevronDown className="icon-sm" />}
          </button>
          
          {expandedSection === 'concerns' && (
            <div className="border-t border-border-primary p-3">
              <div className="space-y-3">
                {data.concerns.slice(0, 3).map((concern) => (
                  <div key={concern.id} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0" />
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-text-primary">
                        {concern.title[i18n.language as 'en' | 'fa']}
                      </h4>
                      <p className="text-xs text-text-secondary mt-1">
                        {concern.description[i18n.language as 'en' | 'fa']}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <span 
                          className="text-xs px-2 py-1 rounded-full"
                          style={{
                            backgroundColor: `${getPriorityColor(concern.severity)}20`,
                            color: getPriorityColor(concern.severity)
                          }}
                        >
                          {t(`common.dashboard-page.components.severity.${concern.severity}`)}
                        </span>
                        <span className="text-xs text-text-tertiary">
                          {concern.category}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Recommendations Section */}
        <div className="border border-border-primary rounded-lg">
          <button
            onClick={() => toggleSection('recommendations')}
            className="w-full flex items-center justify-between p-3 text-left hover:bg-bg-secondary"
          >
            <div className="flex items-center gap-2">
              <Target className="icon-sm text-blue-600" />
              <span className="font-medium text-text-primary">
                {t('common.dashboard-page.components.recommended-actions')} ({data.recommendations.length})
              </span>
            </div>
            {expandedSection === 'recommendations' ? <ChevronUp className="icon-sm" /> : <ChevronDown className="icon-sm" />}
          </button>
          
          {expandedSection === 'recommendations' && (
            <div className="border-t border-border-primary p-3">
              <div className="space-y-3">
                {data.recommendations.slice(0, 3).map((recommendation) => (
                  <div key={recommendation.id} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-text-primary">
                        {recommendation.title[i18n.language as 'en' | 'fa']}
                      </h4>
                      <p className="text-xs text-text-secondary mt-1">
                        {recommendation.description[i18n.language as 'en' | 'fa']}
                      </p>
                      <div className="flex items-center gap-2 mt-2 text-xs">
                        <span 
                          className="px-2 py-1 rounded-full"
                          style={{
                            backgroundColor: `${getPriorityColor(recommendation.priority)}20`,
                            color: getPriorityColor(recommendation.priority)
                          }}
                        >
                          {t(`common.dashboard-page.components.priority.${recommendation.priority}`)}
                        </span>
                        <span className="text-gray-500">
                          {t('common.dashboard-page.components.impact-label')}: {recommendation.estimatedImpact[i18n.language as 'en' | 'fa']}
                        </span>
                        <span className="text-gray-500">
                          {t('common.dashboard-page.components.timeline-label')}: {recommendation.timeframe[i18n.language as 'en' | 'fa']}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Key Insights */}
      <div className="mt-4 pt-4 border-t border-gray-100">
        <h4 className="text-sm font-medium text-text-primary mb-3">{t('common.dashboard-page.components.key-insights')}</h4>
        <div className="space-y-2">
          {data.keyInsights.map((insight, index) => (
            <div key={index} className="flex items-start gap-2">
              <div className={`w-1.5 h-1.5 rounded-full mt-2 ${
                insight.type === 'positive' ? 'bg-green-500' : 
                insight.type === 'negative' ? 'bg-red-500' : 'bg-gray-500'
              }`} />
              <p className="text-xs text-text-secondary">
                {insight.insight[i18n.language as 'en' | 'fa']}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ExecutiveSummary
import { useTranslation } from 'react-i18next'
import { useLanguage } from '../../hooks/useLanguage'
import { TrendingUp, TrendingDown, DollarSign, Users, Server, Cpu, HelpCircle, Target } from 'lucide-react'
import { LineChart, Line, ResponsiveContainer } from 'recharts'
import { formatIranianRial } from '../../utils/currencyFormatter'
import LocalizedNumber from '../LocalizedNumber'

interface KPIMetric {
  id: string
  name: { en: string; fa: string }
  value: number
  change: number
  trend: 'up' | 'down' | 'stable'
  unit: 'currency' | 'number' | 'percentage'
  format: 'compact' | 'standard' | 'decimal'
  sparklineData: number[]
  target: number
  category: string
  lastUpdated: string
}

interface KPICategory {
  name: { en: string; fa: string }
  color: string
  icon: string
}

interface KPIGridProps {
  metrics: KPIMetric[]
  categories: Record<string, KPICategory>
}

const KPIGrid: React.FC<KPIGridProps> = ({ metrics, categories }) => {
  const { i18n, t } = useTranslation()
  const { isRTL } = useLanguage()


  const getIcon = (category: string) => {
    const iconMap: Record<string, React.ReactNode> = {
      financial: <DollarSign className="icon-lg" />,
      customer: <Users className="icon-lg" />,
      service: <Server className="icon-lg" />,
      infrastructure: <Cpu className="icon-lg" />,
      support: <HelpCircle className="icon-lg" />,
      sales: <Target className="icon-lg" />
    }
    return iconMap[category] || <Server className="icon-lg" />
  }

  const getTargetProgress = (value: number, target: number): number => {
    return Math.min((value / target) * 100, 100)
  }

  const SparklineChart: React.FC<{ data: number[]; color: string }> = ({ data, color }) => {
    const chartData = data.map((value, index) => ({ value, index }))
    
    return (
      <div className="h-8 w-16">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <Line
              type="monotone"
              dataKey="value"
              stroke={color}
              strokeWidth={1.5}
              dot={false}
              activeDot={{ r: 2, fill: color }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-text-primary">
          {t('common.dashboard-page.components.kpi-grid-title')}
        </h2>
        <div className="text-xs text-text-tertiary">
          {t('common.dashboard-page.components.kpi-grid-subtitle')}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {metrics.map((metric) => {
          const category = categories[metric.category]
          const targetProgress = getTargetProgress(metric.value, metric.target)
          
          return (
            <div
              key={metric.id}
              className="bg-bg-primary rounded-lg shadow-sm border border-border-primary compact-card hover:shadow-md transition-shadow group relative overflow-hidden"
            >
              {/* Header with Icon and Category */}
              <div className="flex items-center justify-between mb-3">
                <div 
                  className="p-2 rounded-lg"
                  style={{ 
                    backgroundColor: `${category.color}20`,
                    color: category.color
                  }}
                >
                  {getIcon(metric.category)}
                </div>
                <div className="flex items-center gap-2">
                  {/* Trend Indicator */}
                  <div className={`flex items-center gap-1 text-xs font-medium ${
                    metric.change > 0 ? 'text-green-600' : 
                    metric.change < 0 ? 'text-red-600' : 'text-text-tertiary'
                  }`}>
                    {metric.trend === 'up' && <TrendingUp className="icon-xs" />}
                    {metric.trend === 'down' && <TrendingDown className="icon-xs" />}
                    <LocalizedNumber value={Math.abs(metric.change)} format="percentage" />
                  </div>
                  
                  {/* Sparkline */}
                  <SparklineChart 
                    data={metric.sparklineData} 
                    color={category.color} 
                  />
                </div>
              </div>

              {/* Metric Name */}
              <div className="mb-3">
                <h3 className="text-xs text-text-tertiary uppercase tracking-wider line-clamp-2 min-h-[2rem]">
                  {metric.name[i18n.language as 'en' | 'fa']}
                </h3>
              </div>

              {/* Main Value */}
              <div className="mb-4">
                <div className="text-xl md:text-2xl font-bold text-text-primary">
                  <LocalizedNumber 
                    value={metric.value} 
                    format={metric.unit === 'currency' ? 'currency' : metric.unit === 'percentage' ? 'percentage' : 'number'}
                    currency="IRR"
                    decimals={metric.format === 'decimal' ? 1 : 0}
                  />
                </div>
              </div>

              {/* Target Progress */}
              <div className="mb-4 space-y-1">
                <div className="flex items-center justify-between text-xs text-text-tertiary">
                  <span className="truncate mr-1">{t('common.dashboard-page.components.target-progress')}</span>
                  <span className="font-medium">
                    <LocalizedNumber value={Math.round(targetProgress)} format="percentage" />
                  </span>
                </div>
                <div className="bg-bg-tertiary rounded-full h-2 overflow-hidden">
                  <div
                    className="h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{
                      width: `${targetProgress}%`,
                      backgroundColor: category.color
                    }}
                  />
                </div>
                <div className="flex justify-between text-xs text-text-tertiary gap-2">
                  <span className="truncate">{t('common.dashboard-page.components.current')}</span>
                  <span className="truncate font-medium">
                    {t('common.dashboard-page.components.target')}: 
                    <LocalizedNumber 
                      value={metric.target} 
                      format={metric.unit === 'currency' ? 'currency' : metric.unit === 'percentage' ? 'percentage' : 'number'}
                      currency="IRR"
                      decimals={metric.format === 'decimal' ? 1 : 0}
                      className="ml-1"
                    />
                  </span>
                </div>
              </div>

              {/* Category Badge */}
              <div className="flex items-center justify-between">
                <div 
                  className="text-xs px-2 py-1 rounded-full font-medium"
                  style={{
                    backgroundColor: `${category.color}15`,
                    color: category.color
                  }}
                >
                  {category.name[i18n.language as 'en' | 'fa']}
                </div>
                
                {/* Status Indicator */}
                <div className={`w-2 h-2 rounded-full ${
                  targetProgress >= 90 ? 'bg-green-500' :
                  targetProgress >= 70 ? 'bg-yellow-500' :
                  'bg-red-500'
                }`} />
              </div>

              {/* Hover Details */}
              <div className="absolute inset-x-0 bottom-0 p-3 bg-bg-primary opacity-0 group-hover:opacity-100 transition-opacity z-dropdown rounded-b-lg border-t border-border-secondary">
                <div className="text-xs text-text-tertiary">
                  {t('common.dashboard-page.components.last-updated')}: {new Date(metric.lastUpdated).toLocaleTimeString(isRTL ? 'fa-IR' : 'en-US')}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Summary Stats */}
      <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary compact-card">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-border-primary">
          <div className="text-center py-4">
            <div className="text-lg font-bold text-green-600">
              <LocalizedNumber value={metrics.filter(m => m.change > 0).length} />
            </div>
            <div className="text-xs text-text-tertiary">{t('common.dashboard-page.components.trending-up')}</div>
          </div>
          <div className="text-center py-4">
            <div className="text-lg font-bold text-red-600">
              <LocalizedNumber value={metrics.filter(m => m.change < 0).length} />
            </div>
            <div className="text-xs text-text-tertiary">{t('common.dashboard-page.components.trending-down')}</div>
          </div>
          <div className="text-center py-4">
            <div className="text-lg font-bold text-blue-600">
              <LocalizedNumber value={metrics.filter(m => getTargetProgress(m.value, m.target) >= 90).length} />
            </div>
            <div className="text-xs text-text-tertiary">{t('common.dashboard-page.components.on-target')}</div>
          </div>
          <div className="text-center py-4">
            <div className="text-lg font-bold text-gray-600">
              <LocalizedNumber 
                value={Math.round(metrics.reduce((acc, m) => acc + getTargetProgress(m.value, m.target), 0) / metrics.length)} 
                format="percentage" 
              />
            </div>
            <div className="text-xs text-text-tertiary">{t('common.dashboard-page.components.avg-progress')}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default KPIGrid
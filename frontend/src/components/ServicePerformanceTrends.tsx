import { useTranslation } from 'react-i18next'
import { 
  LineChart, 
  Line, 
  Area,
  AreaChart,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts'
import { TrendingUp, Calendar, Zap, Users } from 'lucide-react'
import { ServiceTrend } from '../services/mockServicesData'
import { useState } from 'react'

interface ServicePerformanceTrendsProps {
  trends: ServiceTrend[]
  isLoading: boolean
}

const ServicePerformanceTrends = ({ trends, isLoading }: ServicePerformanceTrendsProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'
  const [chartType, setChartType] = useState<'line' | 'area'>('area')
  const [showServiceTypes, setShowServiceTypes] = useState({
    vps: true,
    storage: true,
    networking: true,
    backup: true,
    managed: true
  })

  const colors = {
    vps: '#3b82f6',
    storage: '#10b981',
    networking: '#f59e0b',
    backup: '#8b5cf6',
    managed: '#ef4444'
  }

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      notation: 'compact',
      maximumFractionDigits: 1
    }).format(num)
  }

  const CustomTooltip = ({ active, payload, label }: {
    active?: boolean
    payload?: Array<{ value: number; dataKey: string; color: string }>
    label?: string
  }) => {
    if (active && payload && payload.length) {
      const total = payload.reduce((sum: number, entry) => sum + (entry.value || 0), 0)
      return (
        <div className="bg-bg-primary p-4 rounded-lg shadow-lg border border-border-primary">
          <p className="text-sm font-semibold text-text-primary mb-2">{label}</p>
          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-text-secondary">{t('services.trends.total')}:</span>
              <span className="text-sm font-bold text-text-primary">{formatNumber(total)}</span>
            </div>
            {payload.map((entry) => (
              <div key={entry.dataKey} className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: entry.color }}
                  />
                  <span className="text-xs text-text-secondary">
                    {t(`services.distribution.types.${entry.dataKey}`)}:
                  </span>
                </div>
                <span className="text-xs font-medium text-text-secondary">
                  {formatNumber(entry.value)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )
    }
    return null
  }

  const calculateMetrics = () => {
    if (trends.length === 0) return { avgPerCustomer: 0, activationRate: 0, utilizationRate: 0 }
    
    const currentTotal = trends[trends.length - 1].total
    const avgPerCustomer = currentTotal / 850 // Assuming 850 customers
    const activationRate = 92.5 // Mock value
    const utilizationRate = 78.3 // Mock value
    
    return { avgPerCustomer, activationRate, utilizationRate }
  }

  const metrics = calculateMetrics()

  if (isLoading) {
    return (
      <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-bg-secondary rounded w-1/3 mb-4"></div>
          <div className="h-80 bg-bg-secondary rounded mb-4"></div>
          <div className="grid grid-cols-3 gap-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-16 bg-bg-secondary rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold flex items-center gap-2 text-text-primary">
          <TrendingUp className="text-blue-600 dark:text-blue-400" size={20} />
          {t('services.trends.title')}
        </h2>
        
        {/* Chart Type Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setChartType('line')}
            className={`px-3 py-1 text-sm rounded ${
              chartType === 'line' 
                ? 'bg-blue-600 dark:bg-blue-500 text-white' 
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            {t('services.trends.lineChart')}
          </button>
          <button
            onClick={() => setChartType('area')}
            className={`px-3 py-1 text-sm rounded ${
              chartType === 'area' 
                ? 'bg-blue-600 dark:bg-blue-500 text-white' 
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            {t('services.trends.areaChart')}
          </button>
        </div>
      </div>

      {/* Service Type Toggles */}
      <div className="flex flex-wrap gap-2 mb-4">
        {Object.entries(showServiceTypes).map(([type, show]) => (
          <button
            key={type}
            onClick={() => setShowServiceTypes(prev => ({ ...prev, [type]: !prev[type as keyof typeof showServiceTypes] }))}
            className={`flex items-center gap-2 px-3 py-1 text-xs rounded-full transition-colors ${
              show 
                ? 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300' 
                : 'bg-gray-50 dark:bg-gray-900 text-gray-400 dark:text-gray-600 line-through'
            }`}
          >
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ 
                backgroundColor: colors[type as keyof typeof colors],
                opacity: show ? 1 : 0.3
              }}
            />
            {t(`services.distribution.types.${type}`)}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div className="h-80 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'area' ? (
            <AreaChart 
              data={trends} 
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <defs>
                {Object.entries(colors).map(([type, color]) => (
                  <linearGradient key={type} id={`color${type}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={color} stopOpacity={0.8}/>
                    <stop offset="95%" stopColor={color} stopOpacity={0.1}/>
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-primary)" />
              <XAxis 
                dataKey="month" 
                stroke="var(--color-text-secondary)"
                style={{ fontSize: '12px' }}
                reversed={isRTL}
              />
              <YAxis 
                stroke="var(--color-text-secondary)"
                style={{ fontSize: '12px' }}
                tickFormatter={formatNumber}
                orientation={isRTL ? 'right' : 'left'}
              />
              <Tooltip content={<CustomTooltip />} />
              
              {showServiceTypes.vps && (
                <Area 
                  type="monotone" 
                  dataKey="byType.vps" 
                  stackId="1"
                  stroke={colors.vps} 
                  fillOpacity={1}
                  fill={`url(#colorvps)`}
                />
              )}
              {showServiceTypes.storage && (
                <Area 
                  type="monotone" 
                  dataKey="byType.storage" 
                  stackId="1"
                  stroke={colors.storage} 
                  fillOpacity={1}
                  fill={`url(#colorstorage)`}
                />
              )}
              {showServiceTypes.networking && (
                <Area 
                  type="monotone" 
                  dataKey="byType.networking" 
                  stackId="1"
                  stroke={colors.networking} 
                  fillOpacity={1}
                  fill={`url(#colornetworking)`}
                />
              )}
              {showServiceTypes.backup && (
                <Area 
                  type="monotone" 
                  dataKey="byType.backup" 
                  stackId="1"
                  stroke={colors.backup} 
                  fillOpacity={1}
                  fill={`url(#colorbackup)`}
                />
              )}
              {showServiceTypes.managed && (
                <Area 
                  type="monotone" 
                  dataKey="byType.managed" 
                  stackId="1"
                  stroke={colors.managed} 
                  fillOpacity={1}
                  fill={`url(#colormanaged)`}
                />
              )}
            </AreaChart>
          ) : (
            <LineChart 
              data={trends} 
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-primary)" />
              <XAxis 
                dataKey="month" 
                stroke="var(--color-text-secondary)"
                style={{ fontSize: '12px' }}
                reversed={isRTL}
              />
              <YAxis 
                stroke="var(--color-text-secondary)"
                style={{ fontSize: '12px' }}
                tickFormatter={formatNumber}
                orientation={isRTL ? 'right' : 'left'}
              />
              <Tooltip content={<CustomTooltip />} />
              
              <Line 
                type="monotone" 
                dataKey="total" 
                stroke="var(--color-text-primary)" 
                strokeWidth={2}
                dot={{ fill: 'var(--color-text-primary)', r: 3 }}
                name={t('services.trends.totalServices')}
              />
              
              {showServiceTypes.vps && (
                <Line 
                  type="monotone" 
                  dataKey="byType.vps" 
                  stroke={colors.vps} 
                  strokeWidth={2}
                  dot={false}
                />
              )}
              {showServiceTypes.storage && (
                <Line 
                  type="monotone" 
                  dataKey="byType.storage" 
                  stroke={colors.storage} 
                  strokeWidth={2}
                  dot={false}
                />
              )}
              {showServiceTypes.networking && (
                <Line 
                  type="monotone" 
                  dataKey="byType.networking" 
                  stroke={colors.networking} 
                  strokeWidth={2}
                  dot={false}
                />
              )}
              {showServiceTypes.backup && (
                <Line 
                  type="monotone" 
                  dataKey="byType.backup" 
                  stroke={colors.backup} 
                  strokeWidth={2}
                  dot={false}
                />
              )}
              {showServiceTypes.managed && (
                <Line 
                  type="monotone" 
                  dataKey="byType.managed" 
                  stroke={colors.managed} 
                  strokeWidth={2}
                  dot={false}
                />
              )}
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Users className="text-blue-600" size={16} />
            <span className="text-sm font-medium text-text-secondary">
              {t('services.trends.avgPerCustomer')}
            </span>
          </div>
          <p className="text-2xl font-bold text-text-primary">
            {metrics.avgPerCustomer.toFixed(1)}
          </p>
          <p className="text-xs text-text-tertiary">{t('services.trends.servicesPerCustomer')}</p>
        </div>

        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="text-green-600 dark:text-green-400" size={16} />
            <span className="text-sm font-medium text-text-secondary">
              {t('services.trends.activationRate')}
            </span>
          </div>
          <p className="text-2xl font-bold text-text-primary">
            {metrics.activationRate}%
          </p>
          <p className="text-xs text-text-tertiary">{t('services.trends.within24Hours')}</p>
        </div>

        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="text-purple-600" size={16} />
            <span className="text-sm font-medium text-text-secondary">
              {t('services.trends.utilizationRate')}
            </span>
          </div>
          <p className="text-2xl font-bold text-text-primary">
            {metrics.utilizationRate}%
          </p>
          <p className="text-xs text-text-tertiary">{t('services.trends.activeUsage')}</p>
        </div>
      </div>

      {/* Seasonality Note */}
      {trends.some(t => t.month.includes('Dec') || t.month.includes('Jan')) && (
        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <p className="text-xs text-blue-700 flex items-center gap-2">
            <Calendar size={14} />
            {t('services.trends.seasonalityNote')}
          </p>
        </div>
      )}
    </div>
  )
}

export default ServicePerformanceTrends
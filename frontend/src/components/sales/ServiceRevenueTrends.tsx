import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend,
  ReferenceLine,
  Area,
  ComposedChart
} from 'recharts'
import { TrendingUp, Calendar, Target, AlertTriangle } from 'lucide-react'
import { TrendData, ForecastData } from '../../services/mockSalesData'

interface ServiceRevenueTrendsProps {
  trendData: TrendData[]
  forecastData: ForecastData[]
  isLoading: boolean
}

const ServiceRevenueTrends = ({ trendData, forecastData, isLoading }: ServiceRevenueTrendsProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'
  const [selectedService, setSelectedService] = useState<string>('all')
  const [showForecast, setShowForecast] = useState(true)
  const [timeRange, setTimeRange] = useState<'1M' | '3M' | '6M' | '1Y'>('3M')

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
      notation: 'compact'
    }).format(amount)
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return new Intl.DateTimeFormat(isRTL ? 'fa-IR' : 'en-US', {
      month: 'short',
      day: 'numeric'
    }).format(date)
  }

  const formatPercentage = (percentage: number) => {
    const formatted = new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }).format(Math.abs(percentage))
    
    return `${percentage >= 0 ? '+' : '-'}${formatted}%`
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      // Check if this data point is from forecast data by comparing dates
      const dataDate = new Date(payload[0].payload.date)
      const today = new Date()
      const isForecast = dataDate > today
      return (
        <div className="bg-bg-primary p-4 rounded-lg shadow-lg border border-border-primary">
          <p className="text-sm font-semibold text-text-primary mb-2">
            {label} {isForecast && `(${t('sales.trends.forecast')})`}
          </p>
          <div className="space-y-2">
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {payload.map((entry: any, index: number) => (
              <div key={index} className="flex justify-between items-center gap-4">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: entry.color }}
                  />
                  <span className="text-sm text-text-secondary">
                    {t(`sales.services.${entry.dataKey}`)}:
                  </span>
                </div>
                <span className="text-sm font-medium text-text-primary">
                  {formatCurrency(entry.value)}
                </span>
              </div>
            ))}
          </div>
          {isForecast && (
            <div className="mt-2 pt-2 border-t border-border-primary">
              <p className="text-xs text-amber-600">
                {t('sales.trends.confidenceInterval')}: ±{payload[0].payload.confidence}%
              </p>
            </div>
          )}
        </div>
      )
    }
    return null
  }

  if (isLoading) {
    return (
      <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-bg-tertiary rounded w-1/2 mb-6"></div>
          <div className="h-96 bg-bg-tertiary rounded"></div>
          <div className="grid grid-cols-4 gap-4 mt-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-20 bg-bg-tertiary rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // Filter data based on time range
  const now = new Date()
  const filterDate = new Date()
  switch (timeRange) {
    case '1M':
      filterDate.setMonth(now.getMonth() - 1)
      break
    case '3M':
      filterDate.setMonth(now.getMonth() - 3)
      break
    case '6M':
      filterDate.setMonth(now.getMonth() - 6)
      break
    case '1Y':
      filterDate.setFullYear(now.getFullYear() - 1)
      break
  }

  const filteredTrendData = trendData.filter(d => new Date(d.date) >= filterDate)
  const combinedData = showForecast 
    ? [...filteredTrendData, ...forecastData]
    : filteredTrendData

  // Calculate statistics
  const latestData = filteredTrendData[filteredTrendData.length - 1]
  const firstData = filteredTrendData[0]
  const totalGrowth = ((latestData.total - firstData.total) / firstData.total) * 100

  // Service colors
  const serviceColors = {
    vps: '#3b82f6',
    storage: '#10b981',
    networking: '#f59e0b',
    backup: '#8b5cf6',
    managed: '#ef4444'
  }

  // Get all services
  const services = Object.keys(serviceColors)

  // Calculate individual service growth
  const serviceGrowth = services.map(service => {
    const latest = latestData[service as keyof typeof latestData] as number
    const first = firstData[service as keyof typeof firstData] as number
    const growth = ((latest - first) / first) * 100
    
    return {
      service,
      growth,
      latest,
      trend: growth > 5 ? 'up' : growth < -5 ? 'down' : 'stable'
    }
  }).sort((a, b) => b.growth - a.growth)

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-text-primary flex items-center gap-2">
          <TrendingUp className="text-interactive-primary" size={20} />
          {t('sales.trends.title')}
        </h2>
        
        <div className="flex items-center gap-2">
          {/* Time Range Selector */}
          <div className="flex bg-bg-tertiary rounded-lg p-1">
            {(['1M', '3M', '6M', '1Y'] as const).map(range => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-3 py-1 text-sm rounded transition-colors ${
                  timeRange === range 
                    ? 'bg-bg-primary text-text-primary shadow-sm' 
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
          
          {/* Service Filter */}
          <select
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            className="px-3 py-1.5 text-sm border border-border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-interactive-primary"
          >
            <option value="all">{t('sales.trends.allServices')}</option>
            {services.map(service => (
              <option key={service} value={service}>
                {t(`sales.services.${service}`)}
              </option>
            ))}
          </select>
          
          {/* Forecast Toggle */}
          <button
            onClick={() => setShowForecast(!showForecast)}
            className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
              showForecast 
                ? 'bg-interactive-primary text-white' 
                : 'bg-bg-tertiary text-text-secondary hover:bg-bg-tertiary'
            }`}
          >
            <Target size={16} className="inline mr-1" />
            {t('sales.trends.forecast')}
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-bg-secondary rounded-lg p-3">
          <p className="text-xs text-text-secondary">{t('sales.trends.currentRevenue')}</p>
          <p className="text-lg font-semibold text-text-primary">{formatCurrency(latestData.total)}</p>
          <p className={`text-xs ${totalGrowth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatPercentage(totalGrowth)} {t('sales.trends.periodGrowth')}
          </p>
        </div>
        
        {showForecast && (
          <div className="bg-interactive-primary/10 rounded-lg p-3">
            <p className="text-xs text-text-secondary">{t('sales.trends.projectedRevenue')}</p>
            <p className="text-lg font-semibold text-interactive-primary">
              {formatCurrency(forecastData[forecastData.length - 1].total)}
            </p>
            <p className="text-xs text-interactive-primary">
              {t('sales.trends.in30Days')}
            </p>
          </div>
        )}
        
        <div className="bg-green-50 rounded-lg p-3">
          <p className="text-xs text-text-secondary">{t('sales.trends.topGrowth')}</p>
          <p className="text-lg font-semibold text-green-600">
            {t(`sales.services.${serviceGrowth[0].service}`)}
          </p>
          <p className="text-xs text-green-600">
            {formatPercentage(serviceGrowth[0].growth)}
          </p>
        </div>
        
        {serviceGrowth[serviceGrowth.length - 1].growth < 0 && (
          <div className="bg-red-50 rounded-lg p-3">
            <p className="text-xs text-text-secondary">{t('sales.trends.declining')}</p>
            <p className="text-lg font-semibold text-red-600">
              {t(`sales.services.${serviceGrowth[serviceGrowth.length - 1].service}`)}
            </p>
            <p className="text-xs text-red-600">
              {formatPercentage(serviceGrowth[serviceGrowth.length - 1].growth)}
            </p>
          </div>
        )}
      </div>

      {/* Chart */}
      <div className="h-96 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={combinedData}
            margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="date" 
              tickFormatter={formatDate}
              angle={-45}
              textAnchor="end"
              height={80}
              tick={{ fontSize: 12 }}
            />
            <YAxis 
              tickFormatter={formatCurrency}
              tick={{ fontSize: 12 }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ paddingTop: '20px' }}
              formatter={(value) => t(`sales.services.${value}`)}
            />
            
            {/* Forecast area */}
            {showForecast && (
              <Area
                dataKey="upperBound"
                stroke="none"
                fill="#3b82f6"
                fillOpacity={0.1}
                connectNulls
              />
            )}
            
            {/* Service lines */}
            {selectedService === 'all' ? (
              services.map(service => (
                <Line
                  key={service}
                  type="monotone"
                  dataKey={service}
                  stroke={serviceColors[service as keyof typeof serviceColors]}
                  strokeWidth={2}
                  dot={false}
                  strokeDasharray={showForecast ? "5 5" : undefined}
                />
              ))
            ) : (
              <Line
                type="monotone"
                dataKey={selectedService}
                stroke={serviceColors[selectedService as keyof typeof serviceColors]}
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            )}
            
            {/* Today marker */}
            <ReferenceLine 
              x={new Date().toISOString().split('T')[0]} 
              stroke="#6b7280" 
              strokeDasharray="3 3"
              label={{ value: t('sales.trends.today'), position: 'top' }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Service Performance Grid */}
      <div className="border-t border-border-primary pt-6">
        <h3 className="text-sm font-medium text-text-primary mb-4 flex items-center gap-2">
          <Calendar size={16} />
          {t('sales.trends.servicePerformance')}
        </h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {serviceGrowth.map(({ service, growth, latest, trend }) => (
            <div 
              key={service}
              className={`p-3 rounded-lg border ${
                trend === 'up' ? 'border-green-200 bg-green-50' :
                trend === 'down' ? 'border-red-200 bg-red-50' :
                'border-border-primary bg-bg-secondary'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: serviceColors[service as keyof typeof serviceColors] }}
                  />
                  <span className="text-sm font-medium text-text-primary">
                    {t(`sales.services.${service}`)}
                  </span>
                </div>
                <TrendingUp 
                  className={`${
                    trend === 'up' ? 'text-green-600' :
                    trend === 'down' ? 'text-red-600 rotate-180' :
                    'text-text-secondary'
                  }`} 
                  size={16} 
                />
              </div>
              <div className="mt-2 flex items-end justify-between">
                <p className="text-lg font-semibold text-text-primary">
                  {formatCurrency(latest)}
                </p>
                <p className={`text-sm font-medium ${
                  growth >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {formatPercentage(growth)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Alerts */}
      {serviceGrowth.some(s => s.growth < -10) && (
        <div className="mt-6 p-4 bg-amber-50 rounded-lg border border-amber-200">
          <div className="flex items-start gap-3">
            <AlertTriangle className="text-amber-600 mt-0.5" size={16} />
            <div>
              <p className="text-sm font-medium text-amber-900">
                {t('sales.trends.alert')}
              </p>
              <p className="text-xs text-amber-700 mt-1">
                {serviceGrowth
                  .filter(s => s.growth < -10)
                  .map(s => t(`sales.services.${s.service}`))
                  .join(', ')} 
                {' '}{t('sales.trends.showingDecline')}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ServiceRevenueTrends
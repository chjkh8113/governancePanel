import { useTranslation } from 'react-i18next'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { Package, TrendingUp, TrendingDown, Cpu, DollarSign } from 'lucide-react'
import { ServiceType } from '../services/mockServicesData'

interface ServiceTypeDistributionProps {
  serviceTypes: ServiceType[]
  isLoading: boolean
}

const ServiceTypeDistribution = ({ serviceTypes, isLoading }: ServiceTypeDistributionProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'

  const colors = {
    vps: '#3b82f6',      // blue
    storage: '#10b981',   // green
    networking: '#f59e0b', // amber
    backup: '#8b5cf6',    // violet
    managed: '#ef4444'    // red
  }

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US').format(num)
  }

  const formatPercentage = (num: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'percent',
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }).format(num / 100)
  }

  const CustomTooltip = ({ active, payload }: {
    active?: boolean
    payload?: Array<{ payload: ServiceType }>
  }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
          <p className="text-sm font-semibold text-gray-900">{data.name}</p>
          <p className="text-sm text-gray-600">{formatNumber(data.count)} services</p>
          <p className="text-xs text-gray-500">{formatPercentage(data.percentage)}</p>
        </div>
      )
    }
    return null
  }

  interface CustomLabelProps {
    cx?: number
    cy?: number
    midAngle?: number
    innerRadius?: number
    outerRadius?: number
    percent?: number
  }

  const CustomLabel = (props: CustomLabelProps) => {
    const { cx, cy, midAngle, innerRadius, outerRadius, percent } = props
    if (!cx || !cy || midAngle === undefined || !innerRadius || !outerRadius || percent === undefined) {
      return null
    }
    const RADIAN = Math.PI / 180
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5
    const x = cx + radius * Math.cos(-midAngle * RADIAN)
    const y = cy + radius * Math.sin(-midAngle * RADIAN)

    if (percent < 0.05) return null // Don't show label for small segments

    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        className="text-sm font-medium"
      >
        {formatPercentage(percent)}
      </text>
    )
  }

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
          <div className="h-64 bg-gray-200 rounded mb-4"></div>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="h-4 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Package className="text-blue-600" size={20} />
        {t('services.distribution.title')}
      </h2>

      {/* Pie Chart */}
      <div className="h-64 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={serviceTypes}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={CustomLabel}
              outerRadius={100}
              fill="#8884d8"
              dataKey="count"
            >
              {serviceTypes.map((entry) => (
                <Cell key={`cell-${entry.id}`} fill={colors[entry.id as keyof typeof colors]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Service Type List */}
      <div className="space-y-4">
        {serviceTypes.map((type) => (
          <div key={type.id} className="border-b border-gray-100 pb-3 last:border-0">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: colors[type.id as keyof typeof colors] }}
                />
                <span className="text-sm font-medium text-gray-900">
                  {t(`services.distribution.types.${type.id}`)}
                </span>
              </div>
              <span className="text-sm font-semibold text-gray-900">
                {formatNumber(type.count)}
              </span>
            </div>

            {/* Metrics Row */}
            <div className="grid grid-cols-3 gap-2 text-xs">
              {/* Growth Rate */}
              <div className="flex items-center gap-1">
                {type.growthRate > 0 ? (
                  <TrendingUp className="text-green-600" size={12} />
                ) : (
                  <TrendingDown className="text-red-600" size={12} />
                )}
                <span className={type.growthRate > 0 ? 'text-green-600' : 'text-red-600'}>
                  {type.growthRate > 0 ? '+' : ''}{type.growthRate.toFixed(1)}%
                </span>
              </div>

              {/* Resource Consumption */}
              <div className="flex items-center gap-1">
                <Cpu className="text-gray-400" size={12} />
                <span className="text-gray-600">
                  {type.resourceConsumption}% {t('services.distribution.resources')}
                </span>
              </div>

              {/* Revenue Contribution */}
              <div className="flex items-center gap-1">
                <DollarSign className="text-gray-400" size={12} />
                <span className="text-gray-600">
                  {type.revenueContribution}% {t('services.distribution.revenue')}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-4 pt-4 border-t border-gray-200 text-center">
        <p className="text-sm text-gray-600">
          {t('services.distribution.totalTypes', { count: serviceTypes.length })}
        </p>
      </div>
    </div>
  )
}

export default ServiceTypeDistribution
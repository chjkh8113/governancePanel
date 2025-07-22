import { TrendingUp, TrendingDown, DollarSign, Activity, Users, BarChart3 } from 'lucide-react'

interface MetricData {
  id: string
  title: string
  value: string | number
  trend?: {
    direction: 'up' | 'down'
    percentage: number
  }
  progress?: number
  icon: React.ReactNode
  color: 'blue' | 'green' | 'purple' | 'amber'
}

interface MetricsOverviewProps {
  metrics?: MetricData[]
}

const defaultMetrics: MetricData[] = [
  {
    id: 'revenue',
    title: 'Monthly Revenue',
    value: '$45,230',
    trend: {
      direction: 'up',
      percentage: 12.5
    },
    progress: 75,
    icon: <DollarSign className="icon-lg" />,
    color: 'green'
  },
  {
    id: 'active-services',
    title: 'Active Services',
    value: 127,
    trend: {
      direction: 'up',
      percentage: 8.2
    },
    progress: 85,
    icon: <Activity className="icon-lg" />,
    color: 'blue'
  },
  {
    id: 'top-clients',
    title: 'Top Paying Clients',
    value: 24,
    trend: {
      direction: 'down',
      percentage: 2.1
    },
    progress: 60,
    icon: <Users className="icon-lg" />,
    color: 'purple'
  },
  {
    id: 'growth',
    title: 'Growth Percentage',
    value: '18.7%',
    trend: {
      direction: 'up',
      percentage: 5.4
    },
    progress: 90,
    icon: <BarChart3 className="icon-lg" />,
    color: 'amber'
  }
]

const MetricsOverview = ({ metrics = defaultMetrics }: MetricsOverviewProps) => {
  const getColorClasses = (color: MetricData['color']) => {
    const colorMap = {
      blue: {
        background: 'bg-blue-50',
        border: 'border-blue-200',
        icon: 'text-blue-600',
        trend: 'text-blue-700',
        progress: 'bg-blue-500'
      },
      green: {
        background: 'bg-green-50',
        border: 'border-green-200',
        icon: 'text-green-600',
        trend: 'text-green-700',
        progress: 'bg-green-500'
      },
      purple: {
        background: 'bg-purple-50',
        border: 'border-purple-200',
        icon: 'text-purple-600',
        trend: 'text-purple-700',
        progress: 'bg-purple-500'
      },
      amber: {
        background: 'bg-amber-50',
        border: 'border-amber-200',
        icon: 'text-amber-600',
        trend: 'text-amber-700',
        progress: 'bg-amber-500'
      }
    }
    return colorMap[color]
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
      {metrics.map((metric) => {
        const colors = getColorClasses(metric.color)
        
        return (
          <div
            key={metric.id}
            className={`
              ${colors.background} ${colors.border}
              border rounded-lg compact-card 
              transition-all duration-300 ease-in-out
              hover:shadow-lg hover:scale-105 hover:-translate-y-1
              cursor-pointer group
            `}
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`
                p-2 rounded bg-bg-primary shadow-sm
                group-hover:shadow-md transition-shadow duration-300
                ${colors.icon}
              `}>
                {metric.icon}
              </div>
              
              {metric.trend && (
                <div className={`
                  flex items-center gap-1 text-sm font-medium
                  ${metric.trend.direction === 'up' ? 'text-green-600' : 'text-red-600'}
                `}>
                  {metric.trend.direction === 'up' ? (
                    <TrendingUp className="icon-xs" />
                  ) : (
                    <TrendingDown className="icon-xs" />
                  )}
                  <span>{metric.trend.percentage}%</span>
                </div>
              )}
            </div>

            <div className="mb-3">
              <h3 className="compact-card text-xs font-medium text-text-tertiary mb-1">
                {metric.title}
              </h3>
              <p className="metric-value text-lg font-bold text-text-primary">
                {metric.value}
              </p>
            </div>

            {metric.progress !== undefined && (
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-text-tertiary">
                  <span>Progress</span>
                  <span>{metric.progress}%</span>
                </div>
                <div className="w-full bg-bg-secondary rounded-full h-1.5">
                  <div
                    className={`
                      h-1.5 rounded-full transition-all duration-500 ease-out
                      ${colors.progress}
                      group-hover:shadow-sm
                    `}
                    style={{ width: `${metric.progress}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default MetricsOverview
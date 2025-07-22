import { useState } from 'react'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'
import { TrendingUp, Download, BarChart3 } from 'lucide-react'

interface RevenueData {
  period: string
  timestamp: number
  current: number
  previous: number
  label: string
}

interface RevenueChartProps {
  data: RevenueData[]
  timeFilter: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly'
  showComparison?: boolean
  height?: number
  onTimeFilterChange: (filter: string) => void
  loading?: boolean
  error?: string | null
}

type ChartType = 'line' | 'area'

const formatCurrency = (value: number): string => {
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(1)}M`
  }
  if (value >= 1000) {
    return `$${(value / 1000).toFixed(1)}K`
  }
  return `$${value.toLocaleString()}`
}

const timeFilters = [
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'quarterly', label: 'Quarterly' },
  { value: 'yearly', label: 'Yearly' }
]

interface TooltipProps {
  active?: boolean
  payload?: Array<{
    color: string
    name: string
    value: number
  }>
  label?: string
}

const CustomTooltip = ({ active, payload, label }: TooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-bg-primary p-4 border border-border-primary rounded-lg shadow-lg">
        <p className="font-semibold text-text-primary mb-2">{label}</p>
        {payload.map((entry, index: number) => (
          <div key={index} className="flex items-center gap-2 mb-1">
            <div 
              className="w-3 h-3 rounded"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-sm text-text-secondary">{entry.name}:</span>
            <span className="font-medium text-text-primary">
              {formatCurrency(entry.value)}
            </span>
          </div>
        ))}
      </div>
    )
  }
  return null
}

const LoadingState = ({ height }: { height: number }) => (
  <div 
    className="flex items-center justify-center bg-bg-secondary rounded-lg animate-pulse"
    style={{ height }}
  >
    <div className="flex items-center gap-2 text-text-tertiary">
      <BarChart3 className="w-6 h-6 animate-spin" />
      <span>Loading chart data...</span>
    </div>
  </div>
)

const ErrorState = ({ error, height }: { error: string; height: number }) => (
  <div 
    className="flex items-center justify-center bg-red-50 rounded-lg border border-red-200"
    style={{ height }}
  >
    <div className="text-center">
      <div className="text-red-600 mb-2">
        <BarChart3 className="w-8 h-8 mx-auto" />
      </div>
      <p className="text-red-700 font-medium">Failed to load chart</p>
      <p className="text-red-600 text-sm">{error}</p>
    </div>
  </div>
)

const EmptyState = ({ height }: { height: number }) => (
  <div 
    className="flex items-center justify-center bg-bg-secondary rounded-lg border border-border-primary"
    style={{ height }}
  >
    <div className="text-center">
      <div className="text-text-tertiary mb-2">
        <BarChart3 className="w-8 h-8 mx-auto" />
      </div>
      <p className="text-text-secondary font-medium">No data available</p>
      <p className="text-text-tertiary text-sm">Try selecting a different time period</p>
    </div>
  </div>
)

const RevenueChart: React.FC<RevenueChartProps> = ({
  data,
  timeFilter,
  showComparison = true,
  height = 400,
  onTimeFilterChange,
  loading = false,
  error = null
}) => {
  const [chartType, setChartType] = useState<ChartType>('area')
  const [showGrid, setShowGrid] = useState(true)

  const exportChart = () => {
    console.log('Exporting chart...') // Placeholder for export functionality
  }

  if (loading) {
    return <LoadingState height={height} />
  }

  if (error) {
    return <ErrorState error={error} height={height} />
  }

  if (!data || data.length === 0) {
    return <EmptyState height={height} />
  }

  const ChartComponent = chartType === 'area' ? AreaChart : LineChart

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div className="mb-4 sm:mb-0">
          <h3 className="text-lg font-semibold text-text-primary flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-text-accent" />
            Revenue Analytics
          </h3>
          <p className="text-sm text-text-secondary mt-1">
            Track revenue trends with comparative analysis
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={exportChart}
            className="flex items-center gap-1 px-3 py-2 text-sm text-text-secondary hover:text-text-primary hover:bg-bg-secondary rounded-md transition-colors"
            title="Export chart"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        {/* Time Filter Buttons */}
        <div className="flex items-center gap-1 bg-bg-tertiary rounded-lg p-1 overflow-x-auto scrollbar-hide">
          {timeFilters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => onTimeFilterChange(filter.value)}
              className={`px-2 sm:px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                timeFilter === filter.value
                  ? 'bg-bg-primary text-text-accent shadow-sm'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Chart Options */}
        <div className="flex flex-wrap items-center gap-2 md:gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <label htmlFor="chart-type-select" className="text-xs md:text-sm text-text-secondary whitespace-nowrap">
              Chart Type:
            </label>
            <select
              id="chart-type-select"
              value={chartType}
              onChange={(e) => setChartType(e.target.value as ChartType)}
              className="px-2 py-1 text-xs md:text-sm border border-border-secondary rounded-md focus:outline-none focus:ring-2 focus:ring-text-accent min-w-[80px]"
            >
              <option value="area">Area</option>
              <option value="line">Line</option>
            </select>
          </div>
          
          <label className="flex items-center gap-2 text-xs md:text-sm text-text-secondary cursor-pointer hover:text-text-primary transition-colors">
            <input
              type="checkbox"
              checked={showComparison}
              onChange={() => onTimeFilterChange(timeFilter)} // Trigger parent update
              className="rounded border-border-secondary text-text-accent focus:ring-text-accent"
            />
            <span className="select-none">Show Comparison</span>
          </label>
          
          <label className="flex items-center gap-2 text-xs md:text-sm text-text-secondary cursor-pointer hover:text-text-primary transition-colors">
            <input
              type="checkbox"
              checked={showGrid}
              onChange={(e) => setShowGrid(e.target.checked)}
              className="rounded border-border-secondary text-text-accent focus:ring-text-accent"
            />
            <span className="select-none">Grid Lines</span>
          </label>
        </div>
      </div>

      {/* Chart */}
      <div className="w-full" style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <ChartComponent data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            {showGrid && (
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            )}
            <XAxis 
              dataKey="label"
              stroke="#6b7280"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              stroke="#6b7280"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={formatCurrency}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            
            {chartType === 'area' ? (
              <>
                <Area
                  type="monotone"
                  dataKey="current"
                  stroke="#3b82f6"
                  fill="url(#colorCurrent)"
                  strokeWidth={2}
                  name="Current Period"
                />
                {showComparison && (
                  <Area
                    type="monotone"
                    dataKey="previous"
                    stroke="#6b7280"
                    fill="url(#colorPrevious)"
                    strokeWidth={2}
                    name="Previous Period"
                  />
                )}
              </>
            ) : (
              <>
                <Line
                  type="monotone"
                  dataKey="current"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: '#3b82f6', strokeWidth: 2 }}
                  name="Current Period"
                />
                {showComparison && (
                  <Line
                    type="monotone"
                    dataKey="previous"
                    stroke="#6b7280"
                    strokeWidth={2}
                    dot={{ fill: '#6b7280', strokeWidth: 2, r: 3 }}
                    activeDot={{ r: 5, stroke: '#6b7280', strokeWidth: 2 }}
                    name="Previous Period"
                    strokeDasharray="5 5"
                  />
                )}
              </>
            )}
            
            {/* Gradient definitions */}
            <defs>
              <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
              </linearGradient>
              <linearGradient id="colorPrevious" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6b7280" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#6b7280" stopOpacity={0.05}/>
              </linearGradient>
            </defs>
          </ChartComponent>
        </ResponsiveContainer>
      </div>

      {/* Summary Stats */}
      <div className="mt-6 pt-6 border-t border-border-primary">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-sm text-text-secondary">Current Total</p>
            <p className="text-lg font-semibold text-text-primary">
              {formatCurrency(data.reduce((sum, item) => sum + item.current, 0))}
            </p>
          </div>
          {showComparison && (
            <div className="text-center">
              <p className="text-sm text-text-secondary">Previous Total</p>
              <p className="text-lg font-semibold text-text-secondary">
                {formatCurrency(data.reduce((sum, item) => sum + item.previous, 0))}
              </p>
            </div>
          )}
          <div className="text-center">
            <p className="text-sm text-text-secondary">Average</p>
            <p className="text-lg font-semibold text-text-primary">
              {formatCurrency(data.reduce((sum, item) => sum + item.current, 0) / data.length)}
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-text-secondary">Data Points</p>
            <p className="text-lg font-semibold text-text-primary">{data.length}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RevenueChart
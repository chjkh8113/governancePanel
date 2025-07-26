import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { 
  ScatterChart, 
  Scatter, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ReferenceLine,
  Cell
} from 'recharts'
import { Target, Download, ZoomIn, ZoomOut } from 'lucide-react'
import { ServiceGrowthPoint } from '../../services/mockSalesData'

interface ServiceGrowthMatrixProps {
  data: ServiceGrowthPoint[]
  isLoading: boolean
}

const ServiceGrowthMatrix = ({ data, isLoading }: ServiceGrowthMatrixProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'
  const [selectedQuadrant, setSelectedQuadrant] = useState<string | null>(null)
  const [zoomLevel, setZoomLevel] = useState(1)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
      notation: 'compact'
    }).format(amount)
  }

  const formatPercentage = (percentage: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }).format(percentage) + '%'
  }

  const quadrantColors = {
    stars: '#10b981',       // green
    cashCows: '#3b82f6',    // blue
    questionMarks: '#f59e0b', // amber
    dogs: '#ef4444'         // red
  }

  const quadrantInfo = {
    stars: {
      name: t('sales.matrix.stars'),
      description: t('sales.matrix.starsDesc'),
      icon: '⭐'
    },
    cashCows: {
      name: t('sales.matrix.cashCows'),
      description: t('sales.matrix.cashCowsDesc'),
      icon: '💰'
    },
    questionMarks: {
      name: t('sales.matrix.questionMarks'),
      description: t('sales.matrix.questionMarksDesc'),
      icon: '❓'
    },
    dogs: {
      name: t('sales.matrix.dogs'),
      description: t('sales.matrix.dogsDesc'),
      icon: '🔻'
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-bg-primary p-4 rounded-lg shadow-lg border border-border-primary">
          <p className="text-sm font-semibold text-text-primary mb-2">{data.name}</p>
          <div className="space-y-1">
            <div className="flex justify-between items-center gap-4">
              <span className="text-sm text-text-secondary">{t('sales.matrix.revenue')}:</span>
              <span className="text-sm font-medium text-text-primary">{formatCurrency(data.revenue)}</span>
            </div>
            <div className="flex justify-between items-center gap-4">
              <span className="text-sm text-text-secondary">{t('sales.matrix.growth')}:</span>
              <span className={`text-sm font-medium ${
                data.growthRate >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {formatPercentage(data.growthRate)}
              </span>
            </div>
            <div className="flex justify-between items-center gap-4">
              <span className="text-sm text-text-secondary">{t('sales.matrix.customers')}:</span>
              <span className="text-sm font-medium text-text-primary">{data.customerCount}</span>
            </div>
            <div className="mt-2 pt-2 border-t border-border-primary">
              <span className="text-xs font-medium px-2 py-1 rounded-full"
                style={{ 
                  backgroundColor: `${quadrantColors[data.quadrant as keyof typeof quadrantColors]}20`,
                  color: quadrantColors[data.quadrant as keyof typeof quadrantColors]
                }}
              >
                {quadrantInfo[data.quadrant as keyof typeof quadrantInfo].icon} {quadrantInfo[data.quadrant as keyof typeof quadrantInfo].name}
              </span>
            </div>
          </div>
        </div>
      )
    }
    return null
  }

  const handleZoom = (direction: 'in' | 'out') => {
    if (direction === 'in') {
      setZoomLevel(Math.min(zoomLevel * 1.2, 3))
    } else {
      setZoomLevel(Math.max(zoomLevel * 0.8, 0.5))
    }
  }

  const exportImage = () => {
    // In a real implementation, this would export the chart as an image
    console.log('Exporting chart as image...')
  }

  if (isLoading) {
    return (
      <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-bg-tertiary rounded w-1/2 mb-6"></div>
          <div className="h-96 bg-bg-tertiary rounded"></div>
          <div className="grid grid-cols-4 gap-3 mt-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-20 bg-bg-tertiary rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // Filter data by selected quadrant
  const filteredData = selectedQuadrant 
    ? data.filter(d => d.quadrant === selectedQuadrant)
    : data

  // Calculate axis domains
  const maxRevenue = Math.max(...data.map(d => d.revenue)) * 1.2
  const maxGrowth = Math.max(...data.map(d => Math.abs(d.growthRate))) * 1.2
  const avgRevenue = 500000 // Threshold for quadrants
  const avgGrowth = 10 // 10% threshold

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4 sm:mb-6">
        <h2 className="text-lg font-semibold text-text-primary flex items-center gap-2">
          <Target className="text-interactive-primary flex-shrink-0" size={20} />
          <span className="truncate">{t('sales.matrix.title')}</span>
        </h2>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleZoom('out')}
            className="p-2 text-text-secondary hover:text-text-primary min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg hover:bg-bg-secondary transition-colors"
          >
            <ZoomOut size={16} />
          </button>
          <button
            onClick={() => handleZoom('in')}
            className="p-2 text-text-secondary hover:text-text-primary min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg hover:bg-bg-secondary transition-colors"
          >
            <ZoomIn size={16} />
          </button>
          <button
            onClick={exportImage}
            className="p-2 text-text-secondary hover:text-text-primary min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg hover:bg-bg-secondary transition-colors"
          >
            <Download size={16} />
          </button>
        </div>
      </div>

      {/* Quadrant Filter */}
      <div className="flex flex-wrap gap-2 mb-3 sm:mb-4">
        <button
          onClick={() => setSelectedQuadrant(null)}
          className={`px-3 py-2 text-sm rounded-full transition-colors min-h-[44px] flex items-center justify-center ${
            !selectedQuadrant 
              ? 'bg-bg-tertiary text-white' 
              : 'bg-bg-tertiary text-text-secondary hover:bg-bg-secondary'
          }`}
        >
          <span className="hidden sm:inline">{t('sales.matrix.allQuadrants')}</span>
          <span className="sm:hidden">All</span>
        </button>
        {Object.entries(quadrantInfo).map(([key, info]) => (
          <button
            key={key}
            onClick={() => setSelectedQuadrant(key)}
            className={`px-3 py-2 text-sm rounded-full transition-colors min-h-[44px] flex items-center justify-center ${
              selectedQuadrant === key
                ? 'text-white'
                : 'text-text-secondary hover:opacity-80'
            }`}
            style={{
              backgroundColor: selectedQuadrant === key 
                ? quadrantColors[key as keyof typeof quadrantColors]
                : `${quadrantColors[key as keyof typeof quadrantColors]}20`
            }}
          >
            <span className="flex items-center gap-1">
              <span>{info.icon}</span>
              <span className="hidden sm:inline">{info.name}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="h-64 sm:h-80 lg:h-96 relative overflow-hidden">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart
            margin={{ top: 15, right: 15, bottom: 50, left: 60 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            
            {/* Reference lines for quadrants */}
            <ReferenceLine 
              x={avgRevenue} 
              stroke="#d1d5db" 
              strokeDasharray="5 5"
              label={{ value: t('sales.matrix.avgRevenue'), position: 'top' }}
            />
            <ReferenceLine 
              y={avgGrowth} 
              stroke="#d1d5db" 
              strokeDasharray="5 5"
              label={{ value: t('sales.matrix.avgGrowth'), position: 'right' }}
            />
            
            <XAxis 
              type="number" 
              dataKey="revenue" 
              name={t('sales.matrix.revenue')}
              domain={[0, maxRevenue / zoomLevel]}
              tickFormatter={(value) => formatCurrency(value)}
              tick={{ fontSize: 10 }}
              label={{ 
                value: t('sales.matrix.revenueSize'), 
                position: 'insideBottom', 
                offset: -35,
                style: { fontSize: '12px' }
              }}
            />
            <YAxis 
              type="number" 
              dataKey="growthRate" 
              name={t('sales.matrix.growth')}
              domain={[-maxGrowth / zoomLevel, maxGrowth / zoomLevel]}
              tickFormatter={(value) => formatPercentage(value)}
              tick={{ fontSize: 10 }}
              width={50}
              label={{ 
                value: t('sales.matrix.growthRate'), 
                angle: -90, 
                position: 'insideLeft',
                style: { fontSize: '12px' }
              }}
            />
            
            <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
            
            <Scatter name="Services" data={filteredData}>
              {filteredData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={quadrantColors[entry.quadrant as keyof typeof quadrantColors]}
                />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>

        {/* Quadrant Labels - Hidden on mobile for better chart visibility */}
        <div className="hidden sm:block absolute top-6 left-16 text-xs text-text-tertiary font-medium">
          {quadrantInfo.dogs.icon} {quadrantInfo.dogs.name}
        </div>
        <div className="hidden sm:block absolute top-6 right-6 text-xs text-text-tertiary font-medium">
          {quadrantInfo.questionMarks.icon} {quadrantInfo.questionMarks.name}
        </div>
        <div className="hidden sm:block absolute bottom-12 left-16 text-xs text-text-tertiary font-medium">
          {quadrantInfo.cashCows.icon} {quadrantInfo.cashCows.name}
        </div>
        <div className="hidden sm:block absolute bottom-12 right-6 text-xs text-text-tertiary font-medium">
          {quadrantInfo.stars.icon} {quadrantInfo.stars.name}
        </div>
      </div>

      {/* Quadrant Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mt-4 sm:mt-6">
        {Object.entries(quadrantInfo).map(([key, info]) => {
          const quadrantData = data.filter(d => d.quadrant === key)
          const totalRevenue = quadrantData.reduce((sum, d) => sum + d.revenue, 0)
          const avgGrowthRate = quadrantData.length > 0 
            ? quadrantData.reduce((sum, d) => sum + d.growthRate, 0) / quadrantData.length
            : 0
          
          return (
            <div 
              key={key}
              className="p-2 sm:p-3 rounded-lg border"
              style={{
                borderColor: quadrantColors[key as keyof typeof quadrantColors],
                backgroundColor: `${quadrantColors[key as keyof typeof quadrantColors]}10`
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs sm:text-sm font-medium text-text-primary truncate">{info.name}</span>
                <span className="text-sm sm:text-lg flex-shrink-0">{info.icon}</span>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-text-secondary truncate">{t('sales.matrix.services')}:</span>
                  <span className="font-medium flex-shrink-0">{quadrantData.length}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-text-secondary truncate">{t('sales.matrix.totalRev')}:</span>
                  <span className="font-medium flex-shrink-0">{formatCurrency(totalRevenue)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-text-secondary truncate">{t('sales.matrix.avgGrowthShort')}:</span>
                  <span className={`font-medium flex-shrink-0 ${avgGrowthRate >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {formatPercentage(avgGrowthRate)}
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default ServiceGrowthMatrix
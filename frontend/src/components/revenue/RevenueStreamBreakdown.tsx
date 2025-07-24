import { useTranslation } from 'react-i18next'
import { Treemap, ResponsiveContainer, Tooltip } from 'recharts'
import { RevenueStream } from '../../services/mockTotalRevenueData'
import { ChevronRight, Download } from 'lucide-react'
import { useState } from 'react'

interface RevenueStreamBreakdownProps {
  data: RevenueStream[]
  isLoading: boolean
}

interface TreemapData {
  name: string
  value: number
  percentage: number
  growth: number
  color: string
  children?: TreemapData[]
  [key: string]: string | number | TreemapData[] | undefined // Index signature for Recharts compatibility
}

const RevenueStreamBreakdown = ({ data, isLoading }: RevenueStreamBreakdownProps) => {
  const { t, i18n } = useTranslation()
  const [selectedStream, setSelectedStream] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<'treemap' | 'list'>('treemap')

  const isRTL = i18n.dir() === 'rtl'

  // Color palette for revenue streams
  const colors = {
    recurring: '#3B82F6', // Blue
    onetime: '#10B981', // Green
    services: '#F59E0B', // Amber
    addons: '#8B5CF6' // Purple
  }

  // Convert data to treemap format
  const transformToTreemapData = (streams: RevenueStream[]): TreemapData[] => {
    if (!streams || !Array.isArray(streams)) return []
    
    return streams.map((stream) => ({
      name: isRTL ? stream.name : stream.nameEn,
      value: stream.amount,
      percentage: stream.percentage,
      growth: stream.growth,
      color: colors[stream.id as keyof typeof colors] || '#6B7280',
      children: stream.children
        ? transformToTreemapData(stream.children)
        : undefined
    }))
  }

  const treemapData = transformToTreemapData(data)

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'IRR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value)
  }

  const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ payload: TreemapData }> }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-bg-secondary p-3 rounded-lg shadow-lg border border-border-primary">
          <p className="font-semibold text-text-primary">{data.name}</p>
          <p className="text-sm text-text-secondary">
            {t('revenue.streams.amount')}: {formatCurrency(data.value)}
          </p>
          <p className="text-sm text-text-secondary">
            {t('revenue.streams.percentage')}: {data.percentage}%
          </p>
          <p className={`text-sm ${data.growth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {t('revenue.streams.growth')}: {data.growth >= 0 ? '+' : ''}{data.growth}%
          </p>
        </div>
      )
    }
    return null
  }

  const CustomTreemapContent = (props: { x: number; y: number; width: number; height: number; name: string; value: number; percentage: number; color: string }) => {
    const { x, y, width, height, name, percentage } = props
    
    // Don't render if too small
    if (width < 50 || height < 30) return null

    return (
      <g>
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          style={{
            fill: props.color,
            stroke: '#fff',
            strokeWidth: 2,
            strokeOpacity: 1
          }}
          className="cursor-pointer hover:opacity-80 transition-opacity"
          onClick={() => setSelectedStream(props.name)}
        />
        {width > 80 && height > 50 && (
          <>
            <text
              x={x + width / 2}
              y={y + height / 2 - 10}
              textAnchor="middle"
              fill="#fff"
              fontSize={14}
              fontWeight="bold"
            >
              {name}
            </text>
            <text
              x={x + width / 2}
              y={y + height / 2 + 10}
              textAnchor="middle"
              fill="#fff"
              fontSize={12}
            >
              {percentage}%
            </text>
          </>
        )}
      </g>
    )
  }

  const handleExport = () => {
    if (!data || !Array.isArray(data)) return
    
    const csvContent = [
      ['Revenue Stream', 'Amount', 'Percentage', 'Growth'],
      ...data.map(stream => [
        stream.nameEn,
        stream.amount,
        stream.percentage,
        stream.growth
      ])
    ].map(row => row.join(',')).join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'revenue-streams.csv'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  if (isLoading) {
    return (
      <div className="bg-bg-secondary p-6 rounded-lg border border-border-primary">
        <div className="h-8 bg-bg-tertiary rounded w-1/3 mb-4 animate-pulse"></div>
        <div className="h-96 bg-bg-tertiary rounded animate-pulse"></div>
      </div>
    )
  }

  return (
    <div className="bg-bg-secondary p-6 rounded-lg border border-border-primary">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-xl font-semibold text-text-primary">
            {t('revenue.streams.title')}
          </h2>
          <p className="text-sm text-text-secondary mt-1">
            {t('revenue.streams.subtitle')}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode(viewMode === 'treemap' ? 'list' : 'treemap')}
            className="px-3 py-1 text-sm bg-bg-tertiary text-text-primary rounded-lg hover:bg-bg-primary transition-colors"
          >
            {viewMode === 'treemap' ? t('revenue.streams.listView') : t('revenue.streams.treemapView')}
          </button>
          <button
            onClick={handleExport}
            className="px-3 py-1 text-sm bg-bg-tertiary text-text-primary rounded-lg hover:bg-bg-primary transition-colors flex items-center gap-1"
          >
            <Download className="w-4 h-4" />
            {t('common.export')}
          </button>
        </div>
      </div>

      {viewMode === 'treemap' ? (
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <Treemap
              data={treemapData}
              dataKey="value"
              aspectRatio={4 / 3}
              stroke="#fff"
              fill="#8884d8"
            >
              <Tooltip content={<CustomTooltip />} />
            </Treemap>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="space-y-3">
          {data && Array.isArray(data) && data.map((stream) => (
            <div key={stream.id} className="border border-border-primary rounded-lg overflow-hidden">
              <div
                className="p-4 bg-bg-primary hover:bg-bg-tertiary transition-colors cursor-pointer"
                onClick={() => setSelectedStream(selectedStream === stream.id ? null : stream.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-4 h-4 rounded"
                      style={{ backgroundColor: colors[stream.id as keyof typeof colors] || '#6B7280' }}
                    />
                    <div>
                      <h3 className="font-semibold text-text-primary">
                        {isRTL ? stream.name : stream.nameEn}
                      </h3>
                      <p className="text-sm text-text-secondary">
                        {formatCurrency(stream.amount)} ({stream.percentage}%)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className={`text-sm font-medium ${stream.growth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {stream.growth >= 0 ? '+' : ''}{stream.growth}%
                    </div>
                    {stream.children && (
                      <ChevronRight
                        className={`w-5 h-5 text-text-secondary transition-transform ${
                          selectedStream === stream.id ? 'rotate-90' : ''
                        }`}
                      />
                    )}
                  </div>
                </div>
              </div>
              
              {selectedStream === stream.id && stream.children && (
                <div className="bg-bg-secondary p-4 space-y-2">
                  {stream.children && Array.isArray(stream.children) && stream.children.map((child) => (
                    <div key={child.id} className="flex items-center justify-between py-2">
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full bg-bg-tertiary" />
                        <span className="text-sm text-text-primary">
                          {isRTL ? child.name : child.nameEn}
                        </span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-text-secondary">
                          {formatCurrency(child.amount)} ({child.percentage}%)
                        </span>
                        <span className={`text-sm ${child.growth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {child.growth >= 0 ? '+' : ''}{child.growth}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        <div className="text-center">
          <p className="text-sm text-text-secondary">{t('revenue.streams.totalStreams')}</p>
          <p className="text-lg font-semibold text-text-primary">{data?.length || 0}</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-text-secondary">{t('revenue.streams.recurringRatio')}</p>
          <p className="text-lg font-semibold text-text-primary">
            {data?.find(s => s.id === 'recurring')?.percentage || 0}%
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm text-text-secondary">{t('revenue.streams.growingStreams')}</p>
          <p className="text-lg font-semibold text-green-600">
            {data?.filter(s => s.growth > 0).length || 0}
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm text-text-secondary">{t('revenue.streams.decliningStreams')}</p>
          <p className="text-lg font-semibold text-red-600">
            {data?.filter(s => s.growth < 0).length || 0}
          </p>
        </div>
      </div>
    </div>
  )
}

export default RevenueStreamBreakdown
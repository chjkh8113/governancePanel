import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Map, Download, TrendingUp, TrendingDown, MapPin, BarChart3 } from 'lucide-react'
import { GeographicRevenue } from '../../services/mockTotalRevenueData'

interface GeographicRevenueDistributionProps {
  data: GeographicRevenue[]
  isLoading: boolean
}

const GeographicRevenueDistribution = ({ data, isLoading }: GeographicRevenueDistributionProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map')

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
      notation: amount >= 1000000 ? 'compact' : 'standard'
    }).format(amount)
  }

  const formatPercentage = (value: number) => {
    const formatted = new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'percent',
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }).format(value / 100)
    return formatted
  }

  const formatGrowth = (value: number) => {
    const formatted = new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }).format(Math.abs(value))
    
    return `${value >= 0 ? '+' : '-'}${formatted}%`
  }

  const totalRevenue = data.reduce((sum, region) => sum + region.revenue, 0)

  const getColorIntensity = (revenue: number) => {
    const maxRevenue = Math.max(...data.map(r => r.revenue))
    const intensity = revenue / maxRevenue
    
    if (intensity >= 0.8) return 'bg-blue-600 hover:bg-blue-700'
    if (intensity >= 0.6) return 'bg-blue-500 hover:bg-blue-600'
    if (intensity >= 0.4) return 'bg-blue-400 hover:bg-blue-500'
    if (intensity >= 0.2) return 'bg-blue-300 hover:bg-blue-400'
    return 'bg-blue-200 hover:bg-blue-300'
  }

  const selectedRegionData = selectedRegion ? data.find(r => r.provinceName === selectedRegion) : null

  const exportData = () => {
    console.log('Exporting geographic data...', data)
  }

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-6"></div>
          <div className="h-96 bg-gray-200 dark:bg-gray-700 rounded"></div>
        </div>
      </div>
    )
  }

  // Simulated Iran provinces map data
  const provinces = [
    { id: 'tehran', name: t('totalRevenue.geographic.provinces.tehran'), x: 50, y: 35, size: 8 },
    { id: 'isfahan', name: t('totalRevenue.geographic.provinces.isfahan'), x: 52, y: 55, size: 7 },
    { id: 'fars', name: t('totalRevenue.geographic.provinces.fars'), x: 53, y: 75, size: 7 },
    { id: 'khorasan-razavi', name: t('totalRevenue.geographic.provinces.khorasanRazavi'), x: 75, y: 35, size: 8 },
    { id: 'khuzestan', name: t('totalRevenue.geographic.provinces.khuzestan'), x: 40, y: 70, size: 6 },
    { id: 'azerbaijan-east', name: t('totalRevenue.geographic.provinces.azerbaijanEast'), x: 35, y: 20, size: 6 },
    { id: 'mazandaran', name: t('totalRevenue.geographic.provinces.mazandaran'), x: 52, y: 25, size: 5 },
    { id: 'gilan', name: t('totalRevenue.geographic.provinces.gilan'), x: 45, y: 22, size: 5 },
    { id: 'kerman', name: t('totalRevenue.geographic.provinces.kerman'), x: 70, y: 70, size: 6 },
    { id: 'yazd', name: t('totalRevenue.geographic.provinces.yazd'), x: 65, y: 60, size: 5 }
  ]

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
          <Map className="text-blue-600 dark:text-blue-400" size={20} />
          {t('totalRevenue.geographic.title')}
        </h3>

        <div className="flex items-center gap-2">
          {/* View Mode Toggle */}
          <div className="flex rounded-lg overflow-hidden border border-gray-300 dark:border-gray-600">
            <button
              onClick={() => setViewMode('map')}
              className={`px-3 py-1.5 text-sm font-medium transition-colors ${
                viewMode === 'map'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600'
              }`}
            >
              <Map size={14} className="inline" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 text-sm font-medium transition-colors ${
                viewMode === 'list'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600'
              }`}
            >
              <BarChart3 size={14} className="inline" />
            </button>
          </div>

          <button
            onClick={exportData}
            className="px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 flex items-center gap-1"
          >
            <Download size={14} />
            {t('common.export')}
          </button>
        </div>
      </div>

      {viewMode === 'map' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map */}
          <div className="lg:col-span-2">
            <div className="relative bg-gray-50 dark:bg-gray-900 rounded-lg p-4 h-[400px]">
              {/* Simple SVG Map Representation */}
              <svg viewBox="0 0 100 100" className="w-full h-full">
                {provinces.map(province => {
                  const regionData = data.find(r => r.provinceName.toLowerCase().includes(province.id))
                  const color = regionData ? getColorIntensity(regionData.revenue) : 'bg-gray-300'
                  
                  return (
                    <g key={province.id}>
                      <circle
                        cx={province.x}
                        cy={province.y}
                        r={province.size}
                        className={`${color} cursor-pointer transition-all duration-200 ${
                          selectedRegion === regionData?.provinceName ? 'stroke-yellow-500 stroke-2' : ''
                        }`}
                        onClick={() => setSelectedRegion(regionData?.provinceName || null)}
                        fill="currentColor"
                      />
                      <text
                        x={province.x}
                        y={province.y + province.size + 3}
                        textAnchor="middle"
                        className="text-xs fill-gray-700 dark:fill-gray-300"
                        style={{ fontSize: '3px' }}
                      >
                        {province.name}
                      </text>
                    </g>
                  )
                })}
              </svg>

              {/* Legend */}
              <div className="absolute bottom-4 left-4 bg-white dark:bg-gray-800 rounded-lg p-3 shadow-lg">
                <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('totalRevenue.geographic.legend')}
                </p>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-600 rounded"></div>
                    <span className="text-xs text-gray-600 dark:text-gray-400">{t('totalRevenue.geographic.high')}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-400 rounded"></div>
                    <span className="text-xs text-gray-600 dark:text-gray-400">{t('totalRevenue.geographic.medium')}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-200 rounded"></div>
                    <span className="text-xs text-gray-600 dark:text-gray-400">{t('totalRevenue.geographic.low')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Selected Region Details */}
          <div>
            {selectedRegionData ? (
              <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 h-[400px]">
                <h4 className="text-base font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <MapPin size={16} />
                  {selectedRegionData.provinceName}
                </h4>

                <div className="space-y-4">
                  {/* Revenue */}
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {t('totalRevenue.geographic.revenue')}
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {formatCurrency(selectedRegionData.revenue)}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">
                      {formatPercentage((selectedRegionData.revenue / totalRevenue) * 100)} {t('totalRevenue.geographic.ofTotal')}
                    </p>
                  </div>

                  {/* Growth */}
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {t('totalRevenue.geographic.growth')}
                    </p>
                    <p className={`text-xl font-semibold flex items-center gap-1 ${
                      selectedRegionData.growthRate >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {selectedRegionData.growthRate >= 0 ? (
                        <TrendingUp size={16} />
                      ) : (
                        <TrendingDown size={16} />
                      )}
                      {formatGrowth(selectedRegionData.growthRate)}
                    </p>
                  </div>

                  {/* Customers */}
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {t('totalRevenue.geographic.customers')}
                    </p>
                    <p className="text-xl font-semibold text-gray-900 dark:text-white">
                      {new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US').format(selectedRegionData.customerCount)}
                    </p>
                  </div>

                  {/* Market Penetration */}
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      {t('totalRevenue.geographic.penetration')}
                    </p>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${selectedRegionData.marketShare}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                      {formatPercentage(selectedRegionData.marketShare / 100)}
                    </p>
                  </div>

                  {/* Top Cities */}
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      {t('totalRevenue.geographic.topCities')}
                    </p>
                    <div className="space-y-1">
                      {selectedRegionData.cities.slice(0, 3).map((city, index) => (
                        <div key={city.name} className="flex justify-between items-center">
                          <span className="text-sm text-gray-700 dark:text-gray-300">
                            {index + 1}. {city.name}
                          </span>
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            {formatCurrency(city.revenue)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 h-[400px] flex items-center justify-center">
                <p className="text-gray-500 dark:text-gray-400 text-center">
                  {t('totalRevenue.geographic.selectRegion')}
                </p>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* List View */
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300">
                  {t('totalRevenue.geographic.region')}
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-700 dark:text-gray-300">
                  {t('totalRevenue.geographic.revenue')}
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-700 dark:text-gray-300">
                  {t('totalRevenue.geographic.share')}
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-700 dark:text-gray-300">
                  {t('totalRevenue.geographic.growth')}
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-700 dark:text-gray-300">
                  {t('totalRevenue.geographic.customers')}
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-700 dark:text-gray-300">
                  {t('totalRevenue.geographic.penetration')}
                </th>
              </tr>
            </thead>
            <tbody>
              {data.map((region, index) => (
                <tr 
                  key={region.provinceName}
                  className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer"
                  onClick={() => setSelectedRegion(region.provinceName)}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {index + 1}. {region.provinceName}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      {formatCurrency(region.revenue)}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {formatPercentage((region.revenue / totalRevenue) * 100)}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <p className={`text-sm font-medium flex items-center justify-end gap-1 ${
                      region.growthRate >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {region.growthRate >= 0 ? (
                        <TrendingUp size={14} />
                      ) : (
                        <TrendingDown size={14} />
                      )}
                      {formatGrowth(region.growthRate)}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US').format(region.customerCount)}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-16 bg-gray-200 dark:bg-gray-600 rounded-full h-1.5">
                        <div
                          className="bg-blue-600 h-1.5 rounded-full"
                          style={{ width: `${region.marketShare}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-600 dark:text-gray-400 w-10 text-right">
                        {region.marketShare}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default GeographicRevenueDistribution
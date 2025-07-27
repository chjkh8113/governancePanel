import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '../../hooks/useLanguage'
import { useTheme } from '../../hooks/useTheme'
import { DataCenter } from '../../data/mockInfrastructureData'
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

// Fix for default markers in react-leaflet
// eslint-disable-next-line @typescript-eslint/no-explicit-any
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

interface DataCenterOverviewProps {
  dataCenters: DataCenter[]
}

const DataCenterOverview = ({ dataCenters }: DataCenterOverviewProps) => {
  const { t } = useTranslation('common')
  const { currentLanguage } = useLanguage()
  const { theme } = useTheme()
  const [selectedDC, setSelectedDC] = useState<DataCenter | null>(null)
  const [connections, setConnections] = useState<any[]>([])
  const isRTL = currentLanguage === 'fa'

  // Create custom icons based on status
  const getMarkerIcon = (status: string) => {
    const color = status === 'operational' ? '#10b981' : status === 'warning' ? '#f59e0b' : '#ef4444'
    return L.divIcon({
      className: 'custom-div-icon',
      html: `<div style="background-color: ${color}; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
      iconSize: [20, 20],
      iconAnchor: [10, 10]
    })
  }

  // Generate connections between data centers
  useEffect(() => {
    if (dataCenters.length > 1) {
      const newConnections = []
      for (let i = 0; i < dataCenters.length - 1; i++) {
        newConnections.push({
          from: [dataCenters[i].coordinates.lat, dataCenters[i].coordinates.lng],
          to: [dataCenters[i + 1].coordinates.lat, dataCenters[i + 1].coordinates.lng],
          status: 'active'
        })
      }
      setConnections(newConnections)
    }
  }, [dataCenters])

  const calculateTotalMetrics = () => {
    return dataCenters.reduce((acc, dc) => ({
      totalRacks: acc.totalRacks + dc.capacity.totalRacks,
      usedRacks: acc.usedRacks + dc.capacity.usedRacks,
      totalPower: acc.totalPower + dc.capacity.powerCapacity,
      usedPower: acc.usedPower + dc.capacity.powerUsage,
      totalBandwidth: acc.totalBandwidth + dc.network.bandwidth,
      avgPUE: acc.avgPUE + dc.power.pue / dataCenters.length
    }), {
      totalRacks: 0,
      usedRacks: 0,
      totalPower: 0,
      usedPower: 0,
      totalBandwidth: 0,
      avgPUE: 0
    })
  }

  const metrics = calculateTotalMetrics()

  return (
    <div className={`space-y-6 ${isRTL ? 'dir-rtl' : ''}`}>
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {t('infrastructure.overview.totalDataCenters')}
              </p>
              <p className="text-2xl font-bold mt-1">{dataCenters.length}</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-full">
              <svg className="w-8 h-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
              <span className="text-sm">{dataCenters.filter(dc => dc.status === 'operational').length} {t('infrastructure.overview.operational')}</span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
              <span className="text-sm">{dataCenters.filter(dc => dc.status === 'warning').length} {t('infrastructure.overview.warning')}</span>
            </div>
          </div>
        </div>

        <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {t('infrastructure.overview.rackUtilization')}
              </p>
              <p className="text-2xl font-bold mt-1">
                {((metrics.usedRacks / metrics.totalRacks) * 100).toFixed(1)}%
              </p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-full">
              <svg className="w-8 h-8 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
              </svg>
            </div>
          </div>
          <div className="mt-4">
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full"
                style={{ width: `${(metrics.usedRacks / metrics.totalRacks) * 100}%` }}
              ></div>
            </div>
            <p className="text-sm mt-2">
              {metrics.usedRacks} / {metrics.totalRacks} {t('infrastructure.overview.racks')}
            </p>
          </div>
        </div>

        <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {t('infrastructure.overview.powerUsage')}
              </p>
              <p className="text-2xl font-bold mt-1">
                {metrics.usedPower.toLocaleString()} kW
              </p>
            </div>
            <div className="p-3 bg-yellow-100 dark:bg-yellow-900 rounded-full">
              <svg className="w-8 h-8 text-yellow-600 dark:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>
          <div className="mt-4">
            <p className="text-sm">
              {t('infrastructure.overview.avgPUE')}: {metrics.avgPUE.toFixed(2)}
            </p>
            <p className="text-sm mt-1">
              {t('infrastructure.overview.capacity')}: {metrics.totalPower.toLocaleString()} kW
            </p>
          </div>
        </div>

        <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {t('infrastructure.overview.networkBandwidth')}
              </p>
              <p className="text-2xl font-bold mt-1">
                {metrics.totalBandwidth} Gbps
              </p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-full">
              <svg className="w-8 h-8 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
              </svg>
            </div>
          </div>
          <div className="mt-4">
            <p className="text-sm">
              {t('infrastructure.overview.avgLatency')}: {(dataCenters.reduce((acc, dc) => acc + dc.network.latency, 0) / dataCenters.length).toFixed(1)} ms
            </p>
            <p className="text-sm mt-1">
              {t('infrastructure.overview.connections')}: {dataCenters.reduce((acc, dc) => acc + dc.network.connections, 0).toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Map View */}
      <div className={`rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow-lg p-6`}>
        <h3 className="text-xl font-semibold mb-4">{t('infrastructure.overview.locationMap')}</h3>
        <div style={{ height: '500px', position: 'relative' }}>
          <MapContainer
            center={[33.0, 54.0]}
            zoom={5}
            style={{ height: '100%', width: '100%', borderRadius: '0.5rem' }}
          >
            <TileLayer
              url={theme === 'dark' 
                ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
                : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
              }
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            
            {/* Connection lines */}
            {connections.map((conn, idx) => (
              <Polyline
                key={idx}
                positions={[conn.from, conn.to]}
                color="#3b82f6"
                weight={2}
                opacity={0.6}
                dashArray="10, 10"
              />
            ))}
            
            {/* Data center markers */}
            {dataCenters.map((dc) => (
              <Marker
                key={dc.id}
                position={[dc.coordinates.lat, dc.coordinates.lng]}
                icon={getMarkerIcon(dc.status)}
                eventHandlers={{
                  click: () => setSelectedDC(dc)
                }}
              >
                <Popup>
                  <div className="p-2">
                    <h4 className="font-bold">{dc.name}</h4>
                    <p className="text-sm">{dc.location}</p>
                    <div className="mt-2 space-y-1">
                      <p className="text-sm">
                        <span className="font-semibold">{t('infrastructure.overview.status')}:</span>{' '}
                        <span className={`px-2 py-1 rounded text-xs ${
                          dc.status === 'operational' ? 'bg-green-100 text-green-800' :
                          dc.status === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {t(`infrastructure.status.${dc.status}`)}
                        </span>
                      </p>
                      <p className="text-sm">
                        <span className="font-semibold">{t('infrastructure.overview.racks')}:</span> {dc.capacity.usedRacks}/{dc.capacity.totalRacks}
                      </p>
                      <p className="text-sm">
                        <span className="font-semibold">{t('infrastructure.overview.power')}:</span> {dc.capacity.powerUsage}/{dc.capacity.powerCapacity} kW
                      </p>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>

      {/* Selected Data Center Details */}
      {selectedDC && (
        <div className={`rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow-lg p-6`}>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold">{selectedDC.name} - {t('infrastructure.overview.details')}</h3>
            <button
              onClick={() => setSelectedDC(null)}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold mb-3">{t('infrastructure.overview.capacityInfo')}</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">{t('infrastructure.overview.rackUtilization')}</span>
                  <span className="font-semibold">{((selectedDC.capacity.usedRacks / selectedDC.capacity.totalRacks) * 100).toFixed(1)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">{t('infrastructure.overview.serverCount')}</span>
                  <span className="font-semibold">{selectedDC.capacity.activeServers.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">{t('infrastructure.overview.powerUtilization')}</span>
                  <span className="font-semibold">{((selectedDC.capacity.powerUsage / selectedDC.capacity.powerCapacity) * 100).toFixed(1)}%</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3">{t('infrastructure.overview.environmentalInfo')}</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">{t('infrastructure.overview.temperature')}</span>
                  <span className="font-semibold">{selectedDC.environmental.temperature}°C</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">{t('infrastructure.overview.humidity')}</span>
                  <span className="font-semibold">{selectedDC.environmental.humidity}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">{t('infrastructure.overview.pue')}</span>
                  <span className="font-semibold">{selectedDC.power.pue}</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3">{t('infrastructure.overview.networkInfo')}</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">{t('infrastructure.overview.bandwidth')}</span>
                  <span className="font-semibold">{selectedDC.network.bandwidth} Gbps</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">{t('infrastructure.overview.utilization')}</span>
                  <span className="font-semibold">{selectedDC.network.utilization}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">{t('infrastructure.overview.latency')}</span>
                  <span className="font-semibold">{selectedDC.network.latency} ms</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default DataCenterOverview
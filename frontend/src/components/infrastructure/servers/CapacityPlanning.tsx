import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { useLanguage } from '../../../hooks/useLanguage'
import { Server, DetailedCapacityProjection, generateCapacityProjections } from '../../../data/mockServerData'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

interface Props {
  servers: Server[]
}

const CapacityPlanning = ({ servers }: Props) => {
  const { t } = useTranslation('common')
  const { theme } = useTheme()
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'
  
  const [projections, setProjections] = useState<DetailedCapacityProjection[]>([])
  const [selectedResource, setSelectedResource] = useState<DetailedCapacityProjection['resource']>('cpu')
  const [selectedServer, setSelectedServer] = useState<string>('all')

  useEffect(() => {
    const capacityProjections = generateCapacityProjections(servers)
    setProjections(capacityProjections)
  }, [servers])

  const getResourceColor = (resource: string) => {
    const colors = {
      cpu: 'rgb(59, 130, 246)',
      memory: 'rgb(34, 197, 94)',
      storage: 'rgb(168, 85, 247)',
      network: 'rgb(251, 191, 36)',
      power: 'rgb(239, 68, 68)'
    }
    return colors[resource as keyof typeof colors] || 'rgb(107, 114, 128)'
  }

  const getUsageColor = (usage: number) => {
    if (usage >= 80) return 'text-red-600 dark:text-red-400'
    if (usage >= 60) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-green-600 dark:text-green-400'
  }

  const filteredProjections = projections.filter(p => {
    if (selectedServer !== 'all' && p.serverId !== selectedServer) return false
    if (p.resource !== selectedResource) return false
    return true
  })

  // Generate projection chart data
  const generateProjectionChart = () => {
    const serverProjections = selectedServer === 'all' 
      ? projections.filter(p => p.resource === selectedResource)
      : projections.filter(p => p.resource === selectedResource && p.serverId === selectedServer)

    const aggregatedData = selectedServer === 'all' ? {
      current: serverProjections.reduce((sum, p) => sum + p.currentUsage, 0) / serverProjections.length,
      oneMonth: serverProjections.reduce((sum, p) => sum + p.projectedUsage.oneMonth, 0) / serverProjections.length,
      threeMonths: serverProjections.reduce((sum, p) => sum + p.projectedUsage.threeMonths, 0) / serverProjections.length,
      sixMonths: serverProjections.reduce((sum, p) => sum + p.projectedUsage.sixMonths, 0) / serverProjections.length,
      oneYear: serverProjections.reduce((sum, p) => sum + p.projectedUsage.oneYear, 0) / serverProjections.length
    } : {
      current: serverProjections[0]?.currentUsage || 0,
      oneMonth: serverProjections[0]?.projectedUsage.oneMonth || 0,
      threeMonths: serverProjections[0]?.projectedUsage.threeMonths || 0,
      sixMonths: serverProjections[0]?.projectedUsage.sixMonths || 0,
      oneYear: serverProjections[0]?.projectedUsage.oneYear || 0
    }

    return {
      labels: [
        t('common.now'),
        `1 ${t('common.month')}`,
        `3 ${t('common.months')}`,
        `6 ${t('common.months')}`,
        `1 ${t('common.year')}`
      ],
      datasets: [{
        label: t(`infrastructure.servers.capacity.${selectedResource}`),
        data: [
          aggregatedData.current,
          aggregatedData.oneMonth,
          aggregatedData.threeMonths,
          aggregatedData.sixMonths,
          aggregatedData.oneYear
        ],
        borderColor: getResourceColor(selectedResource),
        backgroundColor: getResourceColor(selectedResource) + '20',
        tension: 0.4,
        fill: true
      }]
    }
  }

  const chartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            return `${context.dataset.label}: ${context.parsed.y.toFixed(1)}%`
          }
        }
      }
    },
    scales: {
      x: {
        ticks: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' }
        },
        grid: {
          color: theme === 'dark' ? '#374151' : '#e5e7eb'
        }
      },
      y: {
        min: 0,
        max: 100,
        ticks: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' },
          callback: (value) => `${value}%`
        },
        grid: {
          color: theme === 'dark' ? '#374151' : '#e5e7eb'
        }
      }
    }
  }

  // Calculate summary metrics
  const calculateSummaryMetrics = () => {
    const criticalServers = servers.filter(server => {
      const serverProjections = projections.filter(p => p.serverId === server.id)
      return serverProjections.some(p => p.projectedUsage.threeMonths >= 90)
    }).length

    const warningServers = servers.filter(server => {
      const serverProjections = projections.filter(p => p.serverId === server.id)
      return serverProjections.some(p => p.projectedUsage.sixMonths >= 80)
    }).length

    const avgGrowthRate = projections.reduce((sum, p) => sum + p.growthRate, 0) / projections.length

    return { criticalServers, warningServers, avgGrowthRate }
  }

  const metrics = calculateSummaryMetrics()

  return (
    <div className={`space-y-6 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Capacity Planning Overview */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.servers.capacity.overview')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.capacity.criticalIn3Months')}
            </h4>
            <p className={`text-2xl font-bold text-red-600`}>
              {metrics.criticalServers}
            </p>
            <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('infrastructure.servers.capacity.servers')}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.capacity.warningIn6Months')}
            </h4>
            <p className={`text-2xl font-bold text-yellow-600`}>
              {metrics.warningServers}
            </p>
            <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('infrastructure.servers.capacity.servers')}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.capacity.avgGrowthRate')}
            </h4>
            <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {metrics.avgGrowthRate.toFixed(1)}%
            </p>
            <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('common.perMonth')}
            </p>
          </div>
        </div>
      </div>

      {/* Resource Selection and Projection Chart */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.servers.capacity.projections')}
          </h3>
          <div className="flex gap-2">
            <select
              value={selectedServer}
              onChange={(e) => setSelectedServer(e.target.value)}
              className={`px-4 py-2 rounded-lg border ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            >
              <option value="all">{t('infrastructure.servers.capacity.allServers')}</option>
              {servers.map(server => (
                <option key={server.id} value={server.id}>
                  {server.hostname}
                </option>
              ))}
            </select>
            <select
              value={selectedResource}
              onChange={(e) => setSelectedResource(e.target.value as DetailedCapacityProjection['resource'])}
              className={`px-4 py-2 rounded-lg border ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            >
              <option value="cpu">{t('infrastructure.servers.capacity.cpu')}</option>
              <option value="memory">{t('infrastructure.servers.capacity.memory')}</option>
              <option value="storage">{t('infrastructure.servers.capacity.storage')}</option>
              <option value="network">{t('infrastructure.servers.capacity.network')}</option>
              <option value="power">{t('infrastructure.servers.capacity.power')}</option>
            </select>
          </div>
        </div>
        <div className="h-64">
          <Line data={generateProjectionChart()} options={chartOptions} />
        </div>
      </div>

      {/* Detailed Projections Table */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.servers.capacity.detailedProjections')}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.capacity.server')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.capacity.resource')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.capacity.current')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.capacity.3months')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.capacity.6months')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.capacity.1year')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.capacity.saturationDate')}
                </th>
              </tr>
            </thead>
            <tbody>
              {projections
                .filter(p => selectedServer === 'all' || p.serverId === selectedServer)
                .map((projection) => {
                  const server = servers.find(s => s.id === projection.serverId)
                  return (
                    <tr key={`${projection.serverId}-${projection.resource}`} 
                        className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                      <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                        {server?.hostname || 'Unknown'}
                      </td>
                      <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                        <span className={`font-medium`} style={{ color: getResourceColor(projection.resource) }}>
                          {t(`infrastructure.servers.capacity.${projection.resource}`)}
                        </span>
                      </td>
                      <td className={`px-4 py-3 text-sm font-medium ${getUsageColor(projection.currentUsage)}`}>
                        {projection.currentUsage.toFixed(1)}%
                      </td>
                      <td className={`px-4 py-3 text-sm font-medium ${getUsageColor(projection.projectedUsage.threeMonths)}`}>
                        {projection.projectedUsage.threeMonths.toFixed(1)}%
                      </td>
                      <td className={`px-4 py-3 text-sm font-medium ${getUsageColor(projection.projectedUsage.sixMonths)}`}>
                        {projection.projectedUsage.sixMonths.toFixed(1)}%
                      </td>
                      <td className={`px-4 py-3 text-sm font-medium ${getUsageColor(projection.projectedUsage.oneYear)}`}>
                        {projection.projectedUsage.oneYear.toFixed(1)}%
                      </td>
                      <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                        {projection.saturationDate ? new Date(projection.saturationDate).toLocaleDateString() : '-'}
                      </td>
                    </tr>
                  )
                })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recommendations */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.servers.capacity.recommendations')}
        </h3>
        <div className="space-y-3">
          {Array.from(new Set(filteredProjections.flatMap(p => p.recommendations))).map((recommendation, index) => (
            <div key={index} className={`p-3 rounded-lg flex items-start gap-3 ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <span className="text-lg">💡</span>
              <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {recommendation}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CapacityPlanning
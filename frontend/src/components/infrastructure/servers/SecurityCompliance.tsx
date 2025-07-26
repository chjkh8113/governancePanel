import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { useLanguage } from '../../../hooks/useLanguage'
import { Server } from '../../../data/mockServerData'
import { Doughnut, Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions
} from 'chart.js'

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

interface Props {
  servers: Server[]
}

const SecurityCompliance = ({ servers }: Props) => {
  const { t } = useTranslation('common')
  const { theme } = useTheme()
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'
  
  const [selectedServer, setSelectedServer] = useState<Server | null>(servers[0] || null)
  const [showPatchDetails, setShowPatchDetails] = useState(false)
  const [showVulnerabilities, setShowVulnerabilities] = useState(false)

  const getComplianceColor = (score: number) => {
    if (score >= 90) return { color: 'text-green-600 dark:text-green-400', bg: 'bg-green-100 dark:bg-green-900/20' }
    if (score >= 70) return { color: 'text-yellow-600 dark:text-yellow-400', bg: 'bg-yellow-100 dark:bg-yellow-900/20' }
    return { color: 'text-red-600 dark:text-red-400', bg: 'bg-red-100 dark:bg-red-900/20' }
  }

  const getAntivirusStatusColor = (status: string) => {
    switch (status) {
      case 'active': return { color: 'text-green-600 dark:text-green-400', bg: 'bg-green-100 dark:bg-green-900/20' }
      case 'outdated': return { color: 'text-yellow-600 dark:text-yellow-400', bg: 'bg-yellow-100 dark:bg-yellow-900/20' }
      case 'inactive': return { color: 'text-red-600 dark:text-red-400', bg: 'bg-red-100 dark:bg-red-900/20' }
      default: return { color: 'text-gray-600 dark:text-gray-400', bg: 'bg-gray-100 dark:bg-gray-900/20' }
    }
  }

  // Calculate overall security metrics
  const calculateSecurityMetrics = () => {
    const totalServers = servers.length
    const avgComplianceScore = servers.reduce((sum, s) => sum + s.security.complianceScore, 0) / totalServers
    const totalVulnerabilities = servers.reduce((sum, s) => sum + s.security.vulnerabilities, 0)
    const serversWithFirewall = servers.filter(s => s.security.firewallEnabled).length
    const serversWithActiveAV = servers.filter(s => s.security.antivirusStatus === 'active').length
    const patchedServers = servers.filter(s => {
      const patchDate = new Date(s.security.lastPatchDate)
      const thirtyDaysAgo = new Date()
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
      return patchDate >= thirtyDaysAgo
    }).length
    
    return {
      avgComplianceScore,
      totalVulnerabilities,
      serversWithFirewall,
      serversWithActiveAV,
      patchedServers,
      totalServers
    }
  }

  const metrics = calculateSecurityMetrics()

  // Compliance score distribution
  const complianceData = {
    labels: [
      t('infrastructure.servers.security.excellent'),
      t('infrastructure.servers.security.good'),
      t('infrastructure.servers.security.needsImprovement')
    ],
    datasets: [{
      data: [
        servers.filter(s => s.security.complianceScore >= 90).length,
        servers.filter(s => s.security.complianceScore >= 70 && s.security.complianceScore < 90).length,
        servers.filter(s => s.security.complianceScore < 70).length
      ],
      backgroundColor: [
        'rgba(34, 197, 94, 0.8)',
        'rgba(251, 191, 36, 0.8)',
        'rgba(239, 68, 68, 0.8)'
      ],
      borderWidth: 0
    }]
  }

  // Vulnerability distribution by server
  const vulnerabilityData = {
    labels: servers.map(s => s.hostname),
    datasets: [{
      label: t('infrastructure.servers.security.vulnerabilities'),
      data: servers.map(s => s.security.vulnerabilities),
      backgroundColor: servers.map(s => 
        s.security.vulnerabilities === 0 ? 'rgba(34, 197, 94, 0.8)' :
        s.security.vulnerabilities <= 3 ? 'rgba(251, 191, 36, 0.8)' :
        'rgba(239, 68, 68, 0.8)'
      ),
      borderWidth: 0
    }]
  }

  const chartOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' }
        }
      }
    }
  }

  const barOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      x: {
        ticks: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' }
        },
        grid: {
          display: false
        }
      },
      y: {
        ticks: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' }
        },
        grid: {
          color: theme === 'dark' ? '#374151' : '#e5e7eb'
        }
      }
    }
  }

  return (
    <div className={`space-y-6 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Security Overview */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.servers.security.overview')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.security.avgCompliance')}
            </h4>
            <p className={`text-2xl font-bold ${getComplianceColor(metrics.avgComplianceScore).color}`}>
              {metrics.avgComplianceScore.toFixed(1)}%
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.security.totalVulnerabilities')}
            </h4>
            <p className={`text-2xl font-bold ${metrics.totalVulnerabilities > 0 ? 'text-red-600' : 'text-green-600'}`}>
              {metrics.totalVulnerabilities}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.security.firewallEnabled')}
            </h4>
            <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {metrics.serversWithFirewall}/{metrics.totalServers}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.security.antivirusActive')}
            </h4>
            <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {metrics.serversWithActiveAV}/{metrics.totalServers}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.security.recentlyPatched')}
            </h4>
            <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {metrics.patchedServers}/{metrics.totalServers}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <button
              onClick={() => setShowVulnerabilities(true)}
              className={`w-full px-4 py-2 rounded-lg ${
                theme === 'dark'
                  ? 'bg-red-600 hover:bg-red-700 text-white'
                  : 'bg-red-500 hover:bg-red-600 text-white'
              } transition-colors`}
            >
              {t('infrastructure.servers.security.scanAll')}
            </button>
          </div>
        </div>
      </div>

      {/* Server Security Details */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.servers.security.serverDetails')}
          </h3>
          <select
            value={selectedServer?.id || ''}
            onChange={(e) => {
              const server = servers.find(s => s.id === e.target.value)
              setSelectedServer(server || null)
            }}
            className={`px-4 py-2 rounded-lg border ${
              theme === 'dark' 
                ? 'bg-gray-700 border-gray-600 text-white' 
                : 'bg-white border-gray-300 text-gray-900'
            } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
          >
            {servers.map(server => (
              <option key={server.id} value={server.id}>
                {server.hostname} - {server.ipAddress}
              </option>
            ))}
          </select>
        </div>

        {selectedServer && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.servers.security.complianceScore')}
              </h4>
              <p className={`text-2xl font-bold ${getComplianceColor(selectedServer.security.complianceScore).color}`}>
                {selectedServer.security.complianceScore}%
              </p>
            </div>
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.servers.security.lastPatch')}
              </h4>
              <p className={`text-sm ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {new Date(selectedServer.security.lastPatchDate).toLocaleDateString()}
              </p>
              <button
                onClick={() => setShowPatchDetails(true)}
                className={`mt-2 text-sm ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'} hover:underline`}
              >
                {t('infrastructure.servers.security.viewDetails')}
              </button>
            </div>
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.servers.security.firewall')}
              </h4>
              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                selectedServer.security.firewallEnabled
                  ? 'bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400'
                  : 'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400'
              }`}>
                {selectedServer.security.firewallEnabled ? t('common.enabled') : t('common.disabled')}
              </span>
            </div>
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.servers.security.antivirus')}
              </h4>
              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                getAntivirusStatusColor(selectedServer.security.antivirusStatus).bg
              } ${getAntivirusStatusColor(selectedServer.security.antivirusStatus).color}`}>
                {t(`infrastructure.servers.security.av.${selectedServer.security.antivirusStatus}`)}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Compliance Distribution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.servers.security.complianceDistribution')}
          </h3>
          <div className="h-64">
            <Doughnut data={complianceData} options={chartOptions} />
          </div>
        </div>

        <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.servers.security.vulnerabilityDistribution')}
          </h3>
          <div className="h-64">
            <Bar data={vulnerabilityData} options={barOptions} />
          </div>
        </div>
      </div>

      {/* Security Status Table */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.servers.security.statusTable')}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.security.server')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.security.compliance')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.security.vulnerabilities')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.security.lastPatch')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.security.firewall')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.security.antivirus')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.security.actions')}
                </th>
              </tr>
            </thead>
            <tbody>
              {servers.map((server) => (
                <tr key={server.id} className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                  <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                    {server.hostname}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      getComplianceColor(server.security.complianceScore).bg
                    } ${getComplianceColor(server.security.complianceScore).color}`}>
                      {server.security.complianceScore}%
                    </span>
                  </td>
                  <td className={`px-4 py-3 text-sm font-medium ${
                    server.security.vulnerabilities > 0 ? 'text-red-600' : 'text-green-600'
                  }`}>
                    {server.security.vulnerabilities}
                  </td>
                  <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                    {new Date(server.security.lastPatchDate).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-sm ${
                      server.security.firewallEnabled ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {server.security.firewallEnabled ? '✓' : '✗'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-sm ${getAntivirusStatusColor(server.security.antivirusStatus).color}`}>
                      {t(`infrastructure.servers.security.av.${server.security.antivirusStatus}`)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button className={`text-sm ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'} hover:underline mr-2`}>
                      {t('infrastructure.servers.security.scan')}
                    </button>
                    <button className={`text-sm ${theme === 'dark' ? 'text-green-400' : 'text-green-600'} hover:underline`}>
                      {t('infrastructure.servers.security.patch')}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Patch Details Modal */}
      {showPatchDetails && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`p-6 rounded-lg shadow-xl max-w-2xl w-full ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {t('infrastructure.servers.security.patchHistory')}
              </h3>
              <button
                onClick={() => setShowPatchDetails(false)}
                className={`text-2xl ${theme === 'dark' ? 'text-gray-400 hover:text-gray-300' : 'text-gray-600 hover:text-gray-700'}`}
              >
                ×
              </button>
            </div>
            <div className="space-y-2">
              <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.servers.security.patchDetailsPlaceholder')}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Vulnerability Scanner Modal */}
      {showVulnerabilities && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`p-6 rounded-lg shadow-xl max-w-2xl w-full ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {t('infrastructure.servers.security.vulnerabilityScanner')}
              </h3>
              <button
                onClick={() => setShowVulnerabilities(false)}
                className={`text-2xl ${theme === 'dark' ? 'text-gray-400 hover:text-gray-300' : 'text-gray-600 hover:text-gray-700'}`}
              >
                ×
              </button>
            </div>
            <div className="space-y-4">
              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
                <p className={`text-center ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {t('infrastructure.servers.security.scanInProgress')}
                </p>
                <div className="mt-4 w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full animate-pulse" style={{ width: '60%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default SecurityCompliance
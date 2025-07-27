import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { useLanguage } from '../../../hooks/useLanguage'
import { ComplianceData } from '../../../services/storageService'
import { Line, Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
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
  BarElement,
  Title,
  Tooltip,
  Legend
)

interface Props {
  data: ComplianceData
}

const RiskManagementCompliance = ({ data }: Props) => {
  const { t } = useTranslation()
  const { theme } = useTheme()
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'

  const formatBytes = (bytes: number) => {
    const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB']
    let size = bytes
    let unitIndex = 0
    while (size >= 1024 && unitIndex < units.length - 1) {
      size /= 1024
      unitIndex++
    }
    return `${size?.toFixed(2)} ${units[unitIndex]}`
  }

  const getComplianceColor = (value: number, target: number) => {
    if (value >= target) return 'text-green-600 dark:text-green-400'
    if (value >= target * 0.95) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-red-600 dark:text-red-400'
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'compliant': return 'text-green-600 dark:text-green-400'
      case 'at-risk': return 'text-yellow-600 dark:text-yellow-400'
      case 'non-compliant': return 'text-red-600 dark:text-red-400'
      default: return 'text-gray-600 dark:text-gray-400'
    }
  }

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'compliant': return 'bg-green-100 dark:bg-green-900/20'
      case 'at-risk': return 'bg-yellow-100 dark:bg-yellow-900/20'
      case 'non-compliant': return 'bg-red-100 dark:bg-red-900/20'
      default: return 'bg-gray-100 dark:bg-gray-900/20'
    }
  }

  // Availability History Line Chart
  const availabilityChartData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
    datasets: [
      {
        label: t('infrastructure.storage.compliance.availability'),
        data: [99.9, 99.95, 99.92, 99.94, 99.96, data.availability.uptime],
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: t('infrastructure.storage.compliance.target'),
        data: Array(6).fill(data.availability.slaTarget),
        borderColor: '#ef4444',
        borderDash: [5, 5],
        fill: false
      }
    ]
  }

  const lineOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        ticks: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' },
          maxRotation: 45,
          minRotation: 45
        },
        grid: {
          display: false
        }
      },
      y: {
        min: 99.99,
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
    },
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' }
        }
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const value = context.parsed.y
            return `${context.dataset.label}: ${value?.toFixed(4)}%`
          }
        }
      }
    }
  }

  // Geographic Distribution Bar Chart
  const geoChartData = {
    labels: data.geographicDistribution?.map(g => g.region),
    datasets: [{
      label: t('infrastructure.storage.compliance.dataSize'),
      data: data.geographicDistribution?.map(g => g.dataPercentage),
      backgroundColor: data.geographicDistribution?.map(g => 
        g.compliance ? '#10b981' : '#ef4444'
      )
    }]
  }

  const barOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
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
          font: { family: isRTL ? 'Vazir' : 'inherit' },
          callback: (value) => formatBytes(value as number)
        },
        grid: {
          color: theme === 'dark' ? '#374151' : '#e5e7eb'
        }
      }
    },
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const value = context.parsed.y as number
            const geo = data.geographicDistribution[context.dataIndex]
            return [
              `${t('infrastructure.storage.compliance.dataSize')}: ${formatBytes(value)}`,
              `${t('infrastructure.storage.compliance.regulations')}: ${geo.regulations.join(', ')}`
            ]
          }
        }
      }
    }
  }

  return (
    <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
      {/* Header */}
      <h2 className={`text-xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
        {t('infrastructure.storage.compliance.title')}
      </h2>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {/* Availability */}
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.compliance.availability')}
          </h3>
          <p className={`text-2xl font-bold ${getComplianceColor(data.availability.uptime, data.availability.slaTarget)}`}>
            {data.availability.uptime}%
          </p>
          <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            {t('infrastructure.storage.compliance.target')}: {data.availability.slaTarget}%
          </p>
        </div>

        {/* Durability */}
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.compliance.durability')}
          </h3>
          <p className={`text-2xl font-bold ${getComplianceColor(data.durability.score, 99.999)}`}>
            {data.durability.score}
          </p>
          <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            {data.durability.score > 99.99 ? '✓ ' : ''}{t('infrastructure.storage.compliance.verified')}
          </p>
        </div>

        {/* Backup Completion */}
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.compliance.backupCompletion')}
          </h3>
          <p className={`text-2xl font-bold ${getComplianceColor(data.backupStatus.completionRate, 99)}`}>
            {data.backupStatus.completionRate}%
          </p>
          <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            0 {t('infrastructure.storage.compliance.failedJobs')}
          </p>
        </div>

        {/* Recovery Time */}
        <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <h3 className={`text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            {t('infrastructure.storage.compliance.avgRecoveryTime')}
          </h3>
          <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {data.durability.recoveryTime}h
          </p>
          <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            {t('infrastructure.storage.compliance.lastTest')}: {new Date(data.backupStatus.lastBackup).toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* Availability History Chart */}
      <div className={`p-4 rounded-lg mb-6 ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.compliance.availabilityHistory')}
        </h3>
        <div className="h-64">
          <Line data={availabilityChartData} options={lineOptions} />
        </div>
      </div>

      {/* Retention Policies */}
      <div className="mb-6">
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.compliance.retentionPolicies')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {data.retentionPolicies?.map((policy, index) => (
            <div
              key={policy.policy || index}
              className={`p-4 rounded-lg border ${
                theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <h4 className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {policy.policy}
                </h4>
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusBg(policy.compliance === 100 ? 'compliant' : 'non-compliant')} ${getStatusColor(policy.compliance === 100 ? 'compliant' : 'non-compliant')}`}>
                  {t(`infrastructure.storage.compliance.status.${policy.compliance === 100 ? 'compliant' : 'non-compliant'}`)}
                </span>
              </div>
              <p className={`text-sm mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.storage.compliance.compliance')}: {policy.compliance}%
              </p>
              {policy.violationCount > 0 && (
                <p className="text-sm text-yellow-600 dark:text-yellow-400">
                  {t('infrastructure.storage.compliance.violations')}: {policy.violationCount}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Geographic Distribution */}
      <div className={`p-4 rounded-lg mb-6 ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.compliance.geographicDistribution')}
        </h3>
        <div className="h-48 mb-4">
          <Bar data={geoChartData} options={barOptions} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.geographicDistribution?.map((geo) => (
            <div
              key={geo.region}
              className={`p-3 rounded-lg ${theme === 'dark' ? 'bg-gray-600' : 'bg-white'}`}
            >
              <div className="flex justify-between items-center">
                <span className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {geo.region}
                </span>
                <span className={`text-sm ${geo.compliance ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                  {geo.compliance ? '✓ ' : '✗ '}{t('infrastructure.storage.compliance.compliant')}
                </span>
              </div>
              <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {geo.regulations.join(', ')}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Security Incidents */}
      <div>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.storage.compliance.securityIncidents')}
        </h3>
        {data.securityIncidents.length === 0 ? (
          <p className={`text-center py-8 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            {t('infrastructure.storage.compliance.noIncidents')}
          </p>
        ) : (
          <div className="space-y-3">
            {data.securityIncidents?.map((incident, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                      {incident.type}
                    </p>
                    <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                      {t('infrastructure.storage.compliance.incidents')}: {incident.count}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                      {t('infrastructure.storage.compliance.resolved')}: {incident.resolved}/{incident.count}
                    </p>
                    <p className={`text-sm ${incident.resolved === incident.count ? 'text-green-600 dark:text-green-400' : 'text-yellow-600 dark:text-yellow-400'}`}>
                      {incident.resolved === incident.count ? t('common.allResolved') : t('common.inProgress')}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default RiskManagementCompliance
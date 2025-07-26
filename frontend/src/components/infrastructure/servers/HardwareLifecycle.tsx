import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { useLanguage } from '../../../hooks/useLanguage'
import { Server } from '../../../data/mockServerData'
import { Bar, Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
)

interface Props {
  servers: Server[]
}

const HardwareLifecycle = ({ servers }: Props) => {
  const { t } = useTranslation('common')
  const { theme } = useTheme()
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'
  
  const [viewMode, setViewMode] = useState<'overview' | 'details'>('overview')

  // Calculate hardware age for each server
  const calculateAge = (purchaseDate: string) => {
    const purchase = new Date(purchaseDate)
    const now = new Date()
    const ageInYears = (now.getTime() - purchase.getTime()) / (1000 * 60 * 60 * 24 * 365)
    return Math.round(ageInYears * 10) / 10
  }

  // Calculate warranty status
  const getWarrantyStatus = (expiryDate: string) => {
    const expiry = new Date(expiryDate)
    const now = new Date()
    const daysRemaining = Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    
    if (daysRemaining < 0) return { status: 'expired', color: 'text-red-600', days: 0 }
    if (daysRemaining < 90) return { status: 'expiringSoon', color: 'text-yellow-600', days: daysRemaining }
    return { status: 'active', color: 'text-green-600', days: daysRemaining }
  }

  // Age distribution data
  const ageDistribution = () => {
    const ages = servers.map(s => calculateAge(s.hardware.purchaseDate))
    const ranges = {
      '< 1 year': ages.filter(a => a < 1).length,
      '1-2 years': ages.filter(a => a >= 1 && a < 2).length,
      '2-3 years': ages.filter(a => a >= 2 && a < 3).length,
      '3-4 years': ages.filter(a => a >= 3 && a < 4).length,
      '4-5 years': ages.filter(a => a >= 4 && a < 5).length,
      '> 5 years': ages.filter(a => a >= 5).length
    }

    return {
      labels: Object.keys(ranges),
      datasets: [{
        label: t('infrastructure.servers.lifecycle.serverCount'),
        data: Object.values(ranges),
        backgroundColor: [
          'rgba(34, 197, 94, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(168, 85, 247, 0.8)',
          'rgba(251, 191, 36, 0.8)',
          'rgba(251, 146, 60, 0.8)',
          'rgba(239, 68, 68, 0.8)'
        ]
      }]
    }
  }

  // Warranty status distribution
  const warrantyDistribution = () => {
    const statuses = servers.map(s => getWarrantyStatus(s.hardware.warrantyExpiry))
    const counts = {
      active: statuses.filter(s => s.status === 'active').length,
      expiringSoon: statuses.filter(s => s.status === 'expiringSoon').length,
      expired: statuses.filter(s => s.status === 'expired').length
    }

    return {
      labels: [
        t('infrastructure.servers.lifecycle.warrantyActive'),
        t('infrastructure.servers.lifecycle.warrantyExpiringSoon'),
        t('infrastructure.servers.lifecycle.warrantyExpired')
      ],
      datasets: [{
        data: Object.values(counts),
        backgroundColor: [
          'rgba(34, 197, 94, 0.8)',
          'rgba(251, 191, 36, 0.8)',
          'rgba(239, 68, 68, 0.8)'
        ]
      }]
    }
  }

  const chartOptions: ChartOptions<'bar'> = {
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

  const doughnutOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          color: theme === 'dark' ? '#fff' : '#000',
          font: { family: isRTL ? 'Vazir' : 'inherit' }
        }
      }
    }
  }

  // Calculate replacement recommendations
  const getReplacementRecommendation = (server: Server) => {
    const age = calculateAge(server.hardware.purchaseDate)
    const warranty = getWarrantyStatus(server.hardware.warrantyExpiry)
    
    if (age > 5 || warranty.status === 'expired') {
      return { priority: 'high', color: 'text-red-600', recommendation: t('infrastructure.servers.lifecycle.replaceImmediately') }
    }
    if (age > 4 || warranty.status === 'expiringSoon') {
      return { priority: 'medium', color: 'text-yellow-600', recommendation: t('infrastructure.servers.lifecycle.planReplacement') }
    }
    return { priority: 'low', color: 'text-green-600', recommendation: t('infrastructure.servers.lifecycle.noActionRequired') }
  }

  return (
    <div className={`space-y-6 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* View Mode Toggle */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="flex justify-between items-center">
          <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.servers.lifecycle.title')}
          </h3>
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('overview')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                viewMode === 'overview'
                  ? theme === 'dark' ? 'bg-gray-700 text-white' : 'bg-gray-200 text-gray-900'
                  : theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {t('infrastructure.servers.lifecycle.overview')}
            </button>
            <button
              onClick={() => setViewMode('details')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                viewMode === 'details'
                  ? theme === 'dark' ? 'bg-gray-700 text-white' : 'bg-gray-200 text-gray-900'
                  : theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {t('infrastructure.servers.lifecycle.details')}
            </button>
          </div>
        </div>
      </div>

      {viewMode === 'overview' ? (
        <>
          {/* Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
              <h4 className={`text-md font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {t('infrastructure.servers.lifecycle.ageDistribution')}
              </h4>
              <div className="h-64">
                <Bar data={ageDistribution()} options={chartOptions} />
              </div>
            </div>

            <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
              <h4 className={`text-md font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {t('infrastructure.servers.lifecycle.warrantyStatus')}
              </h4>
              <div className="h-64">
                <Doughnut data={warrantyDistribution()} options={doughnutOptions} />
              </div>
            </div>
          </div>

          {/* Summary Stats */}
          <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <h4 className={`text-md font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {t('infrastructure.servers.lifecycle.summary')}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  {t('infrastructure.servers.lifecycle.avgAge')}
                </p>
                <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {(servers.reduce((sum, s) => sum + calculateAge(s.hardware.purchaseDate), 0) / servers.length).toFixed(1)} years
                </p>
              </div>
              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  {t('infrastructure.servers.lifecycle.expiredWarranties')}
                </p>
                <p className={`text-2xl font-bold text-red-600`}>
                  {servers.filter(s => getWarrantyStatus(s.hardware.warrantyExpiry).status === 'expired').length}
                </p>
              </div>
              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  {t('infrastructure.servers.lifecycle.needReplacement')}
                </p>
                <p className={`text-2xl font-bold text-yellow-600`}>
                  {servers.filter(s => getReplacementRecommendation(s).priority !== 'low').length}
                </p>
              </div>
              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  {t('infrastructure.servers.lifecycle.lastMaintenance')}
                </p>
                <p className={`text-lg font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {new Date(Math.max(...servers.map(s => new Date(s.hardware.lastMaintenanceDate).getTime()))).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </>
      ) : (
        /* Details View */
        <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                  <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    {t('infrastructure.servers.lifecycle.server')}
                  </th>
                  <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    {t('infrastructure.servers.lifecycle.model')}
                  </th>
                  <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    {t('infrastructure.servers.lifecycle.age')}
                  </th>
                  <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    {t('infrastructure.servers.lifecycle.warranty')}
                  </th>
                  <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    {t('infrastructure.servers.lifecycle.lastMaintenance')}
                  </th>
                  <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    {t('infrastructure.servers.lifecycle.recommendation')}
                  </th>
                </tr>
              </thead>
              <tbody>
                {servers.map((server) => {
                  const age = calculateAge(server.hardware.purchaseDate)
                  const warranty = getWarrantyStatus(server.hardware.warrantyExpiry)
                  const recommendation = getReplacementRecommendation(server)
                  
                  return (
                    <tr key={server.id} className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                      <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                        <div>
                          <p className="font-medium">{server.hostname}</p>
                          <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                            {server.hardware.serialNumber}
                          </p>
                        </div>
                      </td>
                      <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                        <div>
                          <p>{server.hardware.manufacturer}</p>
                          <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                            {server.hardware.model}
                          </p>
                        </div>
                      </td>
                      <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                        {age} years
                      </td>
                      <td className={`px-4 py-3 text-sm`}>
                        <span className={`font-medium ${warranty.color}`}>
                          {t(`infrastructure.servers.lifecycle.warranty${warranty.status.charAt(0).toUpperCase() + warranty.status.slice(1)}`)}
                        </span>
                        {warranty.days > 0 && (
                          <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                            {warranty.days} days remaining
                          </p>
                        )}
                      </td>
                      <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                        {new Date(server.hardware.lastMaintenanceDate).toLocaleDateString()}
                      </td>
                      <td className={`px-4 py-3 text-sm`}>
                        <span className={`font-medium ${recommendation.color}`}>
                          {recommendation.recommendation}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

export default HardwareLifecycle
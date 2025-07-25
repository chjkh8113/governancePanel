import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../hooks/useTheme'
import {
  ChartBarIcon,
  ArrowTrendingUpIcon,
  UserGroupIcon,
  DocumentTextIcon,
  ClockIcon,
  ExclamationCircleIcon,
  ArrowDownTrayIcon,
  BoltIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  StarIcon
} from '@heroicons/react/24/outline'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

interface Metric {
  id: string
  title: string
  value: string
  change: string
  trend: 'up' | 'down'
  icon: React.ElementType
}

interface ExportRecord {
  name: string
  count: number
  avgSize: string
  template: string
  lastExported: string
}

const ExportAnalyticsMonitoring = () => {
  const { t } = useTranslation()
  const { theme } = useTheme()
  const [timeRange, setTimeRange] = useState('7d')
  const [selectedMetric, setSelectedMetric] = useState('volume')
  const [viewMode, setViewMode] = useState<'overview' | 'detailed'>('overview')

  // Mock data
  const exportVolumeData = [
    { date: 'Mon', exports: 45, size: 156 },
    { date: 'Tue', exports: 52, size: 189 },
    { date: 'Wed', exports: 38, size: 124 },
    { date: 'Thu', exports: 65, size: 234 },
    { date: 'Fri', exports: 72, size: 287 },
    { date: 'Sat', exports: 43, size: 145 },
    { date: 'Sun', exports: 36, size: 98 }
  ]

  const formatDistribution = [
    { name: 'CSV', value: 35, color: theme === 'dark' ? '#60A5FA' : '#3B82F6' },
    { name: 'Excel', value: 30, color: theme === 'dark' ? '#34D399' : '#10B981' },
    { name: 'JSON', value: 20, color: theme === 'dark' ? '#FBBF24' : '#F59E0B' },
    { name: 'PDF', value: 10, color: theme === 'dark' ? '#F87171' : '#EF4444' },
    { name: 'XML', value: 5, color: theme === 'dark' ? '#A78BFA' : '#8B5CF6' }
  ]

  const userActivityData = [
    { time: '00:00', users: 5, exports: 12 },
    { time: '04:00', users: 3, exports: 8 },
    { time: '08:00', users: 25, exports: 68 },
    { time: '12:00', users: 45, exports: 125 },
    { time: '16:00', users: 38, exports: 98 },
    { time: '20:00', users: 15, exports: 42 }
  ]

  const performanceData = [
    { hour: '00', avgTime: 2.1, successRate: 98.5 },
    { hour: '06', avgTime: 1.8, successRate: 99.2 },
    { hour: '12', avgTime: 3.2, successRate: 97.8 },
    { hour: '18', avgTime: 2.7, successRate: 98.9 }
  ]

  const metrics: Metric[] = [
    {
      id: 'volume',
      title: t('export.analytics.totalExports'),
      value: '1,287',
      change: '+12.5%',
      trend: 'up',
      icon: DocumentTextIcon
    },
    {
      id: 'users',
      title: t('export.analytics.activeUsers'),
      value: '342',
      change: '+8.3%',
      trend: 'up',
      icon: UserGroupIcon
    },
    {
      id: 'performance',
      title: t('export.analytics.avgProcessingTime'),
      value: '2.4s',
      change: '-15.2%',
      trend: 'down',
      icon: ClockIcon
    },
    {
      id: 'errors',
      title: t('export.analytics.errorRate'),
      value: '0.8%',
      change: '-0.2%',
      trend: 'down',
      icon: ExclamationCircleIcon
    }
  ]

  const topExports: ExportRecord[] = [
    { 
      name: t('export.analytics.exports.monthlyRevenue'), 
      count: 156, 
      avgSize: '12.5 MB',
      template: 'Financial Report Template',
      lastExported: '2 hours ago'
    },
    { 
      name: t('export.analytics.exports.customerDatabase'), 
      count: 98, 
      avgSize: '45.2 MB',
      template: 'Customer List Template',
      lastExported: '5 hours ago'
    },
    { 
      name: t('export.analytics.exports.transactionHistory'), 
      count: 87, 
      avgSize: '8.7 MB',
      template: 'Custom Template',
      lastExported: '1 day ago'
    },
    { 
      name: t('export.analytics.exports.productInventory'), 
      count: 65, 
      avgSize: '3.2 MB',
      template: 'Service Inventory Template',
      lastExported: '2 days ago'
    },
    { 
      name: t('export.analytics.exports.salesAnalytics'), 
      count: 54, 
      avgSize: '6.8 MB',
      template: 'Executive Summary Report',
      lastExported: '3 days ago'
    }
  ]

  const quickActions = [
    { id: 'repeat', label: t('export.analytics.repeatLastExport'), icon: ArrowDownTrayIcon },
    { id: 'favorite', label: t('export.analytics.viewFavorites'), icon: StarIcon },
    { id: 'optimize', label: t('export.analytics.optimizePerformance'), icon: BoltIcon }
  ]

  const chartColors = {
    bar: theme === 'dark' ? '#60A5FA' : '#3B82F6',
    line: theme === 'dark' ? '#34D399' : '#10B981',
    grid: theme === 'dark' ? '#374151' : '#E5E7EB',
    text: theme === 'dark' ? '#9CA3AF' : '#6B7280',
    tooltip: {
      bg: theme === 'dark' ? '#1F2937' : '#FFFFFF',
      border: theme === 'dark' ? '#374151' : '#E5E7EB',
      text: theme === 'dark' ? '#F3F4F6' : '#111827'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('export.analytics.title')}
        </h2>
        <div className="flex items-center gap-3">
          <div className={`flex rounded-lg p-1 ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'}`}>
            <button
              onClick={() => setViewMode('overview')}
              className={`px-3 py-1 rounded text-sm ${
                viewMode === 'overview'
                  ? theme === 'dark'
                    ? 'bg-gray-700 text-white'
                    : 'bg-white text-gray-900 shadow'
                  : theme === 'dark'
                    ? 'text-gray-400'
                    : 'text-gray-600'
              }`}
            >
              {t('export.analytics.overview')}
            </button>
            <button
              onClick={() => setViewMode('detailed')}
              className={`px-3 py-1 rounded text-sm ${
                viewMode === 'detailed'
                  ? theme === 'dark'
                    ? 'bg-gray-700 text-white'
                    : 'bg-white text-gray-900 shadow'
                  : theme === 'dark'
                    ? 'text-gray-400'
                    : 'text-gray-600'
              }`}
            >
              {t('export.analytics.detailed')}
            </button>
          </div>
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className={`px-4 py-2 rounded-lg ${
              theme === 'dark'
                ? 'bg-gray-800 text-white border-gray-700'
                : 'bg-white text-gray-900 border-gray-300'
            } border`}
          >
            <option value="24h">{t('export.analytics.last24Hours')}</option>
            <option value="7d">{t('export.analytics.last7Days')}</option>
            <option value="30d">{t('export.analytics.last30Days')}</option>
            <option value="90d">{t('export.analytics.last90Days')}</option>
          </select>
        </div>
      </div>

      <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
        {t('export.analytics.description')}
      </p>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => {
          const Icon = metric.icon
          const TrendIcon = metric.trend === 'up' ? ArrowUpIcon : ArrowDownIcon
          return (
            <div
              key={metric.id}
              onClick={() => setSelectedMetric(metric.id)}
              className={`p-4 rounded-lg border cursor-pointer transition-all ${
                selectedMetric === metric.id
                  ? theme === 'dark'
                    ? 'border-blue-500 bg-blue-900/20'
                    : 'border-blue-500 bg-blue-50'
                  : theme === 'dark'
                    ? 'border-gray-700 bg-gray-800 hover:border-gray-600'
                    : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <Icon className={`w-5 h-5 ${
                  selectedMetric === metric.id
                    ? theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
                    : theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                }`} />
                <div className={`flex items-center gap-1 text-sm font-medium ${
                  metric.trend === 'up' 
                    ? theme === 'dark' ? 'text-green-400' : 'text-green-600'
                    : theme === 'dark' ? 'text-green-400' : 'text-green-600'
                }`}>
                  <TrendIcon className="w-3 h-3" />
                  {metric.change}
                </div>
              </div>
              <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {metric.value}
              </p>
              <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {metric.title}
              </p>
            </div>
          )
        })}
      </div>

      {viewMode === 'overview' && (
        <>
          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Export Volume Chart */}
            <div className={`p-4 rounded-lg border ${
              theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <h3 className={`text-lg font-medium mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {t('export.analytics.exportVolume')}
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={exportVolumeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
                  <XAxis dataKey="date" stroke={chartColors.text} />
                  <YAxis stroke={chartColors.text} />
                  <Tooltip
                    contentStyle={{ 
                      backgroundColor: chartColors.tooltip.bg, 
                      border: `1px solid ${chartColors.tooltip.border}`,
                      borderRadius: '0.5rem'
                    }}
                    labelStyle={{ color: chartColors.tooltip.text }}
                  />
                  <Bar dataKey="exports" fill={chartColors.bar} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Format Distribution */}
            <div className={`p-4 rounded-lg border ${
              theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <h3 className={`text-lg font-medium mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {t('export.analytics.formatDistribution')}
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={formatDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {formatDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top Exports */}
          <div className={`p-4 rounded-lg border ${
            theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          }`}>
            <h3 className={`text-lg font-medium mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {t('export.analytics.topExports')}
            </h3>
            <div className="space-y-3">
              {topExports.map((exp, index) => (
                <div key={index} className={`flex items-center justify-between p-3 rounded-lg ${
                  theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'
                }`}>
                  <div className="flex-1">
                    <p className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                      {exp.name}
                    </p>
                    <p className={`text-xs mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                      {exp.template} • {exp.lastExported}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                        {exp.count}
                      </p>
                      <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                        {exp.avgSize}
                      </p>
                    </div>
                    <div className="w-24">
                      <div className={`w-full rounded-full h-2 ${
                        theme === 'dark' ? 'bg-gray-600' : 'bg-gray-200'
                      }`}>
                        <div
                          className={`h-full rounded-full ${
                            theme === 'dark' ? 'bg-blue-400' : 'bg-blue-600'
                          }`}
                          style={{ width: `${(exp.count / topExports[0].count) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {viewMode === 'detailed' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* User Activity */}
          <div className={`p-4 rounded-lg border ${
            theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          }`}>
            <h3 className={`text-lg font-medium mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {t('export.analytics.userActivity')}
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={userActivityData}>
                <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
                <XAxis dataKey="time" stroke={chartColors.text} />
                <YAxis stroke={chartColors.text} />
                <Tooltip
                  contentStyle={{ 
                    backgroundColor: chartColors.tooltip.bg, 
                    border: `1px solid ${chartColors.tooltip.border}`,
                    borderRadius: '0.5rem'
                  }}
                  labelStyle={{ color: chartColors.tooltip.text }}
                />
                <Line
                  type="monotone"
                  dataKey="users"
                  stroke={chartColors.line}
                  strokeWidth={2}
                  dot={{ fill: chartColors.line }}
                />
                <Line
                  type="monotone"
                  dataKey="exports"
                  stroke={chartColors.bar}
                  strokeWidth={2}
                  dot={{ fill: chartColors.bar }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Performance Metrics */}
          <div className={`p-4 rounded-lg border ${
            theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          }`}>
            <h3 className={`text-lg font-medium mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {t('export.analytics.performanceMetrics')}
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
                <XAxis dataKey="hour" stroke={chartColors.text} />
                <YAxis yAxisId="left" stroke={chartColors.text} />
                <YAxis yAxisId="right" orientation="right" stroke={chartColors.text} />
                <Tooltip
                  contentStyle={{ 
                    backgroundColor: chartColors.tooltip.bg, 
                    border: `1px solid ${chartColors.tooltip.border}`,
                    borderRadius: '0.5rem'
                  }}
                  labelStyle={{ color: chartColors.tooltip.text }}
                />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="avgTime"
                  stroke={chartColors.bar}
                  strokeWidth={2}
                  name={t('export.analytics.avgTime')}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="successRate"
                  stroke={chartColors.line}
                  strokeWidth={2}
                  name={t('export.analytics.successRate')}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Quick Actions & Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <div className={`p-4 rounded-lg border ${
          theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
        }`}>
          <h3 className={`text-lg font-medium mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('export.analytics.quickActions')}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {quickActions.map(action => {
              const Icon = action.icon
              return (
                <button
                  key={action.id}
                  className={`p-3 rounded-lg text-center transition-colors ${
                    theme === 'dark'
                      ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                  }`}
                >
                  <Icon className="w-6 h-6 mx-auto mb-2" />
                  <p className="text-sm">{action.label}</p>
                </button>
              )
            })}
          </div>
        </div>

        {/* Performance Insights */}
        <div className={`p-4 rounded-lg ${
          theme === 'dark' ? 'bg-blue-900/20 border-blue-700' : 'bg-blue-50 border-blue-300'
        } border`}>
          <div className="flex items-start gap-3">
            <ArrowTrendingUpIcon className={`w-5 h-5 mt-0.5 ${
              theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
            }`} />
            <div className="flex-1">
              <h4 className={`font-medium mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {t('export.analytics.performanceInsights')}
              </h4>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {t('export.analytics.insightMessage')}
              </p>
              <ul className={`mt-2 space-y-1 text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                <li>• {t('export.analytics.insight1')}</li>
                <li>• {t('export.analytics.insight2')}</li>
                <li>• {t('export.analytics.insight3')}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ExportAnalyticsMonitoring
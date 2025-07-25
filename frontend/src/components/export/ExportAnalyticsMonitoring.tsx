import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Activity, TrendingUp, Users, FileText, Clock, AlertCircle } from 'lucide-react'

const ExportAnalyticsMonitoring = () => {
  const { t } = useTranslation()
  const [timeRange, setTimeRange] = useState('7d')
  const [selectedMetric, setSelectedMetric] = useState('volume')

  // Mock data
  const exportVolumeData = [
    { date: 'Mon', exports: 45 },
    { date: 'Tue', exports: 52 },
    { date: 'Wed', exports: 38 },
    { date: 'Thu', exports: 65 },
    { date: 'Fri', exports: 72 },
    { date: 'Sat', exports: 43 },
    { date: 'Sun', exports: 36 }
  ]

  const formatDistribution = [
    { name: 'CSV', value: 35, color: '#3B82F6' },
    { name: 'Excel', value: 30, color: '#10B981' },
    { name: 'JSON', value: 20, color: '#F59E0B' },
    { name: 'PDF', value: 10, color: '#EF4444' },
    { name: 'XML', value: 5, color: '#8B5CF6' }
  ]

  const userActivityData = [
    { time: '00:00', users: 5 },
    { time: '04:00', users: 3 },
    { time: '08:00', users: 25 },
    { time: '12:00', users: 45 },
    { time: '16:00', users: 38 },
    { time: '20:00', users: 15 }
  ]

  const metrics = [
    {
      id: 'volume',
      title: t('export.analytics.totalExports'),
      value: '1,287',
      change: '+12.5%',
      trend: 'up',
      icon: FileText
    },
    {
      id: 'users',
      title: t('export.analytics.activeUsers'),
      value: '342',
      change: '+8.3%',
      trend: 'up',
      icon: Users
    },
    {
      id: 'performance',
      title: t('export.analytics.avgProcessingTime'),
      value: '2.4s',
      change: '-15.2%',
      trend: 'down',
      icon: Clock
    },
    {
      id: 'errors',
      title: t('export.analytics.errorRate'),
      value: '0.8%',
      change: '-0.2%',
      trend: 'down',
      icon: AlertCircle
    }
  ]

  const topExports = [
    { name: 'Monthly Revenue Report', count: 156, avgSize: '12.5 MB' },
    { name: 'Customer Database', count: 98, avgSize: '45.2 MB' },
    { name: 'Transaction History', count: 87, avgSize: '8.7 MB' },
    { name: 'Product Inventory', count: 65, avgSize: '3.2 MB' },
    { name: 'Sales Analytics', count: 54, avgSize: '6.8 MB' }
  ]

  return (
    <div className="bg-bg-secondary p-6 rounded-lg border border-border-primary">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-semibold text-text-primary">
            {t('export.analytics.title')}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 bg-bg-tertiary text-text-primary border border-border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="24h">{t('export.analytics.last24Hours')}</option>
            <option value="7d">{t('export.analytics.last7Days')}</option>
            <option value="30d">{t('export.analytics.last30Days')}</option>
            <option value="90d">{t('export.analytics.last90Days')}</option>
          </select>
        </div>
      </div>

      <p className="text-text-secondary mb-6">
        {t('export.analytics.description')}
      </p>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {metrics.map((metric) => {
          const Icon = metric.icon
          return (
            <div
              key={metric.id}
              onClick={() => setSelectedMetric(metric.id)}
              className={`p-4 rounded-lg border cursor-pointer transition-all ${
                selectedMetric === metric.id
                  ? 'border-primary bg-primary/5'
                  : 'border-border-secondary bg-bg-tertiary hover:border-primary/50'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <Icon className="w-5 h-5 text-primary" />
                <span className={`text-sm font-medium ${
                  metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {metric.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-text-primary">{metric.value}</p>
              <p className="text-sm text-text-secondary mt-1">{metric.title}</p>
            </div>
          )
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Export Volume Chart */}
        <div className="bg-bg-tertiary p-4 rounded-lg border border-border-secondary">
          <h3 className="text-lg font-medium text-text-primary mb-4">
            {t('export.analytics.exportVolume')}
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={exportVolumeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="date" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip
                contentStyle={{ backgroundColor: '#1F2937', border: 'none' }}
                labelStyle={{ color: '#F3F4F6' }}
              />
              <Bar dataKey="exports" fill="#3B82F6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Format Distribution */}
        <div className="bg-bg-tertiary p-4 rounded-lg border border-border-secondary">
          <h3 className="text-lg font-medium text-text-primary mb-4">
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

        {/* User Activity */}
        <div className="bg-bg-tertiary p-4 rounded-lg border border-border-secondary">
          <h3 className="text-lg font-medium text-text-primary mb-4">
            {t('export.analytics.userActivity')}
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={userActivityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="time" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip
                contentStyle={{ backgroundColor: '#1F2937', border: 'none' }}
                labelStyle={{ color: '#F3F4F6' }}
              />
              <Line
                type="monotone"
                dataKey="users"
                stroke="#10B981"
                strokeWidth={2}
                dot={{ fill: '#10B981' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Top Exports */}
        <div className="bg-bg-tertiary p-4 rounded-lg border border-border-secondary">
          <h3 className="text-lg font-medium text-text-primary mb-4">
            {t('export.analytics.topExports')}
          </h3>
          <div className="space-y-3">
            {topExports.map((exp, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-text-primary">{exp.name}</p>
                  <p className="text-xs text-text-secondary">
                    {exp.count} {t('export.analytics.exports')} • {exp.avgSize} {t('export.analytics.avg')}
                  </p>
                </div>
                <div className="w-24">
                  <div className="w-full bg-bg-secondary rounded-full h-2">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${(exp.count / topExports[0].count) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Insights */}
      <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <TrendingUp className="w-5 h-5 text-primary mt-0.5" />
          <div className="flex-1">
            <h4 className="font-medium text-text-primary mb-1">
              {t('export.analytics.performanceInsights')}
            </h4>
            <p className="text-sm text-text-secondary">
              {t('export.analytics.insightMessage')}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ExportAnalyticsMonitoring
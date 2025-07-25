import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../hooks/useTheme'
import {
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationCircleIcon,
  ArrowDownTrayIcon,
  PauseIcon,
  PlayIcon,
  TrashIcon,
  CogIcon,
  ArrowPathIcon,
  QueueListIcon
} from '@heroicons/react/24/outline'

interface ExportJob {
  id: string
  name: string
  template: string
  format: string
  status: 'queued' | 'processing' | 'completed' | 'failed' | 'paused'
  priority: 'high' | 'normal' | 'low'
  progress: number
  recordsProcessed?: number
  totalRecords?: number
  size?: string
  startTime: string
  endTime?: string
  estimatedTime?: string
  error?: string
  retryCount: number
}

const ExportQueueManagement = () => {
  const { t } = useTranslation()
  const { theme } = useTheme()
  const [selectedTab, setSelectedTab] = useState<'active' | 'history'>('active')
  const [sortBy, setSortBy] = useState<'priority' | 'startTime'>('priority')
  const [maxConcurrent, setMaxConcurrent] = useState(3)
  const [timeout, setTimeout] = useState(600)
  
  const [jobs, setJobs] = useState<ExportJob[]>([
    {
      id: '1',
      name: 'Q4 Revenue Report',
      template: 'Financial Report Template',
      format: 'Excel',
      status: 'completed',
      priority: 'high',
      progress: 100,
      recordsProcessed: 48750,
      totalRecords: 48750,
      size: '12.5 MB',
      startTime: '2024-01-20 10:30:00',
      endTime: '2024-01-20 10:32:15',
      retryCount: 0
    },
    {
      id: '2',
      name: 'Customer Database Export',
      template: 'Customer List Template',
      format: 'CSV',
      status: 'processing',
      priority: 'normal',
      progress: 65,
      recordsProcessed: 10023,
      totalRecords: 15420,
      startTime: '2024-01-20 10:45:00',
      estimatedTime: '2 min remaining',
      retryCount: 0
    },
    {
      id: '3',
      name: 'Transaction History',
      template: 'Custom Template',
      format: 'JSON',
      status: 'queued',
      priority: 'low',
      progress: 0,
      totalRecords: 125000,
      startTime: '2024-01-20 10:50:00',
      estimatedTime: '15 min',
      retryCount: 0
    },
    {
      id: '4',
      name: 'Service Analytics Report',
      template: 'Service Inventory Template',
      format: 'Excel',
      status: 'paused',
      priority: 'normal',
      progress: 35,
      recordsProcessed: 86,
      totalRecords: 245,
      startTime: '2024-01-20 10:35:00',
      retryCount: 0
    },
    {
      id: '5',
      name: 'Failed Export',
      template: 'Executive Summary Report',
      format: 'XML',
      status: 'failed',
      priority: 'high',
      progress: 45,
      recordsProcessed: 5643,
      totalRecords: 12564,
      startTime: '2024-01-20 09:00:00',
      error: 'Memory limit exceeded while processing large dataset',
      retryCount: 2
    }
  ])

  const activeJobs = jobs.filter(job => ['queued', 'processing', 'paused', 'failed'].includes(job.status))
  const completedJobs = jobs.filter(job => job.status === 'completed')

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return CheckCircleIcon
      case 'processing':
        return ClockIcon
      case 'queued':
        return QueueListIcon
      case 'failed':
        return XCircleIcon
      case 'paused':
        return PauseIcon
      default:
        return ClockIcon
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return theme === 'dark' ? 'text-green-400' : 'text-green-600'
      case 'processing':
        return theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
      case 'queued':
        return theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
      case 'failed':
        return theme === 'dark' ? 'text-red-400' : 'text-red-600'
      case 'paused':
        return theme === 'dark' ? 'text-yellow-400' : 'text-yellow-600'
      default:
        return theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
    }
  }

  const getStatusBgColor = (status: string) => {
    switch (status) {
      case 'completed':
        return theme === 'dark' ? 'bg-green-900/20 border-green-700' : 'bg-green-50 border-green-300'
      case 'processing':
        return theme === 'dark' ? 'bg-blue-900/20 border-blue-700' : 'bg-blue-50 border-blue-300'
      case 'queued':
        return theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-300'
      case 'failed':
        return theme === 'dark' ? 'bg-red-900/20 border-red-700' : 'bg-red-50 border-red-300'
      case 'paused':
        return theme === 'dark' ? 'bg-yellow-900/20 border-yellow-700' : 'bg-yellow-50 border-yellow-300'
      default:
        return theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-300'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return theme === 'dark' ? 'text-red-400' : 'text-red-600'
      case 'normal':
        return theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
      case 'low':
        return theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
      default:
        return theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
    }
  }

  const pauseJob = (id: string) => {
    setJobs(jobs.map(job => 
      job.id === id && job.status === 'processing' 
        ? { ...job, status: 'paused' } 
        : job
    ))
  }

  const resumeJob = (id: string) => {
    setJobs(jobs.map(job => 
      job.id === id && job.status === 'paused' 
        ? { ...job, status: 'processing' } 
        : job
    ))
  }

  const removeJob = (id: string) => {
    setJobs(jobs.filter(job => job.id !== id))
  }

  const retryJob = (id: string) => {
    setJobs(jobs.map(job => 
      job.id === id && job.status === 'failed' 
        ? { ...job, status: 'queued', progress: 0, error: undefined, retryCount: job.retryCount + 1 } 
        : job
    ))
  }

  const displayJobs = selectedTab === 'active' ? activeJobs : completedJobs

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('export.queue.title')}
        </h2>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${theme === 'dark' ? 'bg-blue-400' : 'bg-blue-600'} animate-pulse`} />
              <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
                {jobs.filter(j => j.status === 'processing').length} {t('export.queue.active')}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${theme === 'dark' ? 'bg-gray-400' : 'bg-gray-600'}`} />
              <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
                {jobs.filter(j => j.status === 'queued').length} {t('export.queue.queued')}
              </span>
            </div>
          </div>
          <button className={`p-2 rounded-lg transition-colors ${
            theme === 'dark'
              ? 'text-gray-400 hover:bg-gray-800'
              : 'text-gray-600 hover:bg-gray-100'
          }`}>
            <CogIcon className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className={`flex gap-1 p-1 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'}`}>
        <button
          onClick={() => setSelectedTab('active')}
          className={`flex-1 px-4 py-2 rounded font-medium transition-colors ${
            selectedTab === 'active'
              ? theme === 'dark'
                ? 'bg-gray-700 text-white'
                : 'bg-white text-gray-900 shadow'
              : theme === 'dark'
                ? 'text-gray-400'
                : 'text-gray-600'
          }`}
        >
          {t('export.queue.activeJobs')} ({activeJobs.length})
        </button>
        <button
          onClick={() => setSelectedTab('history')}
          className={`flex-1 px-4 py-2 rounded font-medium transition-colors ${
            selectedTab === 'history'
              ? theme === 'dark'
                ? 'bg-gray-700 text-white'
                : 'bg-white text-gray-900 shadow'
              : theme === 'dark'
                ? 'text-gray-400'
                : 'text-gray-600'
          }`}
        >
          {t('export.queue.history')} ({completedJobs.length})
        </button>
      </div>

      {/* Sort Options */}
      <div className="flex items-center justify-between">
        <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
          {t('export.queue.description')}
        </p>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'priority' | 'startTime')}
          className={`px-3 py-1 rounded-lg text-sm ${
            theme === 'dark'
              ? 'bg-gray-800 text-white border-gray-700'
              : 'bg-white text-gray-900 border-gray-300'
          } border`}
        >
          <option value="priority">{t('export.queue.sortByPriority')}</option>
          <option value="startTime">{t('export.queue.sortByTime')}</option>
        </select>
      </div>

      {/* Jobs List */}
      <div className="space-y-4">
        {displayJobs.map((job) => {
          const StatusIcon = getStatusIcon(job.status)
          return (
            <div
              key={job.id}
              className={`rounded-lg border p-4 transition-all ${getStatusBgColor(job.status)}`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3">
                  <StatusIcon className={`w-5 h-5 mt-0.5 ${getStatusColor(job.status)} ${
                    job.status === 'processing' ? 'animate-spin' : ''
                  }`} />
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                        {job.name}
                      </h4>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded ${
                        theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'
                      } ${getPriorityColor(job.priority)}`}>
                        {t(`export.queue.priority.${job.priority}`)}
                      </span>
                    </div>
                    <div className={`text-sm space-y-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                      <p>
                        {job.template} • {job.format} • {t('export.queue.started')}: {job.startTime}
                        {job.endTime && ` • ${t('export.queue.completed')}: ${job.endTime}`}
                      </p>
                      {job.recordsProcessed !== undefined && (
                        <p>
                          {t('export.queue.records')}: {job.recordsProcessed?.toLocaleString()} / {job.totalRecords?.toLocaleString()}
                          {job.estimatedTime && ` • ${job.estimatedTime}`}
                        </p>
                      )}
                      {job.retryCount > 0 && (
                        <p>{t('export.queue.retryAttempts')}: {job.retryCount}</p>
                      )}
                    </div>
                    {job.error && (
                      <div className={`flex items-start gap-2 mt-2 p-2 rounded ${
                        theme === 'dark' ? 'bg-red-900/20' : 'bg-red-50'
                      }`}>
                        <ExclamationCircleIcon className={`w-4 h-4 mt-0.5 ${
                          theme === 'dark' ? 'text-red-400' : 'text-red-600'
                        }`} />
                        <p className={`text-sm ${theme === 'dark' ? 'text-red-300' : 'text-red-700'}`}>
                          {job.error}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {job.status === 'completed' && (
                    <>
                      <span className={`text-sm font-medium ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                      }`}>{job.size}</span>
                      <button className={`p-2 rounded-lg transition-colors ${
                        theme === 'dark'
                          ? 'text-blue-400 hover:bg-gray-700'
                          : 'text-blue-600 hover:bg-gray-100'
                      }`}>
                        <ArrowDownTrayIcon className="w-5 h-5" />
                      </button>
                    </>
                  )}
                  {job.status === 'processing' && (
                    <button
                      onClick={() => pauseJob(job.id)}
                      className={`p-2 rounded-lg transition-colors ${
                        theme === 'dark'
                          ? 'text-gray-400 hover:bg-gray-700'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <PauseIcon className="w-5 h-5" />
                    </button>
                  )}
                  {job.status === 'paused' && (
                    <button
                      onClick={() => resumeJob(job.id)}
                      className={`p-2 rounded-lg transition-colors ${
                        theme === 'dark'
                          ? 'text-gray-400 hover:bg-gray-700'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <PlayIcon className="w-5 h-5" />
                    </button>
                  )}
                  {job.status === 'failed' && (
                    <button
                      onClick={() => retryJob(job.id)}
                      className={`flex items-center gap-1 px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                        theme === 'dark'
                          ? 'text-blue-400 border-blue-700 hover:bg-blue-900/20'
                          : 'text-blue-600 border-blue-300 hover:bg-blue-50'
                      } border`}
                    >
                      <ArrowPathIcon className="w-4 h-4" />
                      {t('export.queue.retry')}
                    </button>
                  )}
                  <button
                    onClick={() => removeJob(job.id)}
                    className={`p-2 rounded-lg transition-colors ${
                      theme === 'dark'
                        ? 'text-red-400 hover:bg-gray-700'
                        : 'text-red-600 hover:bg-gray-100'
                    }`}
                  >
                    <TrashIcon className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Progress Bar */}
              {(job.status === 'processing' || job.status === 'paused') && (
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                      {t('export.queue.progress')}
                    </span>
                    <span className={`text-sm font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                      {job.progress}%
                    </span>
                  </div>
                  <div className={`w-full rounded-full h-2 overflow-hidden ${
                    theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'
                  }`}>
                    <div
                      className={`h-full transition-all duration-300 ${
                        job.status === 'paused'
                          ? theme === 'dark' ? 'bg-yellow-600' : 'bg-yellow-500'
                          : theme === 'dark' ? 'bg-blue-600' : 'bg-blue-500'
                      }`}
                      style={{ width: `${job.progress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {displayJobs.length === 0 && (
        <div className={`text-center py-12 rounded-lg ${
          theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'
        }`}>
          <QueueListIcon className={`w-12 h-12 mx-auto mb-4 ${
            theme === 'dark' ? 'text-gray-600' : 'text-gray-400'
          }`} />
          <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
            {selectedTab === 'active' 
              ? t('export.queue.noActiveJobs')
              : t('export.queue.noCompletedJobs')}
          </p>
        </div>
      )}

      {/* Queue Settings */}
      <div className={`pt-6 border-t ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
        <h3 className={`text-lg font-medium mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('export.queue.settings')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className={`block text-sm font-medium mb-2 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              {t('export.queue.maxConcurrent')}
            </label>
            <select 
              value={maxConcurrent}
              onChange={(e) => setMaxConcurrent(parseInt(e.target.value))}
              className={`w-full px-4 py-2 rounded-lg ${
                theme === 'dark'
                  ? 'bg-gray-700 text-white border-gray-600'
                  : 'bg-white text-gray-900 border-gray-300'
              } border`}
            >
              <option value="1">1 {t('export.queue.job')}</option>
              <option value="3">3 {t('export.queue.jobs')}</option>
              <option value="5">5 {t('export.queue.jobs')}</option>
              <option value="10">10 {t('export.queue.jobs')}</option>
            </select>
          </div>
          <div>
            <label className={`block text-sm font-medium mb-2 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              {t('export.queue.timeout')}
            </label>
            <select 
              value={timeout}
              onChange={(e) => setTimeout(parseInt(e.target.value))}
              className={`w-full px-4 py-2 rounded-lg ${
                theme === 'dark'
                  ? 'bg-gray-700 text-white border-gray-600'
                  : 'bg-white text-gray-900 border-gray-300'
              } border`}
            >
              <option value="300">5 {t('export.queue.minutes')}</option>
              <option value="600">10 {t('export.queue.minutes')}</option>
              <option value="1800">30 {t('export.queue.minutes')}</option>
              <option value="3600">1 {t('export.queue.hour')}</option>
            </select>
          </div>
          <div>
            <label className={`block text-sm font-medium mb-2 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              {t('export.queue.resourceOptimization')}
            </label>
            <select className={`w-full px-4 py-2 rounded-lg ${
              theme === 'dark'
                ? 'bg-gray-700 text-white border-gray-600'
                : 'bg-white text-gray-900 border-gray-300'
            } border`}>
              <option value="balanced">{t('export.queue.balanced')}</option>
              <option value="speed">{t('export.queue.speed')}</option>
              <option value="memory">{t('export.queue.memory')}</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ExportQueueManagement
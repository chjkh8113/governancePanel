import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Clock, CheckCircle, XCircle, AlertCircle, Download, Pause, Play, Trash2 } from 'lucide-react'

interface ExportJob {
  id: string
  name: string
  format: string
  status: 'queued' | 'processing' | 'completed' | 'failed' | 'paused'
  progress: number
  size?: string
  startTime: string
  endTime?: string
  error?: string
}

const ExportQueueManagement = () => {
  const { t } = useTranslation()
  const [jobs, setJobs] = useState<ExportJob[]>([
    {
      id: '1',
      name: 'Q4 Revenue Report',
      format: 'Excel',
      status: 'completed',
      progress: 100,
      size: '12.5 MB',
      startTime: '2024-01-15 10:30:00',
      endTime: '2024-01-15 10:32:15'
    },
    {
      id: '2',
      name: 'Customer Database Export',
      format: 'CSV',
      status: 'processing',
      progress: 65,
      startTime: '2024-01-15 10:45:00'
    },
    {
      id: '3',
      name: 'Transaction History',
      format: 'JSON',
      status: 'queued',
      progress: 0,
      startTime: '2024-01-15 10:50:00'
    },
    {
      id: '4',
      name: 'Failed Export',
      format: 'XML',
      status: 'failed',
      progress: 45,
      startTime: '2024-01-15 09:00:00',
      error: 'Memory limit exceeded'
    }
  ])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'processing':
        return <Clock className="w-5 h-5 text-blue-500 animate-spin" />
      case 'queued':
        return <Clock className="w-5 h-5 text-gray-400" />
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-500" />
      case 'paused':
        return <Pause className="w-5 h-5 text-yellow-500" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-50 border-green-200'
      case 'processing':
        return 'text-blue-600 bg-blue-50 border-blue-200'
      case 'queued':
        return 'text-gray-600 bg-gray-50 border-gray-200'
      case 'failed':
        return 'text-red-600 bg-red-50 border-red-200'
      case 'paused':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200'
      default:
        return ''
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
        ? { ...job, status: 'queued', progress: 0, error: undefined } 
        : job
    ))
  }

  return (
    <div className="bg-bg-secondary p-6 rounded-lg border border-border-primary">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-semibold text-text-primary">
            {t('export.queue.title')}
          </h2>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <span className="text-text-secondary">
            {jobs.filter(j => j.status === 'processing').length} {t('export.queue.active')}
          </span>
          <span className="text-text-secondary">
            {jobs.filter(j => j.status === 'queued').length} {t('export.queue.queued')}
          </span>
        </div>
      </div>

      <p className="text-text-secondary mb-6">
        {t('export.queue.description')}
      </p>

      {/* Jobs List */}
      <div className="space-y-4">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="bg-bg-tertiary rounded-lg border border-border-secondary p-4"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start gap-3">
                {getStatusIcon(job.status)}
                <div>
                  <h4 className="font-medium text-text-primary">{job.name}</h4>
                  <p className="text-sm text-text-secondary">
                    {job.format} • {t('export.queue.started')}: {job.startTime}
                    {job.endTime && ` • ${t('export.queue.completed')}: ${job.endTime}`}
                  </p>
                  {job.error && (
                    <div className="flex items-center gap-2 mt-2 text-sm text-red-600">
                      <AlertCircle className="w-4 h-4" />
                      {job.error}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {job.status === 'completed' && (
                  <>
                    <span className="text-sm text-text-secondary">{job.size}</span>
                    <button className="p-2 text-primary hover:bg-bg-secondary rounded-lg transition-colors">
                      <Download className="w-4 h-4" />
                    </button>
                  </>
                )}
                {job.status === 'processing' && (
                  <button
                    onClick={() => pauseJob(job.id)}
                    className="p-2 text-text-secondary hover:bg-bg-secondary rounded-lg transition-colors"
                  >
                    <Pause className="w-4 h-4" />
                  </button>
                )}
                {job.status === 'paused' && (
                  <button
                    onClick={() => resumeJob(job.id)}
                    className="p-2 text-text-secondary hover:bg-bg-secondary rounded-lg transition-colors"
                  >
                    <Play className="w-4 h-4" />
                  </button>
                )}
                {job.status === 'failed' && (
                  <button
                    onClick={() => retryJob(job.id)}
                    className="px-3 py-1 text-sm text-primary border border-primary rounded-lg hover:bg-primary/10 transition-colors"
                  >
                    {t('export.queue.retry')}
                  </button>
                )}
                <button
                  onClick={() => removeJob(job.id)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Progress Bar */}
            {(job.status === 'processing' || job.status === 'paused') && (
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-text-secondary">
                    {t('export.queue.progress')}
                  </span>
                  <span className="text-sm font-medium text-text-primary">
                    {job.progress}%
                  </span>
                </div>
                <div className="w-full bg-bg-secondary rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-300"
                    style={{ width: `${job.progress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Status Badge */}
            <div className="mt-3">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(job.status)}`}>
                {t(`export.queue.status.${job.status}`)}
              </span>
            </div>
          </div>
        ))}
      </div>

      {jobs.length === 0 && (
        <div className="text-center py-12">
          <Clock className="w-12 h-12 text-text-tertiary mx-auto mb-4" />
          <p className="text-text-secondary">
            {t('export.queue.noJobs')}
          </p>
        </div>
      )}

      {/* Queue Settings */}
      <div className="mt-6 pt-6 border-t border-border-secondary">
        <h3 className="text-lg font-medium text-text-primary mb-4">
          {t('export.queue.settings')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              {t('export.queue.maxConcurrent')}
            </label>
            <select className="w-full px-4 py-2 bg-bg-tertiary text-text-primary border border-border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
              <option value="1">1 {t('export.queue.job')}</option>
              <option value="3" selected>3 {t('export.queue.jobs')}</option>
              <option value="5">5 {t('export.queue.jobs')}</option>
              <option value="10">10 {t('export.queue.jobs')}</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              {t('export.queue.timeout')}
            </label>
            <select className="w-full px-4 py-2 bg-bg-tertiary text-text-primary border border-border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
              <option value="300">5 {t('export.queue.minutes')}</option>
              <option value="600" selected>10 {t('export.queue.minutes')}</option>
              <option value="1800">30 {t('export.queue.minutes')}</option>
              <option value="3600">1 {t('export.queue.hour')}</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ExportQueueManagement
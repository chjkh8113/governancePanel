import { CheckCircle, Clock, AlertTriangle, Target } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface TasksOverviewProps {
  className?: string
}

const TasksOverview = ({ className = "" }: TasksOverviewProps) => {
  const { t } = useTranslation()
  const taskMetrics = {
    total: 156,
    completed: 89,
    inProgress: 31,
    overdue: 12,
    pending: 24
  }

  const completionRate = Math.round((taskMetrics.completed / taskMetrics.total) * 100)

  return (
    <div className={`bg-bg-primary rounded-lg shadow-sm border border-border-primary compact-card ${className}`}>
      <h3 className="text-sm font-semibold text-text-secondary mb-3 flex items-center gap-2">
        <Target className="icon-sm text-blue-600" />
        {t('common.tasksOverview.title')}
      </h3>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="bg-green-50 border border-green-200 rounded compact-card text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <CheckCircle className="icon-sm text-green-600" />
            <span className="text-xs font-medium text-green-800">{t('common.tasksOverview.completed')}</span>
          </div>
          <p className="text-lg font-bold text-green-900">{taskMetrics.completed}</p>
          <p className="text-xs text-green-600">{t('common.tasksOverview.completedPercentage', { percent: completionRate })}</p>
        </div>
        
        <div className="bg-blue-50 border border-blue-200 rounded compact-card text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Clock className="icon-sm text-blue-600" />
            <span className="text-xs font-medium text-blue-800">{t('common.tasksOverview.inProgress')}</span>
          </div>
          <p className="text-lg font-bold text-blue-900">{taskMetrics.inProgress}</p>
          <p className="text-xs text-blue-600">{t('common.tasksOverview.inProgressDescription')}</p>
        </div>
        
        <div className="bg-red-50 border border-red-200 rounded compact-card text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <AlertTriangle className="icon-sm text-red-600" />
            <span className="text-xs font-medium text-red-800">{t('common.tasksOverview.overdue')}</span>
          </div>
          <p className="text-lg font-bold text-red-900">{taskMetrics.overdue}</p>
          <p className="text-xs text-red-600">{t('common.tasksOverview.overdueDescription')}</p>
        </div>
        
        <div className="bg-bg-secondary border border-border-secondary rounded compact-card text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Clock className="icon-sm text-gray-600" />
            <span className="text-xs font-medium text-text-secondary">{t('common.tasksOverview.pending')}</span>
          </div>
          <p className="text-lg font-bold text-text-primary">{taskMetrics.pending}</p>
          <p className="text-xs text-text-tertiary">{t('common.tasksOverview.pendingDescription')}</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-3">
        <div className="flex justify-between text-xs text-text-tertiary mb-1">
          <span>{t('common.tasksOverview.overallProgress')}</span>
          <span>{completionRate}%</span>
        </div>
        <div className="w-full bg-bg-secondary rounded-full h-1.5">
          <div 
            className="bg-green-600 h-1.5 rounded-full transition-all duration-300" 
            style={{ width: `${completionRate}%` }}
          ></div>
        </div>
      </div>

      {/* Total Tasks */}
      <div className="text-center text-sm text-text-tertiary">
        {t('common.tasksOverview.totalTasks', { count: taskMetrics.total })}
      </div>
    </div>
  )
}

export default TasksOverview
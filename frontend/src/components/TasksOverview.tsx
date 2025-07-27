import { CheckCircle, Clock, AlertTriangle, Target } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import LocalizedNumber from './LocalizedNumber'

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
        <Target className="icon-sm text-interactive-primary" />
        {t('common.tasksOverview.title')}
      </h3>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded compact-card text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <CheckCircle className="icon-sm text-green-600 dark:text-green-400" />
            <span className="text-xs font-medium text-green-800 dark:text-green-200">{t('common.tasksOverview.completed')}</span>
          </div>
          <p className="text-lg font-bold text-green-900 dark:text-green-100"><LocalizedNumber value={taskMetrics.completed} /></p>
          <p className="text-xs text-green-600 dark:text-green-400">{t('common.tasksOverview.completedDesc')}</p>
        </div>
        
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded compact-card text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Clock className="icon-sm text-blue-600 dark:text-blue-400" />
            <span className="text-xs font-medium text-blue-800 dark:text-blue-200">{t('common.tasksOverview.in_progress')}</span>
          </div>
          <p className="text-lg font-bold text-blue-900 dark:text-blue-100"><LocalizedNumber value={taskMetrics.inProgress} /></p>
          <p className="text-xs text-blue-600 dark:text-blue-400">{t('common.tasksOverview.in_progressDesc')}</p>
        </div>
        
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded compact-card text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <AlertTriangle className="icon-sm text-red-600 dark:text-red-400" />
            <span className="text-xs font-medium text-red-800 dark:text-red-200">{t('common.tasksOverview.upcoming')}</span>
          </div>
          <p className="text-lg font-bold text-red-900 dark:text-red-100"><LocalizedNumber value={taskMetrics.overdue} /></p>
          <p className="text-xs text-red-600 dark:text-red-400">{t('common.tasksOverview.upcomingDesc')}</p>
        </div>
        
        <div className="bg-bg-secondary border border-border-secondary rounded compact-card text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Clock className="icon-sm text-text-secondary" />
            <span className="text-xs font-medium text-text-secondary">{t('common.tasksOverview.upcoming')}</span>
          </div>
          <p className="text-lg font-bold text-text-primary"><LocalizedNumber value={taskMetrics.pending} /></p>
          <p className="text-xs text-text-tertiary">{t('common.tasksOverview.upcomingDesc')}</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-3">
        <div className="flex justify-between text-xs text-text-tertiary mb-1">
          <span>{t('common.tasksOverview.title')}</span>
          <span><LocalizedNumber value={completionRate} format="percentage" /></span>
        </div>
        <div className="w-full bg-bg-secondary rounded-full h-1.5">
          <div 
            className="bg-green-600 dark:bg-green-400 h-1.5 rounded-full transition-all duration-300" 
            style={{ width: `${completionRate}%` }}
          ></div>
        </div>
      </div>

      {/* Total Tasks */}
      <div className="text-center text-sm text-text-tertiary">
        {t('common.tasksOverview.viewDetails')}
      </div>
    </div>
  )
}

export default TasksOverview
import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { useLanguage } from '../../../hooks/useLanguage'
import { Server, MaintenanceTask, generateMaintenanceTasks } from '../../../data/mockServerData'

interface Props {
  servers: Server[]
}

const MaintenanceScheduler = ({ servers }: Props) => {
  const { t } = useTranslation('common')
  const { theme } = useTheme()
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'
  
  const [maintenanceTasks, setMaintenanceTasks] = useState<MaintenanceTask[]>([])
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [filterPriority, setFilterPriority] = useState<string>('all')
  const [showScheduleTask, setShowScheduleTask] = useState(false)
  const [selectedTask, setSelectedTask] = useState<MaintenanceTask | null>(null)

  useEffect(() => {
    const tasks = generateMaintenanceTasks(servers)
    setMaintenanceTasks(tasks)
  }, [servers])

  const getStatusColor = (status: MaintenanceTask['status']) => {
    const colors = {
      scheduled: { bg: 'bg-blue-100 dark:bg-blue-900/20', text: 'text-blue-600 dark:text-blue-400' },
      in_progress: { bg: 'bg-yellow-100 dark:bg-yellow-900/20', text: 'text-yellow-600 dark:text-yellow-400' },
      completed: { bg: 'bg-green-100 dark:bg-green-900/20', text: 'text-green-600 dark:text-green-400' },
      cancelled: { bg: 'bg-gray-100 dark:bg-gray-900/20', text: 'text-gray-600 dark:text-gray-400' },
      overdue: { bg: 'bg-red-100 dark:bg-red-900/20', text: 'text-red-600 dark:text-red-400' }
    }
    return colors[status]
  }

  const getPriorityColor = (priority: MaintenanceTask['priority']) => {
    const colors = {
      low: 'text-gray-600 dark:text-gray-400',
      medium: 'text-yellow-600 dark:text-yellow-400',
      high: 'text-orange-600 dark:text-orange-400',
      critical: 'text-red-600 dark:text-red-400'
    }
    return colors[priority]
  }

  const filteredTasks = maintenanceTasks.filter(task => {
    if (filterStatus !== 'all' && task.status !== filterStatus) return false
    if (filterPriority !== 'all' && task.priority !== filterPriority) return false
    return true
  })

  const getTaskMetrics = () => {
    const total = maintenanceTasks.length
    const scheduled = maintenanceTasks.filter(t => t.status === 'scheduled').length
    const inProgress = maintenanceTasks.filter(t => t.status === 'in_progress').length
    const completed = maintenanceTasks.filter(t => t.status === 'completed').length
    const overdue = maintenanceTasks.filter(t => t.status === 'overdue').length
    
    return { total, scheduled, inProgress, completed, overdue }
  }

  const metrics = getTaskMetrics()

  const renderCalendarView = () => {
    const today = new Date()
    const startOfWeek = new Date(today)
    startOfWeek.setDate(today.getDate() - today.getDay())
    
    const days = []
    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek)
      date.setDate(startOfWeek.getDate() + i)
      days.push(date)
    }

    return (
      <div className="grid grid-cols-7 gap-2">
        {days.map((day, index) => {
          const dayTasks = filteredTasks.filter(task => {
            const taskDate = new Date(task.scheduledDate)
            return taskDate.toDateString() === day.toDateString()
          })
          
          return (
            <div key={index} className={`p-3 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <p className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {day.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric' })}
              </p>
              <div className="space-y-1">
                {dayTasks.slice(0, 3).map((task, taskIndex) => (
                  <div
                    key={taskIndex}
                    className={`p-1 rounded text-xs cursor-pointer hover:opacity-80 ${
                      task.priority === 'critical' ? 'bg-red-500 text-white' :
                      task.priority === 'high' ? 'bg-orange-500 text-white' :
                      task.priority === 'medium' ? 'bg-yellow-500 text-white' :
                      'bg-gray-400 text-white'
                    }`}
                    onClick={() => setSelectedTask(task)}
                  >
                    {(task.title || task.type).substring(0, 15)}...
                  </div>
                ))}
                {dayTasks.length > 3 && (
                  <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    +{dayTasks.length - 3} more
                  </p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    )
  }

  return (
    <div className={`space-y-6 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Maintenance Overview */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.servers.maintenance.overview')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.maintenance.totalTasks')}
            </h4>
            <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {metrics.total}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.maintenance.scheduled')}
            </h4>
            <p className={`text-2xl font-bold text-blue-600`}>
              {metrics.scheduled}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.maintenance.inProgress')}
            </h4>
            <p className={`text-2xl font-bold text-yellow-600`}>
              {metrics.inProgress}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.maintenance.completed')}
            </h4>
            <p className={`text-2xl font-bold text-green-600`}>
              {metrics.completed}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.maintenance.overdue')}
            </h4>
            <p className={`text-2xl font-bold text-red-600`}>
              {metrics.overdue}
            </p>
          </div>
        </div>
      </div>

      {/* Calendar View */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('infrastructure.servers.maintenance.weekView')}
        </h3>
        {renderCalendarView()}
      </div>

      {/* Task List */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.servers.maintenance.taskList')}
          </h3>
          <div className="flex gap-2">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className={`px-4 py-2 rounded-lg border ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            >
              <option value="all">{t('common.allStatuses')}</option>
              <option value="scheduled">{t('infrastructure.servers.maintenance.status.scheduled')}</option>
              <option value="in_progress">{t('infrastructure.servers.maintenance.status.in_progress')}</option>
              <option value="completed">{t('infrastructure.servers.maintenance.status.completed')}</option>
              <option value="cancelled">{t('infrastructure.servers.maintenance.status.cancelled')}</option>
              <option value="overdue">{t('infrastructure.servers.maintenance.status.overdue')}</option>
            </select>
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className={`px-4 py-2 rounded-lg border ${
                theme === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            >
              <option value="all">{t('common.allPriorities')}</option>
              <option value="low">{t('infrastructure.servers.maintenance.priority.low')}</option>
              <option value="medium">{t('infrastructure.servers.maintenance.priority.medium')}</option>
              <option value="high">{t('infrastructure.servers.maintenance.priority.high')}</option>
              <option value="critical">{t('infrastructure.servers.maintenance.priority.critical')}</option>
            </select>
            <button
              onClick={() => setShowScheduleTask(true)}
              className={`px-4 py-2 rounded-lg ${
                theme === 'dark'
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-blue-500 hover:bg-blue-600 text-white'
              } transition-colors`}
            >
              {t('infrastructure.servers.maintenance.scheduleTask')}
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.maintenance.task')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.maintenance.server')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.maintenance.scheduledDate')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.maintenance.duration')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.maintenance.priority')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.maintenance.status')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.maintenance.downtime')}
                </th>
                <th className={`px-4 py-3 text-left text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.maintenance.actions')}
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredTasks.map((task) => {
                const server = servers.find(s => s.id === task.serverId)
                const statusColors = getStatusColor(task.status)
                return (
                  <tr key={task.id} className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                    <td className={`px-4 py-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                      <div>
                        <p className="text-sm font-medium">{task.title || task.type}</p>
                        <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                          {task.description}
                        </p>
                      </div>
                    </td>
                    <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                      {server?.hostname || 'Unknown'}
                    </td>
                    <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                      {new Date(task.scheduledDate).toLocaleDateString()}
                    </td>
                    <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                      {task.estimatedDuration}h
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-sm font-medium ${getPriorityColor(task.priority)}`}>
                        {t(`infrastructure.servers.maintenance.priority.${task.priority}`)}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusColors.bg} ${statusColors.text}`}>
                        {t(`infrastructure.servers.maintenance.status.${task.status}`)}
                      </span>
                    </td>
                    <td className={`px-4 py-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                      {task.requiredDowntime ? t('common.yes') : t('common.no')}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => setSelectedTask(task)}
                        className={`text-sm ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'} hover:underline mr-2`}
                      >
                        {t('common.view')}
                      </button>
                      {task.status === 'scheduled' && (
                        <button className={`text-sm ${theme === 'dark' ? 'text-green-400' : 'text-green-600'} hover:underline`}>
                          {t('common.start')}
                        </button>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Task Details Modal */}
      {selectedTask && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`p-6 rounded-lg shadow-xl max-w-2xl w-full ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {t('infrastructure.servers.maintenance.taskDetails')}
              </h3>
              <button
                onClick={() => setSelectedTask(null)}
                className={`text-2xl ${theme === 'dark' ? 'text-gray-400 hover:text-gray-300' : 'text-gray-600 hover:text-gray-700'}`}
              >
                ×
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <p className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {t('infrastructure.servers.maintenance.title')}
                </p>
                <p className={`text-lg ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {selectedTask.title || selectedTask.type}
                </p>
              </div>
              <div>
                <p className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {t('infrastructure.servers.maintenance.description')}
                </p>
                <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {selectedTask.description}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                    {t('infrastructure.servers.maintenance.assignedTeam')}
                  </p>
                  <p className={`${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {selectedTask.assignedTeam || selectedTask.assignedTo}
                  </p>
                </div>
                <div>
                  <p className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                    {t('infrastructure.servers.maintenance.dependencies')}
                  </p>
                  <p className={`${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {selectedTask.dependencies && selectedTask.dependencies.length > 0 ? selectedTask.dependencies.join(', ') : t('common.none')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Schedule Task Modal */}
      {showScheduleTask && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`p-6 rounded-lg shadow-xl max-w-2xl w-full ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {t('infrastructure.servers.maintenance.scheduleNewTask')}
            </h3>
            <div className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {t('infrastructure.servers.maintenance.taskType')}
                </label>
                <select className={`w-full px-4 py-2 rounded-lg border ${
                  theme === 'dark' 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}>
                  <option value="firmware_update">{t('infrastructure.servers.maintenance.type.firmware_update')}</option>
                  <option value="hardware_replacement">{t('infrastructure.servers.maintenance.type.hardware_replacement')}</option>
                  <option value="preventive">{t('infrastructure.servers.maintenance.type.preventive')}</option>
                  <option value="inspection">{t('infrastructure.servers.maintenance.type.inspection')}</option>
                  <option value="cleaning">{t('infrastructure.servers.maintenance.type.cleaning')}</option>
                </select>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setShowScheduleTask(false)}
                  className={`px-4 py-2 rounded-lg ${
                    theme === 'dark'
                      ? 'bg-gray-600 hover:bg-gray-700 text-white'
                      : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                  } transition-colors`}
                >
                  {t('common.cancel')}
                </button>
                <button
                  onClick={() => setShowScheduleTask(false)}
                  className={`px-4 py-2 rounded-lg ${
                    theme === 'dark'
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
                      : 'bg-blue-500 hover:bg-blue-600 text-white'
                  } transition-colors`}
                >
                  {t('common.schedule')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default MaintenanceScheduler
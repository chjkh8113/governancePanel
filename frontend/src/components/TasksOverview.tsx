import { CheckCircle, Clock, AlertTriangle, Target } from 'lucide-react'

interface TasksOverviewProps {
  className?: string
}

const TasksOverview = ({ className = "" }: TasksOverviewProps) => {
  const taskMetrics = {
    total: 156,
    completed: 89,
    inProgress: 31,
    overdue: 12,
    pending: 24
  }

  const completionRate = Math.round((taskMetrics.completed / taskMetrics.total) * 100)

  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-200 p-4 ${className}`}>
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <Target size={20} className="text-blue-600" />
        Tasks Overview
      </h3>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <CheckCircle size={16} className="text-green-600" />
            <span className="text-xs font-medium text-green-800">Completed</span>
          </div>
          <p className="text-xl font-bold text-green-900">{taskMetrics.completed}</p>
          <p className="text-xs text-green-600">{completionRate}% of total</p>
        </div>
        
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Clock size={16} className="text-blue-600" />
            <span className="text-xs font-medium text-blue-800">In Progress</span>
          </div>
          <p className="text-xl font-bold text-blue-900">{taskMetrics.inProgress}</p>
          <p className="text-xs text-blue-600">Active tasks</p>
        </div>
        
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <AlertTriangle size={16} className="text-red-600" />
            <span className="text-xs font-medium text-red-800">Overdue</span>
          </div>
          <p className="text-xl font-bold text-red-900">{taskMetrics.overdue}</p>
          <p className="text-xs text-red-600">Need attention</p>
        </div>
        
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Clock size={16} className="text-gray-600" />
            <span className="text-xs font-medium text-gray-800">Pending</span>
          </div>
          <p className="text-xl font-bold text-gray-900">{taskMetrics.pending}</p>
          <p className="text-xs text-gray-600">Awaiting start</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-3">
        <div className="flex justify-between text-xs text-gray-600 mb-1">
          <span>Overall Progress</span>
          <span>{completionRate}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-green-600 h-2 rounded-full transition-all duration-300" 
            style={{ width: `${completionRate}%` }}
          ></div>
        </div>
      </div>

      {/* Total Tasks */}
      <div className="text-center text-sm text-gray-500">
        Total Tasks: <span className="font-medium text-gray-900">{taskMetrics.total}</span>
      </div>
    </div>
  )
}

export default TasksOverview
import { AlertTriangle, Clock, User } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface ActionItem {
  id: number
  titleKey: string
  priority: 'high' | 'medium' | 'low'
  assignee: string
  dueDateKey: string
  dueDateValue?: number
  type: string
}

interface NeedsActionListProps {
  className?: string
}

const NeedsActionList = ({ className = "" }: NeedsActionListProps) => {
  const { t } = useTranslation()
  
  const actionItems: ActionItem[] = [
    {
      id: 1,
      titleKey: "common.needsActionList.tasks.serverMaintenance",
      priority: "high",
      assignee: "John Doe",
      dueDateKey: "common.needsActionList.dueToday",
      type: "Server"
    },
    {
      id: 2,
      titleKey: "common.needsActionList.tasks.updateBilling",
      priority: "high",
      assignee: "Jane Smith",
      dueDateKey: "common.needsActionList.dueToday",
      type: "Billing"
    },
    {
      id: 3,
      titleKey: "common.needsActionList.tasks.reviewCompliance",
      priority: "medium",
      assignee: "Mike Johnson",
      dueDateKey: "common.needsActionList.dueTomorrow",
      type: "Security"
    },
    {
      id: 4,
      titleKey: "common.needsActionList.tasks.resolveTicket",
      priority: "high",
      assignee: "Sarah Wilson",
      dueDateKey: "common.needsActionList.dueIn",
      dueDateValue: 2,
      type: "Support"
    }
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200'
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200'
      case 'low': return 'text-green-600 bg-green-50 border-green-200'
      default: return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }

  return (
    <div className={`bg-bg-primary rounded-lg shadow-sm border border-border-primary compact-card ${className}`}>
      <h3 className="text-sm font-semibold text-text-secondary mb-3 flex items-center gap-2">
        <AlertTriangle className="icon-sm text-red-600" />
        {t('common.needsActionList.title')}
      </h3>
      
      <div className="space-y-2 max-h-[200px] overflow-y-auto">
        {actionItems.map(item => (
          <div key={item.id} className={`border rounded compact-list-item ${getPriorityColor(item.priority)}`}>
            <div className="flex items-start justify-between mb-2">
              <h4 className="text-xs font-medium text-text-primary flex-1">{t(item.titleKey)}</h4>
              <span className={`text-xs px-1 py-0.5 rounded uppercase font-semibold ${
                item.priority === 'high' ? 'bg-red-100 text-red-700' :
                item.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                'bg-green-100 text-green-700'
              }`}>
                {t(`common.needsActionList.priority.${item.priority}`)}
              </span>
            </div>
            
            <div className="flex items-center gap-3 text-xs text-text-tertiary">
              <div className="flex items-center gap-1">
                <User className="icon-xs" />
                <span>{item.assignee}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="icon-xs" />
                <span>
                  {item.dueDateValue 
                    ? t(item.dueDateKey, { count: item.dueDateValue }) + ' ' + t('common.needsActionList.days')
                    : t(item.dueDateKey)
                  }
                </span>
              </div>
              <span className="text-text-tertiary">• {item.type}</span>
            </div>
          </div>
        ))}
      </div>
      
      <button className="w-full mt-2 text-xs text-blue-600 hover:text-blue-700 font-medium compact-btn-sm">
        {t('common.needsActionList.viewAll')} →
      </button>
    </div>
  )
}

export default NeedsActionList
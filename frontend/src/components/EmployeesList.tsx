import { User, UserCheck, UserX, Clock } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface Employee {
  id: number
  nameKey: string
  roleKey: string
  departmentKey: string
  status: 'online' | 'away' | 'offline'
  lastActivityKey: string
  lastActivityValue?: number
}

interface EmployeesListProps {
  className?: string
}

const EmployeesList = ({ className = "" }: EmployeesListProps) => {
  const { t } = useTranslation()
  const employees: Employee[] = [
    {
      id: 1,
      nameKey: "common.employeesList.employees.johnSmith.name",
      roleKey: "common.employeesList.employees.johnSmith.role",
      departmentKey: "common.employeesList.employees.johnSmith.department",
      status: "online",
      lastActivityKey: "common.employeesList.timeAgo.minAgo",
      lastActivityValue: 2
    },
    {
      id: 2,
      nameKey: "common.employeesList.employees.sarahJohnson.name",
      roleKey: "common.employeesList.employees.sarahJohnson.role",
      departmentKey: "common.employeesList.employees.sarahJohnson.department",
      status: "online",
      lastActivityKey: "common.employeesList.timeAgo.minAgo",
      lastActivityValue: 5
    },
    {
      id: 3,
      nameKey: "common.employeesList.employees.mikeChen.name",
      roleKey: "common.employeesList.employees.mikeChen.role",
      departmentKey: "common.employeesList.employees.mikeChen.department",
      status: "away",
      lastActivityKey: "common.employeesList.timeAgo.minAgo",
      lastActivityValue: 15
    },
    {
      id: 4,
      nameKey: "common.employeesList.employees.emilyDavis.name",
      roleKey: "common.employeesList.employees.emilyDavis.role",
      departmentKey: "common.employeesList.employees.emilyDavis.department",
      status: "online",
      lastActivityKey: "common.employeesList.timeAgo.minAgo",
      lastActivityValue: 1
    },
    {
      id: 5,
      nameKey: "common.employeesList.employees.robertWilson.name",
      roleKey: "common.employeesList.employees.robertWilson.role",
      departmentKey: "common.employeesList.employees.robertWilson.department",
      status: "offline",
      lastActivityKey: "common.employeesList.timeAgo.hoursAgo",
      lastActivityValue: 2
    }
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online':
        return <UserCheck className="icon-xs text-green-600" />
      case 'away':
        return <Clock className="icon-xs text-yellow-600" />
      case 'offline':
        return <UserX className="icon-xs text-gray-400" />
      default:
        return <User className="icon-xs text-gray-400" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500'
      case 'away': return 'bg-yellow-500'
      case 'offline': return 'bg-gray-400'
      default: return 'bg-gray-400'
    }
  }

  const onlineCount = employees.filter(emp => emp.status === 'online').length
  const totalCount = employees.length

  return (
    <div className={`bg-bg-primary rounded-lg shadow-sm border border-border-primary compact-card ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-text-secondary flex items-center gap-2">
          <User className="icon-sm text-blue-600" />
          {t('common.employeesList.title')}
        </h3>
        <div className="text-xs text-text-tertiary">
          {t('common.employeesList.onlineCount', { count: onlineCount, total: totalCount })}
        </div>
      </div>
      
      <div className="space-y-2 max-h-[240px] overflow-y-auto pr-1">
        {employees.map(employee => (
          <div key={employee.id} className="flex items-center gap-3 p-2 border border-border-secondary rounded-md hover:bg-bg-secondary transition-colors group">
            <div className="flex-shrink-0 relative">
              <div className="w-8 h-8 bg-bg-secondary rounded-full flex items-center justify-center">
                <User className="icon-sm text-text-tertiary" />
              </div>
              <div className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 ${getStatusColor(employee.status)} rounded-full border-2 border-bg-primary z-base`}></div>
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-xs font-medium text-text-primary truncate" title={t(employee.nameKey)}>
                  {t(employee.nameKey)}
                </p>
                {getStatusIcon(employee.status)}
              </div>
              <div className="mt-1 space-y-0.5">
                <p className="text-xs text-text-tertiary truncate" title={t(employee.roleKey)}>
                  {t(employee.roleKey)}
                </p>
                <p className="text-xs text-text-tertiary truncate" title={t(employee.departmentKey)}>
                  {t(employee.departmentKey)}
                </p>
              </div>
            </div>
            
            <div className="flex-shrink-0 text-right min-w-[60px]">
              <p className="text-xs text-text-tertiary whitespace-nowrap">{t(employee.lastActivityKey, { count: employee.lastActivityValue })}</p>
            </div>
          </div>
        ))}
      </div>
      
      <button className="w-full mt-2 text-xs text-blue-600 hover:text-blue-700 font-medium compact-btn-sm">
        {t('common.employeesList.viewAllEmployees')}
      </button>
    </div>
  )
}

export default EmployeesList
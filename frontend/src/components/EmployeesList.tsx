import { User, UserCheck, UserX, Clock } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import LocalizedNumber from './LocalizedNumber'

interface Employee {
  id: number
  nameKey: string
  roleKey: string
  departmentKey: string
  status: 'online' | 'away' | 'offline'
  lastActivityValue: number
  lastActivityUnit: 'min' | 'hours'
}

interface EmployeesListProps {
  className?: string
}

const EmployeesList = ({ className = "" }: EmployeesListProps) => {
  const { t } = useTranslation()
  
  const employees: Employee[] = [
    {
      id: 1,
      nameKey: "common.employeesList.employees.johnSmith",
      roleKey: "common.employeesList.roles.systemAdmin",
      departmentKey: "common.employeesList.departments.itOperations",
      status: "online",
      lastActivityValue: 2,
      lastActivityUnit: "min"
    },
    {
      id: 2,
      nameKey: "common.employeesList.employees.sarahJohnson",
      roleKey: "common.employeesList.roles.supportLead",
      departmentKey: "common.employeesList.departments.support",
      status: "online",
      lastActivityValue: 5,
      lastActivityUnit: "min"
    },
    {
      id: 3,
      nameKey: "common.employeesList.employees.mikeChen",
      roleKey: "common.employeesList.roles.securityAnalyst",
      departmentKey: "common.employeesList.departments.security",
      status: "away",
      lastActivityValue: 15,
      lastActivityUnit: "min"
    },
    {
      id: 4,
      nameKey: "common.employeesList.employees.emilyDavis",
      roleKey: "common.employeesList.roles.billingSpecialist",
      departmentKey: "common.employeesList.departments.finance",
      status: "online",
      lastActivityValue: 1,
      lastActivityUnit: "min"
    },
    {
      id: 5,
      nameKey: "common.employeesList.employees.robertWilson",
      roleKey: "common.employeesList.roles.devopsEngineer",
      departmentKey: "common.employeesList.departments.engineering",
      status: "offline",
      lastActivityValue: 2,
      lastActivityUnit: "hours"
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
          <span className="text-green-600 font-medium"><LocalizedNumber value={onlineCount} /></span>/<LocalizedNumber value={totalCount} /> {t('common.employeesList.online')}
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
              <p className="text-xs text-text-tertiary whitespace-nowrap">
                <LocalizedNumber value={employee.lastActivityValue} /> {t(`common.employeesList.lastActivity.${employee.lastActivityUnit}Ago`)}
              </p>
            </div>
          </div>
        ))}
      </div>
      
      <button className="w-full mt-2 text-xs text-blue-600 hover:text-blue-700 font-medium compact-btn-sm">
        {t('common.employeesList.viewAll')} →
      </button>
    </div>
  )
}

export default EmployeesList
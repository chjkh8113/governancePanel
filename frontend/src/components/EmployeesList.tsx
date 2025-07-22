import { User, UserCheck, UserX, Clock } from 'lucide-react'

interface Employee {
  id: number
  name: string
  role: string
  department: string
  status: 'online' | 'away' | 'offline'
  lastActivity: string
}

interface EmployeesListProps {
  className?: string
}

const EmployeesList = ({ className = "" }: EmployeesListProps) => {
  const employees: Employee[] = [
    {
      id: 1,
      name: "John Smith",
      role: "System Administrator",
      department: "IT Operations",
      status: "online",
      lastActivity: "2 min ago"
    },
    {
      id: 2,
      name: "Sarah Johnson",
      role: "Customer Support Lead",
      department: "Support",
      status: "online",
      lastActivity: "5 min ago"
    },
    {
      id: 3,
      name: "Mike Chen",
      role: "Security Analyst",
      department: "Security",
      status: "away",
      lastActivity: "15 min ago"
    },
    {
      id: 4,
      name: "Emily Davis",
      role: "Billing Specialist",
      department: "Finance",
      status: "online",
      lastActivity: "1 min ago"
    },
    {
      id: 5,
      name: "Robert Wilson",
      role: "DevOps Engineer",
      department: "Engineering",
      status: "offline",
      lastActivity: "2 hours ago"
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
          Employees List
        </h3>
        <div className="text-xs text-text-tertiary">
          <span className="text-green-600 font-medium">{onlineCount}</span>/{totalCount} online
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
                <p className="text-xs font-medium text-text-primary truncate" title={employee.name}>
                  {employee.name}
                </p>
                {getStatusIcon(employee.status)}
              </div>
              <div className="mt-1 space-y-0.5">
                <p className="text-xs text-text-tertiary truncate" title={employee.role}>
                  {employee.role}
                </p>
                <p className="text-xs text-text-tertiary truncate" title={employee.department}>
                  {employee.department}
                </p>
              </div>
            </div>
            
            <div className="flex-shrink-0 text-right min-w-[60px]">
              <p className="text-xs text-text-tertiary whitespace-nowrap">{employee.lastActivity}</p>
            </div>
          </div>
        ))}
      </div>
      
      <button className="w-full mt-2 text-xs text-blue-600 hover:text-blue-700 font-medium compact-btn-sm">
        View all employees →
      </button>
    </div>
  )
}

export default EmployeesList
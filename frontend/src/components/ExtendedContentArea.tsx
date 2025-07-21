import { FileText, Activity, Settings, Bell } from 'lucide-react'

interface ExtendedContentAreaProps {
  className?: string
}

const ExtendedContentArea = ({ className = "" }: ExtendedContentAreaProps) => {
  const contentItems = [
    {
      id: 1,
      type: 'System Alert',
      title: 'Server maintenance scheduled',
      description: 'Planned downtime for primary servers on Sunday 2:00 AM - 4:00 AM EST',
      icon: <Settings size={16} className="text-blue-600" />,
      time: '2 hours ago',
      status: 'info'
    },
    {
      id: 2,
      type: 'Performance Report',
      title: 'Monthly performance metrics available',
      description: 'View detailed analytics for customer satisfaction and system uptime',
      icon: <Activity size={16} className="text-green-600" />,
      time: '4 hours ago',
      status: 'success'
    },
    {
      id: 3,
      type: 'Documentation',
      title: 'New compliance guidelines published',
      description: 'Updated security protocols and data handling procedures are now available',
      icon: <FileText size={16} className="text-purple-600" />,
      time: '1 day ago',
      status: 'neutral'
    }
  ]

  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-200 p-4 ${className}`}>
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <Bell size={20} className="text-blue-600" />
        Extended Content Area
      </h3>
      
      <div className="space-y-3">
        {contentItems.map(item => (
          <div key={item.id} className="border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-0.5">
                {item.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs text-gray-500 uppercase font-medium">
                    {item.type}
                  </span>
                  <span className="text-xs text-gray-400">• {item.time}</span>
                </div>
                <h4 className="text-sm font-medium text-gray-900 mb-1">
                  {item.title}
                </h4>
                <p className="text-xs text-gray-600 line-clamp-2">
                  {item.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 pt-3 border-t border-gray-200">
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-500">3 of 12 items shown</span>
          <button className="text-blue-600 hover:text-blue-700 font-medium">
            View all updates →
          </button>
        </div>
      </div>
    </div>
  )
}

export default ExtendedContentArea
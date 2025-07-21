import { Menu, X, User, Bell, Settings, Languages } from 'lucide-react'
import { useDirection } from '../hooks/useDirection'

interface HeaderProps {
  isSidebarOpen: boolean
  onToggleSidebar: () => void
}

const Header = ({ isSidebarOpen, onToggleSidebar }: HeaderProps) => {
  const { setDirection, isRTL } = useDirection()

  const toggleDirection = () => {
    setDirection(isRTL ? 'ltr' : 'rtl')
  }

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 fixed top-0 left-0 right-0 z-50">
      <div className="flex items-center justify-between h-16 px-4">
        <div className="flex items-center gap-4">
          <button
            onClick={onToggleSidebar}
            className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 lg:hidden"
            aria-label="Toggle sidebar"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">BM</span>
            </div>
            <h1 className="text-xl font-semibold text-gray-900 hidden sm:block">
              Business Manager
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={toggleDirection}
            className={`p-2 rounded-md hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              isRTL ? 'text-blue-600 bg-blue-50' : 'text-gray-600'
            }`}
            title={`Switch to ${isRTL ? 'LTR' : 'RTL'} layout`}
          >
            <Languages size={20} />
          </button>
          <button className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <Bell size={20} />
          </button>
          <button className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <Settings size={20} />
          </button>
          <div className="flex items-center gap-2 ml-2 pl-2 border-l border-gray-200">
            <button className="flex items-center gap-2 p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <User size={20} />
              <span className="hidden sm:block text-sm font-medium">Admin</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
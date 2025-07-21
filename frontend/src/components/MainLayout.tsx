import { useState } from 'react'
import Header from './Header'
import Sidebar from './Sidebar'
import { useDirection } from '../hooks/useDirection'

interface MainLayoutProps {
  children: React.ReactNode
}

const MainLayout = ({ children }: MainLayoutProps) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const { isRTL } = useDirection()

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen)
  }

  const closeSidebar = () => {
    setIsSidebarOpen(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        isSidebarOpen={isSidebarOpen} 
        onToggleSidebar={toggleSidebar}
      />
      
      <div className="flex pt-16">
        <Sidebar 
          isOpen={isSidebarOpen} 
          onClose={closeSidebar}
        />
        
        <main className={`flex-1 transition-all duration-300 ease-in-out ${
          isRTL ? 'lg:mr-64' : 'lg:ml-64'
        }`}>
          <div className="p-3 lg:p-6">
            <div className="max-w-full mx-auto">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default MainLayout
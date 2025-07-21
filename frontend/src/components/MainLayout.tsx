import { useState } from 'react'
import Header from './Header'
import Sidebar from './Sidebar'

interface MainLayoutProps {
  children: React.ReactNode
}

const MainLayout = ({ children }: MainLayoutProps) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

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
      
      <div className="flex pt-16 min-h-screen">
        <Sidebar 
          isOpen={isSidebarOpen} 
          onClose={closeSidebar}
        />
        
        <main className="flex-1 transition-all duration-300 ease-in-out lg:ml-0 lg:mr-0">
          <div className="p-3 lg:p-6 h-full">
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
import { useState } from 'react'
import Header from './Header'
import HierarchicalSidebar from './HierarchicalSidebar'
import Breadcrumb from './Breadcrumb'
import RouteCompatibility from './RouteCompatibility'
import { SectionErrorBoundary, PageErrorBoundary } from './ErrorBoundary'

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
    <div className="min-h-screen bg-bg-secondary compact-ui">
      <RouteCompatibility />
      <SectionErrorBoundary
        onError={(error) => console.error('Header Error:', error)}
        showNavigation={false}
        showRetry={true}
      >
        <Header 
          isSidebarOpen={isSidebarOpen} 
          onToggleSidebar={toggleSidebar}
        />
      </SectionErrorBoundary>
      
      <div className="flex min-h-screen" style={{ paddingTop: 'var(--header-height)' }}>
        <SectionErrorBoundary
          onError={(error) => console.error('Sidebar Error:', error)}
          showNavigation={false}
          showRetry={true}
          fallback={
            <div className="w-64 bg-bg-primary border-r border-border-primary p-4">
              <div className="text-center text-text-secondary">
                <p className="text-sm">Navigation temporarily unavailable</p>
              </div>
            </div>
          }
        >
          <HierarchicalSidebar 
            isOpen={isSidebarOpen} 
            onClose={closeSidebar}
          />
        </SectionErrorBoundary>
        
        <main className="flex-1 transition-all duration-300 ease-in-out lg:ml-0 lg:mr-0">
          <div className="p-2 lg:p-4 h-full">
            <div className="max-w-full mx-auto">
              <PageErrorBoundary
                onError={(error) => console.error('Page Error:', error)}
                showNavigation={true}
                showRetry={true}
              >
                <Breadcrumb />
                {children}
              </PageErrorBoundary>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default MainLayout
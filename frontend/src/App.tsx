import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from './components/MainLayout'
import HomePage from './pages/HomePage'
import CurrentStatusHistoricalReports from './pages/CurrentStatusHistoricalReports'
import CustomerAnalyticsDashboard from './pages/CustomerAnalyticsDashboard'
import RevenueDashboard from './pages/RevenueDashboard'
import ServicesDashboard from './pages/ServicesDashboard'
import SalesDashboard from './pages/SalesDashboard'
import TopCustomersDashboard from './pages/TopCustomersDashboard'
import TotalRevenueDashboard from './pages/TotalRevenueDashboard'
import PaymentsDashboard from './pages/PaymentsDashboard'
import ExportDashboard from './pages/ExportDashboard'
import DataCentersDashboard from './pages/infrastructure/DataCentersDashboard'
<<<<<<< HEAD
import StorageDashboard from './pages/infrastructure/StorageDashboard'
import ServersDashboard from './pages/infrastructure/ServersDashboard'
=======
import ServersDashboard from './pages/infrastructure/ServersDashboard'
import StorageDashboard from './pages/infrastructure/StorageDashboard'
import TrafficDashboard from './pages/infrastructure/TrafficDashboard'
>>>>>>> origin/main
import { LanguageProvider } from './contexts/LanguageContext'
import { ThemeProvider } from './contexts/ThemeContext'
import { ErrorProvider } from './contexts/ErrorContext'
import { useError } from './hooks/useError'
import { ApplicationErrorBoundary, PageErrorBoundary } from './components/ErrorBoundary'
import { setGlobalErrorHandler } from './services/api'
import './config/i18n.config'

// Component to connect API error handler to Error Context
const ErrorHandler: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { addError } = useError()

  React.useEffect(() => {
    // Connect API service to global error handler
    setGlobalErrorHandler((error) => {
      addError({
        message: error.message || 'An unexpected error occurred',
        type: error.type || 'unknown',
        statusCode: error.statusCode,
        details: error.details,
        retryable: error.retryable
      })
    })
  }, [addError])

  return <>{children}</>
}

function App() {
  return (
    <ApplicationErrorBoundary
      onError={(error, errorInfo) => {
        // In production, send to error reporting service
        if (process.env.NODE_ENV === 'production') {
          // TODO: Send to error reporting service
          console.error('Application Error:', error, errorInfo)
        }
      }}
    >
      <ErrorProvider>
        <ThemeProvider>
          <LanguageProvider>
            <ErrorHandler>
              <Router>
                <MainLayout>
                  <Routes>
                    <Route path="/" element={<Navigate to="/home" replace />} />
                    <Route path="/home" element={
                      <PageErrorBoundary>
                        <HomePage />
                      </PageErrorBoundary>
                    } />
                    <Route path="/main-menu/current-status-historical-reports" element={
                      <PageErrorBoundary>
                        <CurrentStatusHistoricalReports />
                      </PageErrorBoundary>
                    } />
                    <Route path="/main-menu/customers" element={
                      <PageErrorBoundary>
                        <CustomerAnalyticsDashboard />
                      </PageErrorBoundary>
                    } />
                    <Route path="/main-menu/revenue" element={
                      <PageErrorBoundary>
                        <RevenueDashboard />
                      </PageErrorBoundary>
                    } />
                    <Route path="/main-menu/services" element={
                      <PageErrorBoundary>
                        <ServicesDashboard />
                      </PageErrorBoundary>
                    } />
                    <Route path="/main-menu/sales" element={
                      <PageErrorBoundary>
                        <SalesDashboard />
                      </PageErrorBoundary>
                    } />
                    <Route path="/main-menu/top-customers" element={
                      <PageErrorBoundary>
                        <TopCustomersDashboard />
                      </PageErrorBoundary>
                    } />
                    <Route path="/main-menu/total-revenue" element={
                      <PageErrorBoundary>
                        <TotalRevenueDashboard />
                      </PageErrorBoundary>
                    } />
                    <Route path="/main-menu/payments" element={
                      <PageErrorBoundary>
                        <PaymentsDashboard />
                      </PageErrorBoundary>
                    } />
                    <Route path="/main-menu/export" element={
                      <PageErrorBoundary>
                        <ExportDashboard />
                      </PageErrorBoundary>
                    } />
                    <Route path="/infrastructure/datacenters" element={
                      <PageErrorBoundary>
                        <DataCentersDashboard />
                      </PageErrorBoundary>
                    } />
<<<<<<< HEAD
                    <Route path="/infrastructure/storage" element={
                      <PageErrorBoundary>
                        <StorageDashboard />
                      </PageErrorBoundary>
                    } />
=======
>>>>>>> origin/main
                    <Route path="/infrastructure/servers" element={
                      <PageErrorBoundary>
                        <ServersDashboard />
                      </PageErrorBoundary>
                    } />
<<<<<<< HEAD
=======
                    <Route path="/infrastructure/storage" element={
                      <PageErrorBoundary>
                        <StorageDashboard />
                      </PageErrorBoundary>
                    } />
                    <Route path="/infrastructure/traffic" element={
                      <PageErrorBoundary>
                        <TrafficDashboard />
                      </PageErrorBoundary>
                    } />
>>>>>>> origin/main
                  </Routes>
                </MainLayout>
              </Router>
            </ErrorHandler>
          </LanguageProvider>
        </ThemeProvider>
      </ErrorProvider>
    </ApplicationErrorBoundary>
  )
}

export default App
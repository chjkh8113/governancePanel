import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from './components/MainLayout'
import HomePage from './pages/HomePage'
import CurrentStatusHistoricalReports from './pages/CurrentStatusHistoricalReports'
import CustomerAnalyticsDashboard from './pages/CustomerAnalyticsDashboard'
import { LanguageProvider } from './contexts/LanguageContext'
import './config/i18n.config'

function App() {
  return (
    <LanguageProvider>
      <Router>
        <MainLayout>
          <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/main-menu/current-status-historical-reports" element={<CurrentStatusHistoricalReports />} />
            <Route path="/main-menu/customers" element={<CustomerAnalyticsDashboard />} />
          </Routes>
        </MainLayout>
      </Router>
    </LanguageProvider>
  )
}

export default App
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import MainLayout from './components/MainLayout'
import HomePage from './pages/HomePage'
import CurrentStatusDashboard from './pages/CurrentStatusDashboard'
import { LanguageProvider } from './contexts/LanguageContext'
import './config/i18n.config'

function App() {
  return (
    <LanguageProvider>
      <Router>
        <MainLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/dashboard/current-status" element={<CurrentStatusDashboard />} />
          </Routes>
        </MainLayout>
      </Router>
    </LanguageProvider>
  )
}

export default App
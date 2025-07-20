import { useState, useEffect } from 'react'
import { apiService } from '../services/api'
import MetricsOverview from '../components/MetricsOverview'

function HomePage() {
  const [message, setMessage] = useState<string>('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchMessage = async () => {
      try {
        const data = await apiService.getHealth()
        setMessage(data.message)
      } catch (error) {
        setMessage('Failed to connect to backend')
      } finally {
        setLoading(false)
      }
    }

    fetchMessage()
  }, [])

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Business Dashboard
        </h1>
        <p className="text-gray-600">
          Welcome to your business management platform
        </p>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Key Performance Metrics
        </h2>
        <MetricsOverview />
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          System Status
        </h3>
        <div className="flex items-center gap-3">
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
              <span className="text-gray-600">Checking system health...</span>
            </>
          ) : (
            <>
              <div className={`w-3 h-3 rounded-full ${
                message === 'API is healthy' ? 'bg-green-500' : 'bg-red-500'
              }`}></div>
              <span className={`font-medium ${
                message === 'API is healthy' ? 'text-green-700' : 'text-red-700'
              }`}>
                {message === 'API is healthy' ? 'All systems operational' : 'System issues detected'}
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default HomePage
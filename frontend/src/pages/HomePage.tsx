import { useState, useEffect } from 'react'
import { apiService } from '../services/api'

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
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Full-Stack Application
        </h1>
        <div className="text-center">
          {loading ? (
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
          ) : (
            <p className="text-gray-600">{message}</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default HomePage
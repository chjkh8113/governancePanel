import { useState, useEffect } from 'react'
import { apiService } from '../services/api'
import MetricsOverview from '../components/MetricsOverview'
import RevenueChart from '../components/RevenueChart'
import { getMockRevenueData } from '../data/mockRevenueData'

function HomePage() {
  const [message, setMessage] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [timeFilter, setTimeFilter] = useState<'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly'>('monthly')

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

  const handleTimeFilterChange = (filter: string) => {
    setTimeFilter(filter as 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly')
  }

  const revenueData = getMockRevenueData(timeFilter)

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Business Dashboard
        </h1>
        <p className="text-gray-600 mb-6">
          Welcome to your business management platform
        </p>
        
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Key Performance Metrics
          </h2>
          <MetricsOverview />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="text-sm font-medium text-blue-800 mb-1">System Status</h3>
            <div className="flex items-center gap-2">
              {loading ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
              ) : (
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              )}
              <span className="text-sm text-blue-700">
                {loading ? 'Checking...' : message === 'API is healthy' ? 'Online' : 'Offline'}
              </span>
            </div>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h3 className="text-sm font-medium text-green-800 mb-1">Active Users</h3>
            <p className="text-2xl font-bold text-green-900">24</p>
          </div>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h3 className="text-sm font-medium text-yellow-800 mb-1">Pending Tasks</h3>
            <p className="text-2xl font-bold text-yellow-900">7</p>
          </div>
          
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <h3 className="text-sm font-medium text-purple-800 mb-1">Revenue</h3>
            <p className="text-2xl font-bold text-purple-900">$12.5k</p>
          </div>
        </div>
        
        {/* Revenue Chart Section */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Revenue Analytics
          </h2>
          <RevenueChart
            data={revenueData}
            timeFilter={timeFilter}
            showComparison={true}
            height={400}
            onTimeFilterChange={handleTimeFilterChange}
            loading={false}
            error={null}
          />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Recent Activity</h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="text-sm text-gray-600">New customer registered</span>
                <span className="text-xs text-gray-500">2m ago</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="text-sm text-gray-600">Payment received</span>
                <span className="text-xs text-gray-500">15m ago</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-gray-600">Support ticket resolved</span>
                <span className="text-xs text-gray-500">1h ago</span>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-2">
              <button className="bg-white border border-gray-200 rounded-lg p-3 text-left hover:bg-gray-50 transition-colors">
                <span className="text-sm font-medium text-gray-900">Add Customer</span>
              </button>
              <button className="bg-white border border-gray-200 rounded-lg p-3 text-left hover:bg-gray-50 transition-colors">
                <span className="text-sm font-medium text-gray-900">Create Invoice</span>
              </button>
              <button className="bg-white border border-gray-200 rounded-lg p-3 text-left hover:bg-gray-50 transition-colors">
                <span className="text-sm font-medium text-gray-900">View Reports</span>
              </button>
              <button className="bg-white border border-gray-200 rounded-lg p-3 text-left hover:bg-gray-50 transition-colors">
                <span className="text-sm font-medium text-gray-900">System Settings</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage
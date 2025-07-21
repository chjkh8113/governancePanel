import { useState, useEffect } from 'react'
import { apiService } from '../services/api'
import MetricsOverview from '../components/MetricsOverview'
import RevenueChart from '../components/RevenueChart'
import { getMockRevenueData } from '../data/mockRevenueData'
import { useDirection } from '../hooks/useDirection'

function HomePage() {
  const [message, setMessage] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [timeFilter, setTimeFilter] = useState<'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly'>('monthly')
  const { isRTL } = useDirection()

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
    <div className={`space-y-4 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Header Section */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 lg:p-6">
        <div className={`flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 ${
          isRTL ? 'text-right' : 'text-left'
        }`}>
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
              Business Dashboard
            </h1>
            <p className="text-gray-600">
              Welcome to your business management platform
            </p>
          </div>
          <div className="mt-4 lg:mt-0">
            <div className="flex items-center gap-2">
              {loading ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
              ) : (
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              )}
              <span className="text-sm text-gray-700">
                Status: {loading ? 'Checking...' : message === 'API is healthy' ? 'Online' : 'Offline'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Multi-column Grid Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        
        {/* Left Column (KPIs) - moves to right in RTL */}
        <div className={`xl:col-span-4 space-y-4 ${isRTL ? 'xl:order-3' : 'xl:order-1'}`}>
          {/* Key Performance Metrics */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Key Performance Metrics
            </h2>
            <MetricsOverview />
          </div>
          
          {/* Quick Stats Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <h3 className="text-xs font-medium text-blue-800 mb-1">Active Users</h3>
              <p className="text-xl font-bold text-blue-900">24</p>
              <p className="text-xs text-blue-600">+12% this week</p>
            </div>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <h3 className="text-xs font-medium text-yellow-800 mb-1">Pending Tasks</h3>
              <p className="text-xl font-bold text-yellow-900">7</p>
              <p className="text-xs text-yellow-600">Due today: 3</p>
            </div>
            
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
              <h3 className="text-xs font-medium text-purple-800 mb-1">Revenue</h3>
              <p className="text-xl font-bold text-purple-900">$12.5k</p>
              <p className="text-xs text-purple-600">MTD target: 80%</p>
            </div>
            
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <h3 className="text-xs font-medium text-green-800 mb-1">Conversion</h3>
              <p className="text-xl font-bold text-green-900">3.2%</p>
              <p className="text-xs text-green-600">+0.5% vs last month</p>
            </div>
          </div>
          
          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Quick Actions</h3>
            <div className="grid grid-cols-1 gap-2">
              <button className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-left hover:bg-gray-100 transition-colors group">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-900">Add Customer</span>
                  <span className="text-xs text-gray-500 group-hover:text-gray-700">→</span>
                </div>
              </button>
              <button className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-left hover:bg-gray-100 transition-colors group">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-900">Create Invoice</span>
                  <span className="text-xs text-gray-500 group-hover:text-gray-700">→</span>
                </div>
              </button>
              <button className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-left hover:bg-gray-100 transition-colors group">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-900">View Reports</span>
                  <span className="text-xs text-gray-500 group-hover:text-gray-700">→</span>
                </div>
              </button>
              <button className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-left hover:bg-gray-100 transition-colors group">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-900">System Settings</span>
                  <span className="text-xs text-gray-500 group-hover:text-gray-700">→</span>
                </div>
              </button>
            </div>
          </div>
        </div>
        
        {/* Center Column - Revenue Analytics - stays in center */}
        <div className={`xl:col-span-5 space-y-4 ${isRTL ? 'xl:order-2' : 'xl:order-2'}`}>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Revenue Analytics
            </h2>
            <RevenueChart
              data={revenueData}
              timeFilter={timeFilter}
              showComparison={true}
              height={350}
              onTimeFilterChange={handleTimeFilterChange}
              loading={false}
              error={null}
            />
          </div>
        </div>
        
        {/* Right Column (Activity) - moves to left in RTL */}
        <div className={`xl:col-span-3 space-y-4 ${isRTL ? 'xl:order-1' : 'xl:order-3'}`}>
          {/* Recent Activity */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Recent Activity</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900 truncate">New customer registered</p>
                  <p className="text-xs text-gray-500">John Doe - 2m ago</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900 truncate">Payment received</p>
                  <p className="text-xs text-gray-500">$2,340.00 - 15m ago</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900 truncate">Support ticket resolved</p>
                  <p className="text-xs text-gray-500">#T-1234 - 1h ago</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900 truncate">New order placed</p>
                  <p className="text-xs text-gray-500">Order #4567 - 2h ago</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-gray-500 rounded-full mt-2 flex-shrink-0"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900 truncate">System backup completed</p>
                  <p className="text-xs text-gray-500">Database - 3h ago</p>
                </div>
              </div>
            </div>
            
            <button className="w-full mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium">
              View all activity →
            </button>
          </div>
          
          {/* Performance Insights */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Insights</h3>
            <div className="space-y-3">
              <div className="bg-green-50 border-l-4 border-green-400 p-3">
                <p className="text-sm font-medium text-green-800">Revenue Goal</p>
                <p className="text-xs text-green-600">You're 80% towards your monthly target</p>
              </div>
              
              <div className="bg-blue-50 border-l-4 border-blue-400 p-3">
                <p className="text-sm font-medium text-blue-800">User Growth</p>
                <p className="text-xs text-blue-600">12% increase in active users this week</p>
              </div>
              
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3">
                <p className="text-sm font-medium text-yellow-800">Pending Tasks</p>
                <p className="text-xs text-yellow-600">3 high-priority tasks due today</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage
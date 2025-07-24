import { useState } from 'react'
import { TrendingUp, DollarSign, ShoppingCart, Calendar } from 'lucide-react'

const SalesDashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<'daily' | 'weekly' | 'monthly' | 'yearly'>('monthly')

  // Mock data for sales metrics
  const salesData = {
    totalSales: 2456789,
    totalOrders: 1234,
    averageOrderValue: 1992,
    conversionRate: 3.2,
    salesGrowth: 12.5,
    topProducts: [
      { name: 'VPS Premium', sales: 450, revenue: 225000 },
      { name: 'Storage Plus', sales: 320, revenue: 96000 },
      { name: 'Managed Hosting', sales: 280, revenue: 140000 },
      { name: 'Backup Service', sales: 180, revenue: 36000 }
    ],
    salesByChannel: [
      { channel: 'Direct Sales', percentage: 45 },
      { channel: 'Partner Network', percentage: 30 },
      { channel: 'Online Self-Service', percentage: 20 },
      { channel: 'Resellers', percentage: 5 }
    ]
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <ShoppingCart className="text-blue-600" size={28} aria-hidden="true" />
            Sales Dashboard
          </h1>
          <p className="text-gray-600 mt-1">
            Monitor sales performance and trends
          </p>
        </div>
        
        {/* Period Selector */}
        <div className="flex items-center gap-2">
          <Calendar className="text-gray-400" size={20} aria-hidden="true" />
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value as 'daily' | 'weekly' | 'monthly' | 'yearly')}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Select time period"
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="yearly">Yearly</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Sales */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Sales</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {formatCurrency(salesData.totalSales)}
              </p>
              <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                <TrendingUp size={16} />
                {salesData.salesGrowth}% from last period
              </p>
            </div>
            <DollarSign className="text-green-600" size={40} />
          </div>
        </div>

        {/* Total Orders */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Orders</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {salesData.totalOrders.toLocaleString()}
              </p>
              <p className="text-sm text-gray-500 mt-2">
                This {selectedPeriod}
              </p>
            </div>
            <ShoppingCart className="text-blue-600" size={40} />
          </div>
        </div>

        {/* Average Order Value */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Average Order Value</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {formatCurrency(salesData.averageOrderValue)}
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Per transaction
              </p>
            </div>
            <div className="text-purple-600 text-3xl font-bold">AOV</div>
          </div>
        </div>

        {/* Conversion Rate */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Conversion Rate</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {salesData.conversionRate}%
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Visitors to customers
              </p>
            </div>
            <div className="text-orange-600 text-3xl font-bold">CR</div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Products */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Top Products</h2>
          <div className="space-y-4">
            {salesData.topProducts.map((product, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-900">{product.name}</span>
                    <span className="text-sm text-gray-600">{product.sales} sales</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${(product.revenue / salesData.topProducts[0].revenue) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="ml-4 text-right">
                  <p className="text-sm font-semibold text-gray-900">
                    {formatCurrency(product.revenue)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sales by Channel */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Sales by Channel</h2>
          <div className="space-y-4">
            {salesData.salesByChannel.map((channel, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-900">{channel.channel}</span>
                    <span className="text-sm text-gray-600">{channel.percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-600 h-2 rounded-full"
                      style={{ width: `${channel.percentage}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Summary Message */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-blue-800">
          <strong>Sales Performance:</strong> Your sales are up {salesData.salesGrowth}% compared to the previous {selectedPeriod}. 
          Keep focusing on your top-performing products and channels to maintain this growth trajectory.
        </p>
      </div>
    </div>
  )
}

export default SalesDashboard
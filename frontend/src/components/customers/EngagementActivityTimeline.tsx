import { useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { 
  Calendar,
  ShoppingCart,
  HeadphonesIcon,
  DollarSign,
  FileText,
  Users,
  TrendingUp,
  Filter,
  Activity
} from 'lucide-react'
import { Customer, CustomerEngagement, ActivityEvent } from '../../services/mockTopCustomersData'

interface EngagementActivityTimelineProps {
  customers: Customer[]
  engagement: CustomerEngagement[]
  activities: ActivityEvent[]
  isLoading: boolean
}

type TimeRange = 'week' | 'month' | 'quarter' | 'year'
type ActivityFilter = 'all' | 'purchase' | 'upgrade' | 'support' | 'payment' | 'contract' | 'meeting'

const EngagementActivityTimeline = ({ 
  customers, 
  engagement,
  activities,
  isLoading 
}: EngagementActivityTimelineProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'
  const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null)
  const [timeRange, setTimeRange] = useState<TimeRange>('month')
  const [activityFilter, setActivityFilter] = useState<ActivityFilter>('all')
  const [showEngagementDetails, setShowEngagementDetails] = useState(false)

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString(isRTL ? 'fa-IR' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }


  const formatCurrency = (amount: number | undefined) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount ?? 0)
  }

  const formatNumber = (value: number | undefined) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US').format(value ?? 0)
  }

  // Filter activities by time range
  const getFilteredActivities = () => {
    const now = new Date()
    const startDate = new Date()
    
    switch (timeRange) {
      case 'week':
        startDate.setDate(now.getDate() - 7)
        break
      case 'month':
        startDate.setMonth(now.getMonth() - 1)
        break
      case 'quarter':
        startDate.setMonth(now.getMonth() - 3)
        break
      case 'year':
        startDate.setFullYear(now.getFullYear() - 1)
        break
    }

    let filtered = activities.filter(activity => 
      new Date(activity.date) >= startDate
    )

    if (selectedCustomer) {
      filtered = filtered.filter(activity => activity.customerId === selectedCustomer)
    }

    if (activityFilter !== 'all') {
      filtered = filtered.filter(activity => activity.type === activityFilter)
    }

    return filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }

  const filteredActivities = useMemo(getFilteredActivities, [activities, timeRange, selectedCustomer, activityFilter])

  // Get activity icon and color
  const getActivityIcon = (type: ActivityEvent['type']) => {
    switch (type) {
      case 'purchase':
        return { icon: ShoppingCart, color: 'text-green-600 bg-green-50' }
      case 'upgrade':
        return { icon: TrendingUp, color: 'text-blue-600 bg-blue-50' }
      case 'support':
        return { icon: HeadphonesIcon, color: 'text-orange-600 bg-orange-50' }
      case 'payment':
        return { icon: DollarSign, color: 'text-purple-600 bg-purple-50' }
      case 'contract':
        return { icon: FileText, color: 'text-indigo-600 bg-indigo-50' }
      case 'meeting':
        return { icon: Users, color: 'text-pink-600 bg-pink-50' }
      default:
        return { icon: Activity, color: 'text-gray-600 bg-gray-50' }
    }
  }

  // Calculate engagement metrics
  const engagementMetrics = useMemo(() => {
    if (!selectedCustomer) {
      // Overall metrics
      const totalLogins = engagement.reduce((sum, e) => sum + (e.portalVisitsLast30Days ?? 0), 0)
      const totalTickets = engagement.reduce((sum, e) => sum + (e.supportTickets?.total ?? 0), 0)
      const avgSatisfaction = engagement.reduce((sum, e) => sum + (e.supportTickets?.satisfaction ?? 0), 0) / engagement.length
      const totalMeetings = engagement.reduce((sum, e) => sum + (e.communications?.meetingsScheduled ?? 0), 0)
      
      return {
        avgLoginsPerCustomer: engagement.length > 0 ? totalLogins / engagement.length : 0,
        totalSupportTickets: totalTickets,
        avgSatisfaction: engagement.length > 0 ? avgSatisfaction : 0,
        totalMeetings,
        emailEngagementRate: engagement.reduce((sum, e) => 
          sum + ((e.communications?.emailsOpened ?? 0) / Math.max(e.communications?.emailsSent ?? 1, 1)), 0
        ) / engagement.length * 100
      }
    } else {
      // Customer-specific metrics
      const customerEngagement = engagement.find(e => e.customerId === selectedCustomer)
      if (!customerEngagement) return null
      
      return {
        portalVisits: customerEngagement.portalVisitsLast30Days ?? 0,
        apiUsage: customerEngagement.apiUsage ?? 0,
        supportTickets: customerEngagement.supportTickets ?? { total: 0, resolved: 0, satisfaction: 0 },
        communications: customerEngagement.communications ?? { emailsOpened: 0, emailsSent: 0, meetingsScheduled: 0 },
        lastLogin: customerEngagement.lastLogin ?? '',
        emailEngagementRate: ((customerEngagement.communications?.emailsOpened ?? 0) / 
          Math.max(customerEngagement.communications?.emailsSent ?? 1, 1)) * 100
      }
    }
  }, [engagement, selectedCustomer])

  // Group activities by date
  const groupedActivities = useMemo(() => {
    const groups: Record<string, ActivityEvent[]> = {}
    
    filteredActivities.forEach(activity => {
      const date = new Date(activity.date).toDateString()
      if (!groups[date]) {
        groups[date] = []
      }
      groups[date].push(activity)
    })
    
    return groups
  }, [filteredActivities])

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="animate-pulse" data-testid="loading-skeleton">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-6"></div>
          <div className="h-96 bg-gray-200 rounded"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Calendar className="text-blue-600" size={20} />
          {t('topCustomers.engagement.title')}
        </h2>
        
        <div className="flex items-center gap-4">
          {/* Customer Selector */}
          <select
            value={selectedCustomer || ''}
            onChange={(e) => setSelectedCustomer(e.target.value || null)}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">{t('topCustomers.engagement.allCustomers')}</option>
            {customers.map(customer => (
              <option key={customer.id} value={customer.id}>
                {customer.name}
              </option>
            ))}
          </select>
          
          {/* Time Range Selector */}
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as TimeRange)}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="week">{t('topCustomers.engagement.lastWeek')}</option>
            <option value="month">{t('topCustomers.engagement.lastMonth')}</option>
            <option value="quarter">{t('topCustomers.engagement.lastQuarter')}</option>
            <option value="year">{t('topCustomers.engagement.lastYear')}</option>
          </select>
          
          {/* Activity Filter */}
          <select
            value={activityFilter}
            onChange={(e) => setActivityFilter(e.target.value as ActivityFilter)}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">{t('topCustomers.engagement.allActivities')}</option>
            <option value="purchase">{t('topCustomers.engagement.purchases')}</option>
            <option value="upgrade">{t('topCustomers.engagement.upgrades')}</option>
            <option value="support">{t('topCustomers.engagement.support')}</option>
            <option value="payment">{t('topCustomers.engagement.payments')}</option>
            <option value="contract">{t('topCustomers.engagement.contracts')}</option>
            <option value="meeting">{t('topCustomers.engagement.meetings')}</option>
          </select>
          
          {/* Toggle Details */}
          <button
            onClick={() => setShowEngagementDetails(!showEngagementDetails)}
            className={`p-2 rounded-lg transition-colors ${
              showEngagementDetails ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
            }`}
          >
            <Filter size={16} />
          </button>
        </div>
      </div>

      {/* Engagement Metrics */}
      {showEngagementDetails && engagementMetrics && (
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          {selectedCustomer ? (
            // Customer-specific metrics
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div>
                <p className="text-xs text-gray-600">{t('topCustomers.engagement.portalVisits')}</p>
                <p className="text-lg font-semibold text-gray-900">{formatNumber(engagementMetrics.portalVisits ?? 0)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600">{t('topCustomers.engagement.apiCalls')}</p>
                <p className="text-lg font-semibold text-gray-900">{formatNumber(engagementMetrics.apiUsage ?? 0)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600">{t('topCustomers.engagement.supportTickets')}</p>
                <p className="text-lg font-semibold text-gray-900">
                  {engagementMetrics.supportTickets?.resolved ?? 0}/{engagementMetrics.supportTickets?.total ?? 0}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-600">{t('topCustomers.engagement.satisfaction')}</p>
                <p className="text-lg font-semibold text-gray-900">
                  {(engagementMetrics.supportTickets?.satisfaction ?? 0).toFixed(1)}/5
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-600">{t('topCustomers.engagement.lastLogin')}</p>
                <p className="text-sm font-medium text-gray-900">{engagementMetrics.lastLogin ? formatDate(engagementMetrics.lastLogin) : 'N/A'}</p>
              </div>
            </div>
          ) : (
            // Overall metrics
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div>
                <p className="text-xs text-gray-600">{t('topCustomers.engagement.avgLogins')}</p>
                <p className="text-lg font-semibold text-gray-900">
                  {(engagementMetrics.avgLoginsPerCustomer ?? 0).toFixed(1)}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-600">{t('topCustomers.engagement.totalTickets')}</p>
                <p className="text-lg font-semibold text-gray-900">
                  {formatNumber(engagementMetrics.totalSupportTickets ?? 0)}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-600">{t('topCustomers.engagement.avgSatisfaction')}</p>
                <p className="text-lg font-semibold text-gray-900">
                  {(engagementMetrics.avgSatisfaction ?? 0).toFixed(1)}/5
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-600">{t('topCustomers.engagement.totalMeetings')}</p>
                <p className="text-lg font-semibold text-gray-900">
                  {formatNumber(engagementMetrics.totalMeetings ?? 0)}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-600">{t('topCustomers.engagement.emailEngagement')}</p>
                <p className="text-lg font-semibold text-gray-900">
                  {(engagementMetrics.emailEngagementRate ?? 0).toFixed(0)}%
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Activity Timeline */}
      <div className="relative">
        {filteredActivities.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <Activity className="mx-auto mb-4 text-gray-300" size={48} />
            <p>{t('topCustomers.engagement.noActivities')}</p>
          </div>
        ) : (
          <div className="space-y-6">
            {Object.entries(groupedActivities).map(([date, dayActivities]) => (
              <div key={date}>
                {/* Date Header */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex-shrink-0 w-24 text-right">
                    <p className="text-sm font-medium text-gray-900">
                      {new Date(date).toLocaleDateString(isRTL ? 'fa-IR' : 'en-US', { 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </p>
                    <p className="text-xs text-gray-600">
                      {new Date(date).toLocaleDateString(isRTL ? 'fa-IR' : 'en-US', { 
                        weekday: 'short' 
                      })}
                    </p>
                  </div>
                  <div className="flex-grow h-px bg-gray-200"></div>
                </div>
                
                {/* Activities for the day */}
                <div className="ml-28 space-y-3">
                  {dayActivities.map((activity) => {
                    const customer = customers.find(c => c.id === activity.customerId)
                    const { icon: Icon, color } = getActivityIcon(activity.type)
                    
                    return (
                      <div key={activity.id} className="flex items-start gap-4">
                        {/* Time */}
                        <div className="flex-shrink-0 w-16 text-right">
                          <p className="text-xs text-gray-600">
                            {new Date(activity.date).toLocaleTimeString(isRTL ? 'fa-IR' : 'en-US', {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </p>
                        </div>
                        
                        {/* Activity Icon */}
                        <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center ${color}`}>
                          <Icon size={20} />
                        </div>
                        
                        {/* Activity Details */}
                        <div className="flex-grow bg-gray-50 rounded-lg p-4">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="text-sm font-medium text-gray-900">{activity.title}</h4>
                              <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                              {customer && (
                                <div className="flex items-center gap-2 mt-2">
                                  <img
                                    src={customer.logo}
                                    alt={customer.name}
                                    className="w-5 h-5 rounded"
                                  />
                                  <span className="text-xs text-gray-700">{customer.name}</span>
                                </div>
                              )}
                            </div>
                            {activity.value && (
                              <div className="text-right">
                                <p className="text-sm font-semibold text-gray-900">
                                  {formatCurrency(activity.value ?? 0)}
                                </p>
                                <p className={`text-xs ${
                                  activity.impact === 'positive' ? 'text-green-600' : 
                                  activity.impact === 'negative' ? 'text-red-600' : 
                                  'text-gray-600'
                                }`}>
                                  {t(`topCustomers.engagement.impact.${activity.impact}`)}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Summary Stats */}
      <div className="mt-6 pt-6 border-t border-gray-200 grid grid-cols-3 md:grid-cols-6 gap-4 text-center">
        <div>
          <p className="text-sm text-gray-600">{t('topCustomers.engagement.totalActivities')}</p>
          <p className="text-xl font-bold text-gray-900">{filteredActivities.length}</p>
        </div>
        <div>
          <p className="text-sm text-gray-600">{t('topCustomers.engagement.purchases')}</p>
          <p className="text-xl font-bold text-green-600">
            {filteredActivities.filter(a => a.type === 'purchase').length}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-600">{t('topCustomers.engagement.upgrades')}</p>
          <p className="text-xl font-bold text-blue-600">
            {filteredActivities.filter(a => a.type === 'upgrade').length}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-600">{t('topCustomers.engagement.support')}</p>
          <p className="text-xl font-bold text-orange-600">
            {filteredActivities.filter(a => a.type === 'support').length}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-600">{t('topCustomers.engagement.meetings')}</p>
          <p className="text-xl font-bold text-pink-600">
            {filteredActivities.filter(a => a.type === 'meeting').length}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-600">{t('topCustomers.engagement.totalValue')}</p>
          <p className="text-xl font-bold text-gray-900">
            {formatCurrency(
              filteredActivities
                .filter(a => a.value)
                .reduce((sum, a) => sum + (a.value || 0), 0)
            )}
          </p>
        </div>
      </div>
    </div>
  )
}

export default EngagementActivityTimeline
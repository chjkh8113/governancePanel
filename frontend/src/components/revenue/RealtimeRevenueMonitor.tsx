import { useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Activity, Bell, DollarSign, Clock, Pause, Play, Volume2, VolumeX, AlertCircle } from 'lucide-react'
import { RealtimeTransaction } from '../../services/mockTotalRevenueData'

interface RealtimeRevenueMonitorProps {
  transactions: RealtimeTransaction[]
  isLoading: boolean
}

const RealtimeRevenueMonitor = ({ transactions, isLoading }: RealtimeRevenueMonitorProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'
  const [isPaused, setIsPaused] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [alertThreshold, setAlertThreshold] = useState(10000)
  const [hourlyTotal, setHourlyTotal] = useState(0)
  const [dailyTotal, setDailyTotal] = useState(0)
  const [peakHour, setPeakHour] = useState<number | null>(null)
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp)
    return new Intl.DateTimeFormat(isRTL ? 'fa-IR' : 'en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).format(date)
  }

  // Calculate hourly and daily totals
  useEffect(() => {
    const now = new Date()
    const hourStart = new Date(now)
    hourStart.setMinutes(0, 0, 0)
    
    const dayStart = new Date(now)
    dayStart.setHours(0, 0, 0, 0)

    const hourlySum = transactions
      .filter(t => new Date(t.timestamp) >= hourStart)
      .reduce((sum, t) => sum + t.amount, 0)

    const dailySum = transactions
      .filter(t => new Date(t.timestamp) >= dayStart)
      .reduce((sum, t) => sum + t.amount, 0)

    setHourlyTotal(hourlySum)
    setDailyTotal(dailySum)

    // Calculate peak hour
    const hourlyBreakdown = new Map<number, number>()
    transactions.forEach(t => {
      const hour = new Date(t.timestamp).getHours()
      hourlyBreakdown.set(hour, (hourlyBreakdown.get(hour) || 0) + t.amount)
    })

    let maxHour = 0
    let maxRevenue = 0
    hourlyBreakdown.forEach((revenue, hour) => {
      if (revenue > maxRevenue) {
        maxRevenue = revenue
        maxHour = hour
      }
    })
    setPeakHour(maxHour)
  }, [transactions])

  // Auto-scroll effect
  useEffect(() => {
    if (!isPaused && scrollContainerRef.current) {
      const scrollInterval = setInterval(() => {
        if (scrollContainerRef.current) {
          scrollContainerRef.current.scrollTop += 1
        }
      }, 50)

      return () => clearInterval(scrollInterval)
    }
  }, [isPaused])

  // Play sound for large transactions
  useEffect(() => {
    if (soundEnabled && transactions.length > 0) {
      const latestTransaction = transactions[0]
      if (latestTransaction.amount >= alertThreshold) {
        // In a real app, play an actual sound
        console.log('Playing alert sound for large transaction')
      }
    }
  }, [transactions, soundEnabled, alertThreshold])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100 dark:bg-green-900'
      case 'pending': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900'
      case 'failed': return 'text-red-600 bg-red-100 dark:bg-red-900'
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900'
    }
  }

  const getServiceIcon = (service: string) => {
    const iconClass = 'w-4 h-4'
    switch (service.toLowerCase()) {
      case 'subscription':
        return <DollarSign className={iconClass} />
      case 'one-time':
        return <Bell className={iconClass} />
      default:
        return <Activity className={iconClass} />
    }
  }

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-6"></div>
          <div className="h-96 bg-gray-200 dark:bg-gray-700 rounded"></div>
        </div>
      </div>
    )
  }

  const dailyProgress = (dailyTotal / 1000000) * 100 // Assuming 1M daily target

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
          <Activity className="text-blue-600 dark:text-blue-400" size={20} />
          {t('totalRevenue.realtime.title')}
        </h3>

        <div className="flex items-center gap-2">
          {/* Alert Threshold */}
          <select
            value={alertThreshold}
            onChange={(e) => setAlertThreshold(Number(e.target.value))}
            className="px-3 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value={5000}>{t('totalRevenue.realtime.alert')} &gt; $5K</option>
            <option value={10000}>{t('totalRevenue.realtime.alert')} &gt; $10K</option>
            <option value={25000}>{t('totalRevenue.realtime.alert')} &gt; $25K</option>
            <option value={50000}>{t('totalRevenue.realtime.alert')} &gt; $50K</option>
          </select>

          {/* Sound Toggle */}
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`p-2 rounded-lg transition-colors ${
              soundEnabled 
                ? 'bg-blue-100 dark:bg-blue-900 text-blue-600' 
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
            }`}
          >
            {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>

          {/* Pause/Play */}
          <button
            onClick={() => setIsPaused(!isPaused)}
            className={`p-2 rounded-lg transition-colors ${
              isPaused 
                ? 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400' 
                : 'bg-blue-100 dark:bg-blue-900 text-blue-600'
            }`}
          >
            {isPaused ? <Play size={16} /> : <Pause size={16} />}
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Hourly Total */}
        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {t('totalRevenue.realtime.hourlyAccumulation')}
            </span>
            <Clock size={16} className="text-gray-400" />
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {formatCurrency(hourlyTotal)}
          </p>
        </div>

        {/* Daily Progress */}
        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {t('totalRevenue.realtime.dailyProgress')}
            </span>
            <span className="text-sm font-medium text-gray-900 dark:text-white">
              {dailyProgress.toFixed(1)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-2">
            <div
              className="bg-gradient-to-r from-blue-400 to-blue-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(dailyProgress, 100)}%` }}
            ></div>
          </div>
          <p className="text-sm font-medium text-gray-900 dark:text-white">
            {formatCurrency(dailyTotal)}
          </p>
        </div>

        {/* Peak Hour */}
        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {t('totalRevenue.realtime.peakHour')}
            </span>
            <Activity size={16} className="text-gray-400" />
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {peakHour !== null ? `${peakHour}:00` : '-'}
          </p>
        </div>
      </div>

      {/* Transaction Feed */}
      <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {t('totalRevenue.realtime.transactionFeed')}
          </h4>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-xs text-gray-600 dark:text-gray-400">
              {t('totalRevenue.realtime.live')}
            </span>
          </div>
        </div>

        <div 
          ref={scrollContainerRef}
          className="h-64 overflow-y-auto space-y-2 pr-2 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600"
        >
          {transactions.map((transaction) => (
            <div
              key={transaction.id}
              className={`p-3 bg-white dark:bg-gray-800 rounded-lg border transition-all duration-300 hover:shadow-md ${
                transaction.amount >= alertThreshold
                  ? 'border-yellow-400 dark:border-yellow-600'
                  : 'border-gray-200 dark:border-gray-700'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    {getServiceIcon(transaction.service)}
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {transaction.customerName}
                    </span>
                    {transaction.amount >= alertThreshold && (
                      <AlertCircle size={14} className="text-yellow-500" />
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-600 dark:text-gray-400">
                    <span>{formatTime(transaction.timestamp)}</span>
                    <span>•</span>
                    <span>{transaction.service}</span>
                    <span>•</span>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(transaction.status)}`}>
                      {t(`totalRevenue.realtime.status.${transaction.status}`)}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${
                    transaction.amount >= alertThreshold
                      ? 'text-lg text-yellow-600 dark:text-yellow-400'
                      : 'text-sm text-gray-900 dark:text-white'
                  }`}>
                    {formatCurrency(transaction.amount)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* System Status */}
      <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span className="text-xs text-gray-600 dark:text-gray-400">
            {t('totalRevenue.realtime.paymentGateway')}: {t('totalRevenue.realtime.operational')}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span className="text-xs text-gray-600 dark:text-gray-400">
            {t('totalRevenue.realtime.apiStatus')}: {t('totalRevenue.realtime.healthy')}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-600 dark:text-gray-400">
            {t('totalRevenue.realtime.avgProcessingTime')}: 1.2s
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-600 dark:text-gray-400">
            {t('totalRevenue.realtime.successRate')}: 98.5%
          </span>
        </div>
      </div>
    </div>
  )
}

export default RealtimeRevenueMonitor
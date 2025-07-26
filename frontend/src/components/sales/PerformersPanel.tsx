import { useTranslation } from 'react-i18next'
import { 
  Trophy, 
  AlertTriangle, 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  Users,
  Activity,
  Percent
} from 'lucide-react'
import { ServicePerformer } from '../../services/mockSalesData'

interface PerformersPanelProps {
  topPerformers: ServicePerformer[]
  underPerformers: ServicePerformer[]
  isLoading: boolean
}

const PerformersPanel = ({ topPerformers, underPerformers, isLoading }: PerformersPanelProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'

  const formatMetric = (performer: ServicePerformer) => {
    const value = Math.abs(performer.metric)
    
    switch (performer.metricType) {
      case 'revenueGrowth':
      case 'retentionRate':
      case 'churnRate':
      case 'utilization':
        return `${value.toFixed(1)}%`
      case 'revenueAmount':
        return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
          style: 'currency',
          currency: 'USD',
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
          notation: 'compact'
        }).format(value)
      case 'newCustomers':
        return value.toString()
      default:
        return value.toString()
    }
  }

  const getMetricIcon = (metricType: string) => {
    switch (metricType) {
      case 'revenueGrowth':
        return <TrendingUp size={16} />
      case 'revenueAmount':
        return <DollarSign size={16} />
      case 'newCustomers':
        return <Users size={16} />
      case 'retentionRate':
      case 'utilization':
        return <Activity size={16} />
      case 'churnRate':
        return <TrendingDown size={16} />
      default:
        return <Percent size={16} />
    }
  }

  const getMetricColor = (performer: ServicePerformer, isTop: boolean) => {
    if (isTop) {
      return 'text-green-600'
    }
    
    // For underperformers, some metrics are bad when high (like churn rate)
    if (performer.metricType === 'churnRate') {
      return 'text-red-600'
    }
    
    return 'text-orange-600'
  }

  const getChangeIndicator = (change: number, metricType: string) => {
    const isPositive = change > 0
    
    // For some metrics, negative change is good (like churn rate)
    const isGood = metricType === 'churnRate' ? !isPositive : isPositive
    
    return (
      <span className={`text-xs ${isGood ? 'text-green-600' : 'text-red-600'}`}>
        {isPositive ? '+' : ''}{change.toFixed(1)}
      </span>
    )
  }

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {[1, 2].map(i => (
          <div key={i} className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-4 sm:p-6">
            <div className="animate-pulse">
              <div className="h-6 bg-bg-tertiary rounded w-1/2 mb-4"></div>
              <div className="space-y-3">
                {[1, 2, 3, 4, 5].map(j => (
                  <div key={j} className="h-16 bg-bg-tertiary rounded"></div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  const PerformerCard = ({ performer, rank, isTop }: { 
    performer: ServicePerformer
    rank: number
    isTop: boolean 
  }) => (
    <div 
      className={`p-3 sm:p-4 rounded-lg border transition-all hover:shadow-md cursor-pointer ${
        isTop ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
      }`}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
          <div className={`flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 rounded-full ${
            isTop ? 'bg-green-600' : 'bg-red-600'
          } text-white text-xs sm:text-sm font-bold flex-shrink-0`}>
            {rank}
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-xs sm:text-sm font-semibold text-text-primary truncate">{performer.name}</h4>
            <p className="text-xs text-text-secondary">
              {t(`sales.performers.${performer.metricType}`)}
            </p>
          </div>
        </div>
        <div className={`${getMetricColor(performer, isTop)} flex-shrink-0`}>
          {getMetricIcon(performer.metricType)}
        </div>
      </div>
      
      <div className="flex items-end justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className={`text-lg sm:text-2xl font-bold ${getMetricColor(performer, isTop)} break-words`}>
            {formatMetric(performer)}
          </p>
          {performer.change !== 0 && (
            <p className="text-xs text-text-secondary mt-1">
              <span className="hidden sm:inline">{t('sales.performers.change')}: </span>
              {getChangeIndicator(performer.change, performer.metricType)}
            </p>
          )}
        </div>
        {performer.metricType === 'revenueAmount' && (
          <div className="text-right flex-shrink-0 hidden sm:block">
            <p className="text-xs text-text-secondary">
              {t('sales.performers.impact')}
            </p>
            <p className={`text-sm font-medium ${performer.change > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {performer.change > 0 ? '+' : ''}{new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
                style: 'currency',
                currency: 'USD',
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
                notation: 'compact'
              }).format(performer.change)}
            </p>
          </div>
        )}
      </div>
    </div>
  )

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
      {/* Top Performers */}
      <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-4 sm:p-6">
        <div className="flex items-center gap-2 mb-4 sm:mb-6">
          <Trophy className="text-yellow-500 flex-shrink-0" size={20} />
          <h3 className="text-base sm:text-lg font-semibold text-text-primary truncate">
            {t('sales.performers.topPerformers')}
          </h3>
        </div>
        
        <div className="space-y-2 sm:space-y-3">
          {topPerformers.map((performer) => (
            <PerformerCard
              key={performer.id}
              performer={performer}
              rank={performer.rank}
              isTop={true}
            />
          ))}
        </div>

        <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-interactive-primary/10 rounded-lg">
          <p className="text-xs sm:text-sm font-medium text-interactive-primary mb-1">
            {t('sales.performers.topInsight')}
          </p>
          <p className="text-xs text-interactive-primary">
            {t('sales.performers.topDescription')}
          </p>
        </div>
      </div>

      {/* Under Performers */}
      <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-4 sm:p-6">
        <div className="flex items-center gap-2 mb-4 sm:mb-6">
          <AlertTriangle className="text-red-500 flex-shrink-0" size={20} />
          <h3 className="text-base sm:text-lg font-semibold text-text-primary truncate">
            {t('sales.performers.underPerformers')}
          </h3>
        </div>
        
        <div className="space-y-2 sm:space-y-3">
          {underPerformers.map((performer) => (
            <PerformerCard
              key={performer.id}
              performer={performer}
              rank={performer.rank}
              isTop={false}
            />
          ))}
        </div>

        <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-amber-50 rounded-lg">
          <p className="text-xs sm:text-sm font-medium text-amber-900 mb-1">
            {t('sales.performers.attentionNeeded')}
          </p>
          <p className="text-xs text-amber-700">
            {t('sales.performers.underDescription')}
          </p>
        </div>
      </div>
    </div>
  )
}

export default PerformersPanel
import { useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { 
  Target,
  TrendingUp,
  AlertTriangle,
  Star,
  Calendar,
  CheckCircle,
  Clock,
  Briefcase,
  Award,
  MessageSquare,
  Zap,
  User
} from 'lucide-react'
import { Customer, StrategicAccount, CustomerMetrics, CustomerHealth } from '../../services/mockTopCustomersData'

interface StrategicAccountManagementProps {
  customers: Customer[]
  strategic: StrategicAccount[]
  metrics: CustomerMetrics[]
  health: CustomerHealth[]
  isLoading: boolean
}

type ViewMode = 'overview' | 'opportunities' | 'threats' | 'relationships' | 'actions'
type PriorityFilter = 'all' | 'high' | 'medium' | 'low'

const StrategicAccountManagement = ({ 
  customers, 
  strategic,
  metrics: _metrics,
  health,
  isLoading 
}: StrategicAccountManagementProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.dir() === 'rtl'
  const [viewMode, setViewMode] = useState<ViewMode>('overview')
  const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null)
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>('all')
  const [expandedOpportunity, setExpandedOpportunity] = useState<string | null>(null)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
      notation: amount >= 1000000 ? 'compact' : 'standard'
    }).format(amount)
  }

  const formatPercentage = (value: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value * 100) + '%'
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString(isRTL ? 'fa-IR' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  // Filter strategic accounts
  const filteredStrategic = useMemo(() => {
    let filtered = strategic

    if (selectedCustomer) {
      filtered = filtered.filter(s => s.customerId === selectedCustomer)
    }

    if (priorityFilter !== 'all') {
      filtered = filtered.filter(s => 
        s.nextActions.some(action => action.priority === priorityFilter)
      )
    }

    return filtered
  }, [strategic, selectedCustomer, priorityFilter])

  // Calculate strategic overview
  const strategicOverview = useMemo(() => {
    const totalOpportunities = filteredStrategic.reduce((sum, s) => 
      sum + s.expansionOpportunities.length, 0
    )
    const totalPotentialRevenue = filteredStrategic.reduce((sum, s) => 
      sum + s.expansionOpportunities.reduce((oppSum, opp) => 
        oppSum + (opp.estimatedRevenue * opp.probability), 0
      ), 0
    )
    const highThreatCount = filteredStrategic.reduce((sum, s) => 
      sum + s.competitiveThreats.filter(t => t.threatLevel === 'high').length, 0
    )
    const avgGrowthPotential = filteredStrategic.reduce((sum, s) => 
      sum + s.growthPotentialScore, 0
    ) / (filteredStrategic.length || 1)

    const actionsByPriority = {
      high: 0,
      medium: 0,
      low: 0
    }

    filteredStrategic.forEach(s => {
      s.nextActions.forEach(action => {
        actionsByPriority[action.priority]++
      })
    })

    return {
      totalOpportunities,
      totalPotentialRevenue,
      highThreatCount,
      avgGrowthPotential,
      actionsByPriority,
      totalAccounts: filteredStrategic.length
    }
  }, [filteredStrategic])

  // Get priority color
  const getPriorityColor = (priority: 'high' | 'medium' | 'low') => {
    switch (priority) {
      case 'high':
        return 'text-red-600 bg-red-50 border-red-200'
      case 'medium':
        return 'text-amber-600 bg-amber-50 border-amber-200'
      case 'low':
        return 'text-green-600 bg-green-50 border-green-200'
    }
  }

  // Get threat level color
  const getThreatLevelColor = (level: 'high' | 'medium' | 'low') => {
    switch (level) {
      case 'high':
        return 'text-red-600 bg-red-50'
      case 'medium':
        return 'text-amber-600 bg-amber-50'
      case 'low':
        return 'text-blue-600 bg-blue-50'
    }
  }

  // Get sentiment color
  const getSentimentColor = (sentiment: 'positive' | 'neutral' | 'negative') => {
    switch (sentiment) {
      case 'positive':
        return 'text-green-600'
      case 'neutral':
        return 'text-gray-600'
      case 'negative':
        return 'text-red-600'
    }
  }

  // Render overview
  const renderOverview = () => {
    return (
      <div className="space-y-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <Target className="text-purple-600" size={24} />
              <Star className="text-purple-600" size={16} />
            </div>
            <p className="text-sm text-purple-700">{t('topCustomers.strategic.totalAccounts')}</p>
            <p className="text-2xl font-bold text-purple-900">
              {strategicOverview.totalAccounts}
            </p>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="text-green-600" size={24} />
              <span className="text-sm font-medium text-green-600">
                {strategicOverview.totalOpportunities}
              </span>
            </div>
            <p className="text-sm text-green-700">{t('topCustomers.strategic.potentialRevenue')}</p>
            <p className="text-2xl font-bold text-green-900">
              {formatCurrency(strategicOverview.totalPotentialRevenue)}
            </p>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <AlertTriangle className="text-amber-600" size={24} />
              <span className="text-lg font-bold text-amber-900">
                {strategicOverview.highThreatCount}
              </span>
            </div>
            <p className="text-sm text-amber-700">{t('topCustomers.strategic.highThreats')}</p>
            <p className="text-xs text-amber-600 mt-1">
              {t('topCustomers.strategic.requiresAttention')}
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <Zap className="text-blue-600" size={24} />
              <div className="text-right">
                <p className="text-2xl font-bold text-blue-900">
                  {strategicOverview.avgGrowthPotential.toFixed(0)}
                </p>
                <p className="text-xs text-blue-600">/100</p>
              </div>
            </div>
            <p className="text-sm text-blue-700">{t('topCustomers.strategic.avgGrowthScore')}</p>
          </div>
        </div>

        {/* Top Strategic Accounts */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {t('topCustomers.strategic.topAccounts')}
          </h3>
          <div className="space-y-4">
            {filteredStrategic
              .sort((a, b) => b.growthPotentialScore - a.growthPotentialScore)
              .slice(0, 5)
              .map((account) => {
                const customer = customers.find(c => c.id === account.customerId)
                const customerHealth = health.find(h => h.customerId === account.customerId)
                const totalOpportunityValue = account.expansionOpportunities.reduce((sum, opp) => 
                  sum + (opp.estimatedRevenue * opp.probability), 0
                )
                
                return (
                  <div key={account.customerId} className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      {customer && (
                        <img
                          src={customer.logo}
                          alt={customer.name}
                          className="w-10 h-10 rounded-lg"
                        />
                      )}
                      <div>
                        <p className="font-medium text-gray-900">{customer?.name || 'Unknown'}</p>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-xs text-gray-600">
                            {t('topCustomers.strategic.opportunities')}: {account.expansionOpportunities.length}
                          </span>
                          <span className="text-xs text-gray-600">
                            {t('topCustomers.strategic.threats')}: {account.competitiveThreats.length}
                          </span>
                          {customerHealth && (
                            <span className={`text-xs ${
                              customerHealth.overallScore >= 85 ? 'text-green-600' :
                              customerHealth.overallScore >= 70 ? 'text-blue-600' :
                              'text-amber-600'
                            }`}>
                              {t('topCustomers.strategic.health')}: {customerHealth.overallScore.toFixed(0)}%
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2">
                        <div className="text-center">
                          <p className="text-2xl font-bold text-gray-900">
                            {account.growthPotentialScore.toFixed(0)}
                          </p>
                          <p className="text-xs text-gray-600">{t('topCustomers.strategic.score')}</p>
                        </div>
                        <div className="w-px h-12 bg-gray-300"></div>
                        <div className="text-center">
                          <p className="text-lg font-semibold text-green-600">
                            {formatCurrency(totalOpportunityValue)}
                          </p>
                          <p className="text-xs text-gray-600">{t('topCustomers.strategic.potential')}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
          </div>
        </div>

        {/* Action Summary */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {t('topCustomers.strategic.actionSummary')}
          </h3>
          <div className="grid grid-cols-3 gap-4">
            <div className={`rounded-lg border p-4 ${getPriorityColor('high')}`}>
              <div className="flex items-center justify-between mb-2">
                <AlertTriangle size={20} />
                <span className="text-2xl font-bold">
                  {strategicOverview.actionsByPriority.high}
                </span>
              </div>
              <p className="text-sm font-medium">{t('topCustomers.strategic.highPriority')}</p>
              <p className="text-xs mt-1">{t('topCustomers.strategic.immediate')}</p>
            </div>
            
            <div className={`rounded-lg border p-4 ${getPriorityColor('medium')}`}>
              <div className="flex items-center justify-between mb-2">
                <Clock size={20} />
                <span className="text-2xl font-bold">
                  {strategicOverview.actionsByPriority.medium}
                </span>
              </div>
              <p className="text-sm font-medium">{t('topCustomers.strategic.mediumPriority')}</p>
              <p className="text-xs mt-1">{t('topCustomers.strategic.thisWeek')}</p>
            </div>
            
            <div className={`rounded-lg border p-4 ${getPriorityColor('low')}`}>
              <div className="flex items-center justify-between mb-2">
                <Calendar size={20} />
                <span className="text-2xl font-bold">
                  {strategicOverview.actionsByPriority.low}
                </span>
              </div>
              <p className="text-sm font-medium">{t('topCustomers.strategic.lowPriority')}</p>
              <p className="text-xs mt-1">{t('topCustomers.strategic.scheduled')}</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Render opportunities view
  const renderOpportunities = () => {
    const allOpportunities = filteredStrategic.flatMap(s => 
      s.expansionOpportunities.map(opp => ({
        ...opp,
        customerId: s.customerId,
        customer: customers.find(c => c.id === s.customerId)
      }))
    ).sort((a, b) => (b.estimatedRevenue * b.probability) - (a.estimatedRevenue * a.probability))

    return (
      <div className="space-y-6">
        {/* Opportunity Pipeline */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {t('topCustomers.strategic.opportunityPipeline')}
          </h3>
          
          <div className="space-y-4">
            {allOpportunities.slice(0, 10).map((opp, index) => {
              const expectedValue = opp.estimatedRevenue * opp.probability
              const isExpanded = expandedOpportunity === `${opp.customerId}-${index}`
              
              return (
                <div key={`${opp.customerId}-${index}`} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div 
                    className="flex items-center justify-between cursor-pointer"
                    onClick={() => setExpandedOpportunity(isExpanded ? null : `${opp.customerId}-${index}`)}
                  >
                    <div className="flex items-center gap-4">
                      {opp.customer && (
                        <img
                          src={opp.customer.logo}
                          alt={opp.customer.name}
                          className="w-8 h-8 rounded"
                        />
                      )}
                      <div>
                        <p className="font-medium text-gray-900">{opp.type}</p>
                        <p className="text-sm text-gray-600">
                          {opp.customer?.name} • {opp.service}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-6">
                      <div className="text-center">
                        <p className="text-lg font-semibold text-gray-900">
                          {formatCurrency(opp.estimatedRevenue)}
                        </p>
                        <p className="text-xs text-gray-600">{t('topCustomers.strategic.estimated')}</p>
                      </div>
                      
                      <div className="text-center">
                        <p className={`text-lg font-semibold ${
                          opp.probability >= 0.7 ? 'text-green-600' :
                          opp.probability >= 0.4 ? 'text-blue-600' :
                          'text-amber-600'
                        }`}>
                          {formatPercentage(opp.probability)}
                        </p>
                        <p className="text-xs text-gray-600">{t('topCustomers.strategic.probability')}</p>
                      </div>
                      
                      <div className="text-center">
                        <p className="text-xl font-bold text-green-600">
                          {formatCurrency(expectedValue)}
                        </p>
                        <p className="text-xs text-gray-600">{t('topCustomers.strategic.expected')}</p>
                      </div>
                    </div>
                  </div>
                  
                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm font-medium text-gray-700 mb-2">
                            {t('topCustomers.strategic.opportunityDetails')}
                          </p>
                          <ul className="space-y-1 text-sm text-gray-600">
                            <li>• {t('topCustomers.strategic.currentMRR')}: {formatCurrency(Math.random() * 50000)}</li>
                            <li>• {t('topCustomers.strategic.expectedIncrease')}: {formatPercentage(Math.random() * 0.3)}</li>
                            <li>• {t('topCustomers.strategic.implementationTime')}: {Math.floor(Math.random() * 60) + 30} days</li>
                          </ul>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-700 mb-2">
                            {t('topCustomers.strategic.nextSteps')}
                          </p>
                          <ul className="space-y-1 text-sm text-gray-600">
                            <li>• {t('topCustomers.strategic.scheduleDemo')}</li>
                            <li>• {t('topCustomers.strategic.prepareProposal')}</li>
                            <li>• {t('topCustomers.strategic.alignStakeholders')}</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Opportunity Summary by Type */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {t('topCustomers.strategic.opportunityByType')}
          </h3>
          
          <div className="space-y-3">
            {['Service Upgrade', 'New Service', 'Contract Expansion', 'Add-on Features'].map(type => {
              const typeOpps = allOpportunities.filter(o => o.type === type)
              const totalValue = typeOpps.reduce((sum, o) => sum + (o.estimatedRevenue * o.probability), 0)
              const avgProbability = typeOpps.length > 0 
                ? typeOpps.reduce((sum, o) => sum + o.probability, 0) / typeOpps.length 
                : 0
              
              return (
                <div key={type} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Briefcase className="text-gray-600" size={20} />
                    <div>
                      <p className="font-medium text-gray-900">{type}</p>
                      <p className="text-sm text-gray-600">
                        {typeOpps.length} {t('topCustomers.strategic.opportunities')}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900">
                        {formatCurrency(totalValue)}
                      </p>
                      <p className="text-xs text-gray-600">{t('topCustomers.strategic.expected')}</p>
                    </div>
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full"
                        style={{ width: `${avgProbability * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  // Render threats view
  const renderThreats = () => {
    const allThreats = filteredStrategic.flatMap(s => 
      s.competitiveThreats.map(threat => ({
        ...threat,
        customerId: s.customerId,
        customer: customers.find(c => c.id === s.customerId)
      }))
    ).sort((a, b) => {
      const threatOrder = { high: 0, medium: 1, low: 2 }
      return threatOrder[a.threatLevel] - threatOrder[b.threatLevel]
    })

    return (
      <div className="space-y-6">
        {/* High Priority Threats */}
        {allThreats.filter(t => t.threatLevel === 'high').length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-3">
              <AlertTriangle className="text-red-600" size={24} />
              <p className="font-medium text-red-900">
                {t('topCustomers.strategic.highPriorityThreats', {
                  count: allThreats.filter(t => t.threatLevel === 'high').length
                })}
              </p>
            </div>
            <p className="text-sm text-red-700">
              {t('topCustomers.strategic.immediateAction')}
            </p>
          </div>
        )}

        {/* Threats List */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {t('topCustomers.strategic.competitiveThreats')}
          </h3>
          
          <div className="space-y-4">
            {allThreats.map((threat, index) => (
              <div key={`${threat.customerId}-${index}`} className="border rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    {threat.customer && (
                      <img
                        src={threat.customer.logo}
                        alt={threat.customer.name}
                        className="w-8 h-8 rounded"
                      />
                    )}
                    <div>
                      <p className="font-medium text-gray-900">{threat.customer?.name}</p>
                      <p className="text-sm text-gray-600 mt-1">
                        {t('topCustomers.strategic.competitorThreat', {
                          competitor: threat.competitor,
                          service: threat.service
                        })}
                      </p>
                      
                      <div className="mt-3 space-y-2">
                        <p className="text-sm font-medium text-gray-700">
                          {t('topCustomers.strategic.mitigationActions')}:
                        </p>
                        <ul className="space-y-1 text-sm text-gray-600">
                          <li className="flex items-center gap-2">
                            <CheckCircle className="text-green-600" size={14} />
                            {t('topCustomers.strategic.scheduleReview')}
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle className="text-green-600" size={14} />
                            {t('topCustomers.strategic.offerIncentives')}
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle className="text-green-600" size={14} />
                            {t('topCustomers.strategic.demonstrateValue')}
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${getThreatLevelColor(threat.threatLevel)}`}>
                    {t(`topCustomers.strategic.threatLevel.${threat.threatLevel}`)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Threat Analysis by Competitor */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {t('topCustomers.strategic.threatByCompetitor')}
          </h3>
          
          <div className="space-y-3">
            {Array.from(new Set(allThreats.map(t => t.competitor))).map(competitor => {
              const competitorThreats = allThreats.filter(t => t.competitor === competitor)
              const highThreats = competitorThreats.filter(t => t.threatLevel === 'high').length
              
              return (
                <div key={competitor} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{competitor}</p>
                    <p className="text-sm text-gray-600">
                      {competitorThreats.length} {t('topCustomers.strategic.accounts')} {t('topCustomers.strategic.atRisk')}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    {highThreats > 0 && (
                      <span className="text-sm font-medium text-red-600">
                        {highThreats} {t('topCustomers.strategic.high')}
                      </span>
                    )}
                    <div className="flex gap-1">
                      {competitorThreats.slice(0, 5).map((threat, i) => (
                        <div
                          key={i}
                          className={`w-2 h-8 rounded ${
                            threat.threatLevel === 'high' ? 'bg-red-500' :
                            threat.threatLevel === 'medium' ? 'bg-amber-500' :
                            'bg-blue-500'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  // Render relationships view
  const renderRelationships = () => {
    return (
      <div className="space-y-6">
        {filteredStrategic.map(account => {
          const customer = customers.find(c => c.id === account.customerId)
          
          return (
            <div key={account.customerId} className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-4 mb-4">
                {customer && (
                  <img
                    src={customer.logo}
                    alt={customer.name}
                    className="w-10 h-10 rounded-lg"
                  />
                )}
                <div>
                  <h3 className="text-lg font-medium text-gray-900">{customer?.name}</h3>
                  <p className="text-sm text-gray-600">{customer?.segment}</p>
                </div>
              </div>
              
              <div className="space-y-3">
                {account.relationshipMap.map((relationship, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        <User className="text-gray-600" size={20} />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{relationship.contact}</p>
                        <p className="text-sm text-gray-600">{relationship.role}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <p className="text-sm font-medium text-gray-700">
                          {t('topCustomers.strategic.influence')}
                        </p>
                        <p className={`text-sm font-medium ${
                          relationship.influence === 'high' ? 'text-green-600' :
                          relationship.influence === 'medium' ? 'text-blue-600' :
                          'text-gray-600'
                        }`}>
                          {t(`topCustomers.strategic.influence.${relationship.influence}`)}
                        </p>
                      </div>
                      
                      <div className="text-center">
                        <p className="text-sm font-medium text-gray-700">
                          {t('topCustomers.strategic.sentiment')}
                        </p>
                        <p className={`text-sm font-medium ${getSentimentColor(relationship.sentiment)}`}>
                          {t(`topCustomers.strategic.sentiment.${relationship.sentiment}`)}
                        </p>
                      </div>
                      
                      <button className="p-2 text-gray-600 hover:text-gray-900 bg-white rounded-lg border border-gray-300">
                        <MessageSquare size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              {account.executiveNotes && (
                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm font-medium text-blue-900 mb-1">
                    {t('topCustomers.strategic.executiveNotes')}
                  </p>
                  <p className="text-sm text-blue-700">{account.executiveNotes}</p>
                </div>
              )}
            </div>
          )
        })}
      </div>
    )
  }

  // Render actions view
  const renderActions = () => {
    const allActions = filteredStrategic.flatMap(s => 
      s.nextActions.map(action => ({
        ...action,
        customerId: s.customerId,
        customer: customers.find(c => c.id === s.customerId)
      }))
    ).sort((a, b) => {
      const priorityOrder = { high: 0, medium: 1, low: 2 }
      return priorityOrder[a.priority] - priorityOrder[b.priority] || 
        new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
    })

    const overdueActions = allActions.filter(a => new Date(a.dueDate) < new Date())
    const upcomingActions = allActions.filter(a => {
      const dueDate = new Date(a.dueDate)
      const today = new Date()
      const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)
      return dueDate >= today && dueDate <= nextWeek
    })

    return (
      <div className="space-y-6">
        {/* Overdue Actions Alert */}
        {overdueActions.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="text-red-600" size={24} />
              <div>
                <p className="font-medium text-red-900">
                  {t('topCustomers.strategic.overdueActions', { count: overdueActions.length })}
                </p>
                <p className="text-sm text-red-700 mt-1">
                  {t('topCustomers.strategic.requiresImmediate')}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Actions Timeline */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {t('topCustomers.strategic.actionTimeline')}
          </h3>
          
          <div className="space-y-4">
            {allActions.map((action, index) => {
              const isOverdue = new Date(action.dueDate) < new Date()
              const daysUntilDue = Math.ceil((new Date(action.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
              
              return (
                <div key={`${action.customerId}-${index}`} className={`border rounded-lg p-4 ${
                  isOverdue ? 'border-red-200 bg-red-50' : 'border-gray-200'
                }`}>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      {action.customer && (
                        <img
                          src={action.customer.logo}
                          alt={action.customer.name}
                          className="w-8 h-8 rounded"
                        />
                      )}
                      <div>
                        <p className="font-medium text-gray-900">{action.action}</p>
                        <p className="text-sm text-gray-600 mt-1">
                          {action.customer?.name}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">
                          {formatDate(action.dueDate)}
                        </p>
                        <p className={`text-xs ${
                          isOverdue ? 'text-red-600' :
                          daysUntilDue <= 3 ? 'text-amber-600' :
                          'text-gray-600'
                        }`}>
                          {isOverdue 
                            ? t('topCustomers.strategic.overdue')
                            : t('topCustomers.strategic.dueIn', { days: daysUntilDue })
                          }
                        </p>
                      </div>
                      
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getPriorityColor(action.priority)}`}>
                        {t(`topCustomers.strategic.priority.${action.priority}`)}
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Action Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="text-gray-600" size={20} />
              <p className="font-medium text-gray-900">{t('topCustomers.strategic.thisWeek')}</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">{upcomingActions.length}</p>
            <p className="text-sm text-gray-600">{t('topCustomers.strategic.actionsScheduled')}</p>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Award className="text-gray-600" size={20} />
              <p className="font-medium text-gray-900">{t('topCustomers.strategic.completed')}</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {Math.floor(Math.random() * 20) + 10}
            </p>
            <p className="text-sm text-gray-600">{t('topCustomers.strategic.thisMonth')}</p>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Target className="text-gray-600" size={20} />
              <p className="font-medium text-gray-900">{t('topCustomers.strategic.successRate')}</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">87%</p>
            <p className="text-sm text-gray-600">{t('topCustomers.strategic.onTrack')}</p>
          </div>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="animate-pulse" role="status" data-testid="loading-skeleton">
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
          <Target className="text-blue-600" size={20} />
          {t('topCustomers.strategic.title')}
        </h2>
        
        <div className="flex items-center gap-4">
          {/* Customer Selector */}
          <select
            value={selectedCustomer || ''}
            onChange={(e) => setSelectedCustomer(e.target.value || null)}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">{t('topCustomers.strategic.allAccounts')}</option>
            {customers.map(customer => (
              <option key={customer.id} value={customer.id}>
                {customer.name}
              </option>
            ))}
          </select>
          
          {/* Priority Filter */}
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as PriorityFilter)}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">{t('topCustomers.strategic.allPriorities')}</option>
            <option value="high">{t('topCustomers.strategic.highPriority')}</option>
            <option value="medium">{t('topCustomers.strategic.mediumPriority')}</option>
            <option value="low">{t('topCustomers.strategic.lowPriority')}</option>
          </select>
          
          {/* View Mode Selector */}
          <select
            value={viewMode}
            onChange={(e) => setViewMode(e.target.value as ViewMode)}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="overview">{t('topCustomers.strategic.overviewView')}</option>
            <option value="opportunities">{t('topCustomers.strategic.opportunitiesView')}</option>
            <option value="threats">{t('topCustomers.strategic.threatsView')}</option>
            <option value="relationships">{t('topCustomers.strategic.relationshipsView')}</option>
            <option value="actions">{t('topCustomers.strategic.actionsView')}</option>
          </select>
        </div>
      </div>

      {/* View Content */}
      {viewMode === 'overview' && renderOverview()}
      {viewMode === 'opportunities' && renderOpportunities()}
      {viewMode === 'threats' && renderThreats()}
      {viewMode === 'relationships' && renderRelationships()}
      {viewMode === 'actions' && renderActions()}
    </div>
  )
}

export default StrategicAccountManagement
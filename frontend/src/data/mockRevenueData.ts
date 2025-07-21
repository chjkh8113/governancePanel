interface RevenueData {
  period: string
  timestamp: number
  current: number
  previous: number
  label: string
}

// Generate mock data for different time periods
const generateMockData = (
  timeFilter: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly',
  baseAmount = 50000
): RevenueData[] => {
  const data: RevenueData[] = []
  const now = new Date()
  let periods: number
  let dateGenerator: (index: number) => Date

  switch (timeFilter) {
    case 'daily':
      periods = 30 // Last 30 days
      dateGenerator = (i) => {
        const date = new Date(now)
        date.setDate(date.getDate() - (periods - 1 - i))
        return date
      }
      break
    case 'weekly':
      periods = 12 // Last 12 weeks
      dateGenerator = (i) => {
        const date = new Date(now)
        date.setDate(date.getDate() - (periods - 1 - i) * 7)
        return date
      }
      break
    case 'monthly':
      periods = 12 // Last 12 months
      dateGenerator = (i) => {
        const date = new Date(now)
        date.setMonth(date.getMonth() - (periods - 1 - i))
        return date
      }
      break
    case 'quarterly':
      periods = 8 // Last 8 quarters
      dateGenerator = (i) => {
        const date = new Date(now)
        date.setMonth(date.getMonth() - (periods - 1 - i) * 3)
        return date
      }
      break
    case 'yearly':
      periods = 5 // Last 5 years
      dateGenerator = (i) => {
        const date = new Date(now)
        date.setFullYear(date.getFullYear() - (periods - 1 - i))
        return date
      }
      break
  }

  for (let i = 0; i < periods; i++) {
    const date = dateGenerator(i)
    const timestamp = date.getTime()
    
    // Generate realistic revenue with some trends and seasonality
    const trendFactor = 1 + (i / periods) * 0.3 // 30% growth trend
    const seasonality = 1 + 0.2 * Math.sin((i / periods) * 2 * Math.PI) // ±20% seasonal variation
    const randomVariation = 0.8 + Math.random() * 0.4 // ±20% random variation
    
    const current = Math.round(baseAmount * trendFactor * seasonality * randomVariation)
    
    // Previous period data (offset by one period)
    const previousSeasonality = 1 + 0.2 * Math.sin(((i - 1) / periods) * 2 * Math.PI)
    const previousVariation = 0.8 + Math.random() * 0.4
    const previous = Math.round(baseAmount * (trendFactor * 0.9) * previousSeasonality * previousVariation)

    let label: string
    let period: string

    switch (timeFilter) {
      case 'daily':
        label = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
        period = date.toISOString().split('T')[0]
        break
      case 'weekly': {
        const weekStart = new Date(date)
        weekStart.setDate(date.getDate() - date.getDay())
        label = `Week of ${weekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`
        period = `${weekStart.getFullYear()}-W${Math.ceil((weekStart.getTime() - new Date(weekStart.getFullYear(), 0, 1).getTime()) / (7 * 24 * 60 * 60 * 1000))}`
        break
      }
      case 'monthly':
        label = date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
        period = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
        break
      case 'quarterly': {
        const quarter = Math.floor(date.getMonth() / 3) + 1
        label = `Q${quarter} ${date.getFullYear()}`
        period = `${date.getFullYear()}-Q${quarter}`
        break
      }
      case 'yearly':
        label = date.getFullYear().toString()
        period = date.getFullYear().toString()
        break
    }

    data.push({
      period,
      timestamp,
      current,
      previous,
      label
    })
  }

  return data
}

// Pre-generated mock data for each time filter
export const mockRevenueData = {
  daily: generateMockData('daily', 2500),     // $2.5K per day
  weekly: generateMockData('weekly', 17500),  // $17.5K per week
  monthly: generateMockData('monthly', 75000), // $75K per month
  quarterly: generateMockData('quarterly', 225000), // $225K per quarter
  yearly: generateMockData('yearly', 900000)  // $900K per year
}

// Additional mock scenarios for different business sizes
export const mockRevenueScenarios = {
  startup: {
    daily: generateMockData('daily', 500),
    weekly: generateMockData('weekly', 3500),
    monthly: generateMockData('monthly', 15000),
    quarterly: generateMockData('quarterly', 45000),
    yearly: generateMockData('yearly', 180000)
  },
  enterprise: {
    daily: generateMockData('daily', 25000),
    weekly: generateMockData('weekly', 175000),
    monthly: generateMockData('monthly', 750000),
    quarterly: generateMockData('quarterly', 2250000),
    yearly: generateMockData('yearly', 9000000)
  }
}

// Function to get mock data by time filter
export const getMockRevenueData = (
  timeFilter: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly',
  scenario: 'startup' | 'default' | 'enterprise' = 'default'
): RevenueData[] => {
  if (scenario === 'startup') {
    return mockRevenueScenarios.startup[timeFilter]
  }
  if (scenario === 'enterprise') {
    return mockRevenueScenarios.enterprise[timeFilter]
  }
  return mockRevenueData[timeFilter]
}

export type { RevenueData }
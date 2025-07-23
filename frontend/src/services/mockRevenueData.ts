// Mock revenue data service that simulates realistic revenue patterns

export interface DailyRevenue {
  date: string;
  revenue: number;
  recurring: number;
  oneTime: number;
  upgrades: number;
  services: number;
  refunds: number;
  currency: string;
}

export interface RevenueMetrics {
  mtdRevenue: number;
  monthlyTarget: number;
  targetAchievement: number;
  dailyRunRate: number;
  projectedMonthEnd: number;
  changeFromLastMonth: number;
  ytdRevenue: number;
  qtdRevenue: number;
}

export interface HealthIndicators {
  collectionEfficiency: number;
  onTimePaymentRate: number;
  avgDaysToPayment: number;
  refundsImpact: number;
  mrrQualityScore: number;
  currencyBreakdown: {
    IRR: number;
    USD: number;
    EUR: number;
  };
}

export interface ComparativeMetrics {
  weekOverWeek: {
    current: number;
    previous: number;
    change: number;
  };
  monthOverMonth: {
    current: number;
    previous: number;
    change: number;
  };
  quarterOverQuarter: {
    current: number;
    previous: number;
    change: number;
  };
  yearOverYear: {
    current: number;
    previous: number;
    change: number;
  };
}

// Helper to generate realistic daily revenue with patterns
const generateDailyRevenue = (date: Date, baseRevenue: number): DailyRevenue => {
  const dayOfWeek = date.getDay();
  const dayOfMonth = date.getDate();
  
  // Weekend effect (lower revenue)
  const weekendFactor = (dayOfWeek === 0 || dayOfWeek === 6) ? 0.6 : 1.0;
  
  // End of month boost (payment processing days)
  const endOfMonthFactor = (dayOfMonth >= 25 || dayOfMonth <= 5) ? 1.3 : 1.0;
  
  // Random variation (+/- 20%)
  const randomFactor = 0.8 + Math.random() * 0.4;
  
  // Holiday effect (for Persian calendar - Nowruz period)
  const month = date.getMonth();
  const isNowruz = month === 2 && dayOfMonth >= 20; // Late March
  const holidayFactor = isNowruz ? 0.3 : 1.0;
  
  const totalRevenue = baseRevenue * weekendFactor * endOfMonthFactor * randomFactor * holidayFactor;
  
  // Revenue breakdown
  const recurring = totalRevenue * 0.65; // 65% recurring
  const oneTime = totalRevenue * 0.20;   // 20% one-time
  const upgrades = totalRevenue * 0.10;  // 10% upgrades
  const services = totalRevenue * 0.05;  // 5% services
  const refunds = totalRevenue * 0.02;   // 2% refunds
  
  return {
    date: date.toISOString().split('T')[0],
    revenue: Math.round(totalRevenue - refunds),
    recurring: Math.round(recurring),
    oneTime: Math.round(oneTime),
    upgrades: Math.round(upgrades),
    services: Math.round(services),
    refunds: Math.round(refunds),
    currency: 'IRR'
  };
};

// Generate daily revenue data for a date range
export const generateRevenueData = (startDate: Date, endDate: Date): DailyRevenue[] => {
  const data: DailyRevenue[] = [];
  const currentDate = new Date(startDate);
  const baseRevenue = 1000000000; // 1 billion IRR base
  
  while (currentDate <= endDate) {
    data.push(generateDailyRevenue(currentDate, baseRevenue));
    currentDate.setDate(currentDate.getDate() + 1);
  }
  
  return data;
};

// Calculate revenue metrics from daily data
export const calculateMetrics = (dailyData: DailyRevenue[]): RevenueMetrics => {
  const mtdRevenue = dailyData.reduce((sum, day) => sum + day.revenue, 0);
  const daysInMonth = 30;
  const daysPassed = dailyData.length;
  const dailyRunRate = mtdRevenue / daysPassed;
  const projectedMonthEnd = dailyRunRate * daysInMonth;
  const monthlyTarget = 28000000000; // 28 billion IRR
  const targetAchievement = (mtdRevenue / monthlyTarget) * 100;
  
  // Calculate previous month's revenue for comparison (mock)
  const previousMonthRevenue = mtdRevenue * 0.85; // Assume 15% growth
  const changeFromLastMonth = ((mtdRevenue - previousMonthRevenue) / previousMonthRevenue) * 100;
  
  return {
    mtdRevenue,
    monthlyTarget,
    targetAchievement,
    dailyRunRate,
    projectedMonthEnd,
    changeFromLastMonth,
    ytdRevenue: mtdRevenue * 11.5, // Mock YTD
    qtdRevenue: mtdRevenue * 2.8   // Mock QTD
  };
};

// Generate health indicators
export const generateHealthIndicators = (): HealthIndicators => {
  return {
    collectionEfficiency: 94.5,      // 94.5% of invoiced amount collected
    onTimePaymentRate: 78.2,         // 78.2% payments on time
    avgDaysToPayment: 12.5,          // Average 12.5 days
    refundsImpact: -2.1,             // -2.1% impact from refunds
    mrrQualityScore: 87.3,           // 87.3% MRR quality score
    currencyBreakdown: {
      IRR: 85,  // 85% in Iranian Rial
      USD: 10,  // 10% in USD
      EUR: 5    // 5% in EUR
    }
  };
};

// Generate comparative metrics
export const generateComparativeMetrics = (currentRevenue: number): ComparativeMetrics => {
  return {
    weekOverWeek: {
      current: currentRevenue / 4,
      previous: (currentRevenue / 4) * 0.92,
      change: 8.7
    },
    monthOverMonth: {
      current: currentRevenue,
      previous: currentRevenue * 0.85,
      change: 17.6
    },
    quarterOverQuarter: {
      current: currentRevenue * 2.8,
      previous: currentRevenue * 2.8 * 0.88,
      change: 13.6
    },
    yearOverYear: {
      current: currentRevenue,
      previous: currentRevenue * 0.72,
      change: 38.9
    }
  };
};

// Main data fetching function
export const fetchRevenueData = async (period: string) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const endDate = new Date();
  let startDate = new Date();
  
  switch (period) {
    case 'today':
      startDate = new Date(endDate);
      break;
    case 'wtd': // Week to date
      startDate.setDate(endDate.getDate() - endDate.getDay());
      break;
    case 'mtd': // Month to date
      startDate.setDate(1);
      break;
    case 'qtd': { // Quarter to date
      const quarter = Math.floor(endDate.getMonth() / 3);
      startDate.setMonth(quarter * 3, 1);
      break;
    }
    case 'ytd': // Year to date
      startDate.setMonth(0, 1);
      break;
  }
  
  const dailyData = generateRevenueData(startDate, endDate);
  const metrics = calculateMetrics(dailyData);
  const healthIndicators = generateHealthIndicators();
  const comparativeMetrics = generateComparativeMetrics(metrics.mtdRevenue);
  
  return {
    dailyData,
    metrics,
    healthIndicators,
    comparativeMetrics,
    lastUpdated: new Date().toISOString()
  };
};
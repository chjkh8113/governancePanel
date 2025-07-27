// Mock data structure for Payments Dashboard
// This can be replaced with real API endpoints

export interface ExpenseData {
  today: number;
  mtd: number; // Month-to-Date
  qtd: number; // Quarter-to-Date
  ytd: number; // Year-to-Date
  budgetUtilization: number; // percentage
  burnRate: number; // daily average
  cashFlowImpact: number;
  currency: string;
  trends: {
    daily: number[];
    labels: string[];
  };
}

export interface CategoryBreakdown {
  id: string;
  name: string;
  amount: number;
  percentage: number;
  trend: number; // percentage change vs previous period
  subcategories?: CategoryBreakdown[];
}

export interface CostCenter {
  id: string;
  name: string;
  budget: number;
  actual: number;
  variance: number;
  variancePercentage: number;
  efficiency: number; // efficiency score 0-100
  headcount: number;
  costPerHead: number;
}

export interface Vendor {
  id: string;
  name: string;
  category: string;
  totalPaymentsMTD: number;
  totalPaymentsYTD: number;
  paymentTerms: string;
  contractStatus: 'active' | 'expiring' | 'expired';
  contractEndDate: string;
  performanceScore: number;
  riskLevel: 'low' | 'medium' | 'high';
}

export interface PaymentFlow {
  date: string;
  dailyTotal: number;
  weeklyAverage: number;
  monthlyObligations: number;
  paymentMethods: {
    bankTransfer: number;
    creditCard: number;
    automated: number;
    manual: number;
  };
  patterns: {
    peakDays: string[];
    lowDays: string[];
    seasonalFactor: number;
  };
}

export interface Budget {
  id: string;
  name: string;
  type: 'department' | 'category' | 'project';
  allocated: number;
  spent: number;
  remaining: number;
  utilizationPercentage: number;
  projectedOverrun: number;
  alerts: string[];
}

export interface CostOptimization {
  id: string;
  category: string;
  description: string;
  potentialSavings: number;
  implementationEffort: 'low' | 'medium' | 'high';
  priority: number;
  status: 'identified' | 'in-progress' | 'completed';
  wasteType?: string;
}

export interface ExpenseTrend {
  period: string;
  fixed: number;
  variable: number;
  recurring: number;
  oneTime: number;
  essential: number;
  discretionary: number;
  total: number;
  marginImpact: number;
}

export interface ControlPanelItem {
  id: string;
  type: 'approval' | 'exception' | 'alert';
  description: string;
  amount?: number;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  status: 'pending' | 'resolved' | 'escalated';
  timestamp: string;
  assignee?: string;
}

export interface StrategicInsight {
  id: string;
  category: string;
  insight: string;
  impact: number;
  recommendation: string;
  confidence: number; // 0-100
  dataPoints: number;
}

export interface OperationalTrend {
  metric: string;
  value: number;
  trend: 'up' | 'down' | 'stable';
  change: number;
  period: string;
}

export interface FinancialMetric {
  name: string;
  value: number;
  target: number;
  variance: number;
  status: 'on-track' | 'at-risk' | 'off-track';
}

// Generate mock data
const generateTrendData = (days: number) => {
  const data = [];
  const labels = [];
  const now = new Date();
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    labels.push(date.toLocaleDateString());
    data.push(Math.floor(Math.random() * 50000) + 100000);
  }
  
  return { daily: data, labels };
};

export const mockPaymentsData: {
  expenseOverview: ExpenseData;
  categories: CategoryBreakdown[];
  costCenters: CostCenter[];
  vendors: Vendor[];
  paymentFlows: PaymentFlow[];
  budgets: Budget[];
  optimizations: CostOptimization[];
  operationalTrends: OperationalTrend[];
  financialMetrics: FinancialMetric[];
  strategicInsights: StrategicInsight[];
  expenseTrends: ExpenseTrend[];
  controlPanel: ControlPanelItem[];
} = {
  expenseOverview: {
    today: 125000,
    mtd: 3750000,
    qtd: 11250000,
    ytd: 45000000,
    budgetUtilization: 78,
    burnRate: 125000,
    cashFlowImpact: -2500000,
    currency: 'USD',
    trends: generateTrendData(30)
  },
  
  categories: [
    {
      id: 'cat-1',
      name: 'Infrastructure',
      amount: 1500000,
      percentage: 40,
      trend: 5.2,
      subcategories: [
        { id: 'sub-1-1', name: 'Servers', amount: 800000, percentage: 21.3, trend: 3.1 },
        { id: 'sub-1-2', name: 'Datacenter', amount: 400000, percentage: 10.7, trend: 2.5 },
        { id: 'sub-1-3', name: 'Cloud Services', amount: 300000, percentage: 8, trend: 12.3 }
      ]
    },
    {
      id: 'cat-2',
      name: 'Bandwidth & Network',
      amount: 750000,
      percentage: 20,
      trend: -2.1,
      subcategories: []
    },
    {
      id: 'cat-3',
      name: 'Software Licenses',
      amount: 562500,
      percentage: 15,
      trend: 8.7,
      subcategories: []
    },
    {
      id: 'cat-4',
      name: 'Personnel',
      amount: 487500,
      percentage: 13,
      trend: 3.2,
      subcategories: []
    },
    {
      id: 'cat-5',
      name: 'Marketing',
      amount: 225000,
      percentage: 6,
      trend: 15.3,
      subcategories: []
    },
    {
      id: 'cat-6',
      name: 'Administrative',
      amount: 150000,
      percentage: 4,
      trend: -1.5,
      subcategories: []
    },
    {
      id: 'cat-7',
      name: 'Support & Maintenance',
      amount: 75000,
      percentage: 2,
      trend: 4.8,
      subcategories: []
    }
  ],
  
  costCenters: [
    {
      id: 'cc-1',
      name: 'IT/Infrastructure',
      budget: 2000000,
      actual: 1850000,
      variance: -150000,
      variancePercentage: -7.5,
      efficiency: 85,
      headcount: 45,
      costPerHead: 41111
    },
    {
      id: 'cc-2',
      name: 'Sales & Marketing',
      budget: 1000000,
      actual: 1120000,
      variance: 120000,
      variancePercentage: 12,
      efficiency: 72,
      headcount: 30,
      costPerHead: 37333
    },
    {
      id: 'cc-3',
      name: 'Customer Support',
      budget: 500000,
      actual: 480000,
      variance: -20000,
      variancePercentage: -4,
      efficiency: 90,
      headcount: 25,
      costPerHead: 19200
    },
    {
      id: 'cc-4',
      name: 'Operations',
      budget: 750000,
      actual: 720000,
      variance: -30000,
      variancePercentage: -4,
      efficiency: 88,
      headcount: 20,
      costPerHead: 36000
    },
    {
      id: 'cc-5',
      name: 'Administration',
      budget: 300000,
      actual: 310000,
      variance: 10000,
      variancePercentage: 3.3,
      efficiency: 75,
      headcount: 10,
      costPerHead: 31000
    }
  ],
  
  vendors: [
    {
      id: 'v-1',
      name: 'CloudTech Solutions',
      category: 'Infrastructure',
      totalPaymentsMTD: 850000,
      totalPaymentsYTD: 9200000,
      paymentTerms: 'Net 30',
      contractStatus: 'active',
      contractEndDate: '2026-12-31',
      performanceScore: 92,
      riskLevel: 'low'
    },
    {
      id: 'v-2',
      name: 'DataStream Networks',
      category: 'Bandwidth',
      totalPaymentsMTD: 420000,
      totalPaymentsYTD: 4800000,
      paymentTerms: 'Net 15',
      contractStatus: 'expiring',
      contractEndDate: '2025-03-31',
      performanceScore: 88,
      riskLevel: 'medium'
    },
    {
      id: 'v-3',
      name: 'SecureSoft Inc',
      category: 'Software',
      totalPaymentsMTD: 280000,
      totalPaymentsYTD: 3200000,
      paymentTerms: 'Annual',
      contractStatus: 'active',
      contractEndDate: '2026-06-30',
      performanceScore: 95,
      riskLevel: 'low'
    },
    {
      id: 'v-4',
      name: 'TechSupport Pro',
      category: 'Support',
      totalPaymentsMTD: 150000,
      totalPaymentsYTD: 1750000,
      paymentTerms: 'Net 45',
      contractStatus: 'active',
      contractEndDate: '2025-12-31',
      performanceScore: 85,
      riskLevel: 'low'
    },
    {
      id: 'v-5',
      name: 'MarketBoost Agency',
      category: 'Marketing',
      totalPaymentsMTD: 120000,
      totalPaymentsYTD: 1400000,
      paymentTerms: 'Net 30',
      contractStatus: 'expired',
      contractEndDate: '2024-12-31',
      performanceScore: 78,
      riskLevel: 'high'
    }
  ],
  
  paymentFlows: Array.from({ length: 30 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (29 - i));
    return {
      date: date.toISOString().split('T')[0],
      dailyTotal: Math.floor(Math.random() * 50000) + 100000,
      weeklyAverage: 875000,
      monthlyObligations: 3750000,
      paymentMethods: {
        bankTransfer: Math.floor(Math.random() * 30000) + 60000,
        creditCard: Math.floor(Math.random() * 10000) + 15000,
        automated: Math.floor(Math.random() * 20000) + 40000,
        manual: Math.floor(Math.random() * 5000) + 10000
      },
      patterns: {
        peakDays: ['Monday', 'Friday'],
        lowDays: ['Saturday', 'Sunday'],
        seasonalFactor: 1.2
      }
    };
  }),
  
  budgets: [
    {
      id: 'b-1',
      name: 'IT Infrastructure Budget',
      type: 'department' as const,
      allocated: 2000000,
      spent: 1850000,
      remaining: 150000,
      utilizationPercentage: 92.5,
      projectedOverrun: 0,
      alerts: []
    },
    {
      id: 'b-2',
      name: 'Marketing Campaign Budget',
      type: 'project' as const,
      allocated: 500000,
      spent: 520000,
      remaining: -20000,
      utilizationPercentage: 104,
      projectedOverrun: 50000,
      alerts: ['Budget exceeded by 4%', 'Projected overrun of $50,000']
    },
    {
      id: 'b-3',
      name: 'Software Licenses Budget',
      type: 'category' as const,
      allocated: 600000,
      spent: 562500,
      remaining: 37500,
      utilizationPercentage: 93.75,
      projectedOverrun: 15000,
      alerts: ['Approaching budget limit']
    },
    {
      id: 'b-4',
      name: 'Operations Budget',
      type: 'department' as const,
      allocated: 750000,
      spent: 720000,
      remaining: 30000,
      utilizationPercentage: 96,
      projectedOverrun: 25000,
      alerts: ['96% budget utilized', 'Review required']
    }
  ],
  
  optimizations: [
    {
      id: 'opt-1',
      category: 'Software',
      description: 'Consolidate duplicate software licenses',
      potentialSavings: 45000,
      implementationEffort: 'low',
      priority: 1,
      status: 'identified',
      wasteType: 'Duplicate subscriptions'
    },
    {
      id: 'opt-2',
      category: 'Infrastructure',
      description: 'Right-size underutilized servers',
      potentialSavings: 120000,
      implementationEffort: 'medium',
      priority: 2,
      status: 'in-progress',
      wasteType: 'Overprovisioned resources'
    },
    {
      id: 'opt-3',
      category: 'Services',
      description: 'Renegotiate vendor contracts',
      potentialSavings: 85000,
      implementationEffort: 'medium',
      priority: 3,
      status: 'identified',
      wasteType: 'Contract inefficiency'
    },
    {
      id: 'opt-4',
      category: 'Operations',
      description: 'Automate manual processes',
      potentialSavings: 200000,
      implementationEffort: 'high',
      priority: 4,
      status: 'identified',
      wasteType: 'Process inefficiency'
    }
  ],
  
  expenseTrends: Array.from({ length: 12 }, (_, i) => {
    const month = new Date();
    month.setMonth(month.getMonth() - (11 - i));
    return {
      period: month.toLocaleString('default', { month: 'short', year: 'numeric' }),
      fixed: 2000000 + Math.random() * 200000,
      variable: 1500000 + Math.random() * 500000,
      recurring: 3000000 + Math.random() * 300000,
      oneTime: Math.random() * 500000,
      essential: 3200000 + Math.random() * 400000,
      discretionary: 800000 + Math.random() * 200000,
      total: 3750000 + Math.random() * 500000,
      marginImpact: 15 + Math.random() * 5
    };
  }),
  
  controlPanel: [
    {
      id: 'cp-1',
      type: 'approval' as const,
      description: 'Infrastructure upgrade - $250,000',
      amount: 250000,
      urgency: 'high' as const,
      status: 'pending' as const,
      timestamp: new Date().toISOString(),
      assignee: 'CFO'
    },
    {
      id: 'cp-2',
      type: 'exception' as const,
      description: 'Unusual payment pattern detected - Marketing vendor',
      amount: 45000,
      urgency: 'medium' as const,
      status: 'pending' as const,
      timestamp: new Date(Date.now() - 3600000).toISOString()
    },
    {
      id: 'cp-3',
      type: 'alert' as const,
      description: 'Contract expiring - DataStream Networks',
      urgency: 'critical' as const,
      status: 'pending' as const,
      timestamp: new Date(Date.now() - 7200000).toISOString()
    },
    {
      id: 'cp-4',
      type: 'approval' as const,
      description: 'Annual software renewal - $180,000',
      amount: 180000,
      urgency: 'medium' as const,
      status: 'resolved' as const,
      timestamp: new Date(Date.now() - 86400000).toISOString(),
      assignee: 'IT Director'
    }
  ],
  
  operationalTrends: [
    {
      metric: 'Cost per Transaction',
      value: 2.45,
      trend: 'down' as const,
      change: -5.2,
      period: 'vs last month'
    },
    {
      metric: 'Processing Time',
      value: 1.8,
      trend: 'down' as const,
      change: -12.5,
      period: 'seconds avg'
    },
    {
      metric: 'Automation Rate',
      value: 78,
      trend: 'up' as const,
      change: 8.3,
      period: '% of payments'
    },
    {
      metric: 'Error Rate',
      value: 0.3,
      trend: 'stable' as const,
      change: 0.0,
      period: '% of transactions'
    }
  ],
  
  financialMetrics: [
    {
      name: 'Operating Margin',
      value: 22.5,
      target: 25.0,
      variance: -2.5,
      status: 'at-risk' as const
    },
    {
      name: 'Cash Conversion Cycle',
      value: 45,
      target: 40,
      variance: -5,
      status: 'off-track' as const
    },
    {
      name: 'Working Capital Ratio',
      value: 1.8,
      target: 1.5,
      variance: 0.3,
      status: 'on-track' as const
    },
    {
      name: 'Expense Ratio',
      value: 68,
      target: 70,
      variance: 2,
      status: 'on-track' as const
    }
  ],
  
  strategicInsights: [
    {
      id: 'si-1',
      category: 'Cost Reduction',
      insight: 'Infrastructure costs can be reduced by 15% through cloud optimization',
      impact: 2250000,
      recommendation: 'Implement auto-scaling and reserved instances strategy',
      confidence: 92,
      dataPoints: 1250
    },
    {
      id: 'si-2',
      category: 'Efficiency',
      insight: 'Automation can reduce operational costs by 20%',
      impact: 1500000,
      recommendation: 'Prioritize process automation in high-volume areas',
      confidence: 88,
      dataPoints: 850
    },
    {
      id: 'si-3',
      category: 'Investment',
      insight: 'ROI on marketing spend is declining',
      impact: -500000,
      recommendation: 'Reallocate budget to higher-performing channels',
      confidence: 85,
      dataPoints: 620
    },
    {
      id: 'si-4',
      category: 'Risk',
      insight: 'Vendor concentration risk is increasing',
      impact: 0,
      recommendation: 'Diversify vendor portfolio for critical services',
      confidence: 90,
      dataPoints: 450
    }
  ]
};
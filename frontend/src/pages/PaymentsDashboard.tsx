import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { format } from 'date-fns';
import { fa, enUS } from 'date-fns/locale';
import { mockPaymentsData } from '../services/mockPaymentsData';
import ExpenseOverview from '../components/payments/ExpenseOverview';
import ExpenseCategoryBreakdown from '../components/payments/ExpenseCategoryBreakdown';
import CostCenterAnalysis from '../components/payments/CostCenterAnalysis';
import VendorManagement from '../components/payments/VendorManagement';
import PaymentFlowAnalytics from '../components/payments/PaymentFlowAnalytics';
import BudgetMonitoring from '../components/payments/BudgetMonitoring';
import CostOptimizationInsights from '../components/payments/CostOptimizationInsights';
import OperationalExpenseTrends from '../components/payments/OperationalExpenseTrends';
import FinancialControlPanel from '../components/payments/FinancialControlPanel';
import StrategicCostIntelligence from '../components/payments/StrategicCostIntelligence';

interface DateRange {
  startDate: Date;
  endDate: Date;
}

interface FilterState {
  dateRange: DateRange;
  departments: string[];
  categories: string[];
  vendors: string[];
  amountRange: {
    min: number;
    max: number;
  };
  paymentMethods: string[];
  statuses: string[];
}

const PaymentsDashboard: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'fa';
  
  const [filters, setFilters] = useState<FilterState>({
    dateRange: {
      startDate: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
      endDate: new Date()
    },
    departments: [],
    categories: [],
    vendors: [],
    amountRange: {
      min: 0,
      max: Number.MAX_VALUE
    },
    paymentMethods: [],
    statuses: []
  });

  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<typeof mockPaymentsData | null>(null);

  useEffect(() => {
    // Simulate API call
    const loadData = async () => {
      setLoading(true);
      try {
        // In real implementation, this would be an API call with filters
        await new Promise(resolve => setTimeout(resolve, 500));
        setData(mockPaymentsData);
      } catch (error) {
        console.error('Error loading payments data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [filters]);

  const handleFilterChange = (newFilters: Partial<FilterState>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  // const formatDate = (date: Date) => {
  //   const locale = isRTL ? fa : enUS;
  //   return format(date, 'dd MMMM yyyy', { locale });
  // };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-interactive-primary"></div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-text-secondary">{t('common.errorLoadingData')}</p>
      </div>
    );
  }

  return (
    <div className={`p-6 space-y-6 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Header with Filters */}
      <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-4">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <h1 className="text-2xl font-bold text-text-primary">
            {t('payments.title')}
          </h1>
          
          {/* Quick Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            <button
              className="px-4 py-2 bg-bg-secondary text-text-primary rounded-lg hover:bg-bg-tertiary transition-colors"
              onClick={() => handleFilterChange({
                dateRange: {
                  startDate: new Date(),
                  endDate: new Date()
                }
              })}
            >
              {t('payments.filters.today')}
            </button>
            <button
              className="px-4 py-2 bg-bg-secondary text-text-primary rounded-lg hover:bg-bg-tertiary transition-colors"
              onClick={() => handleFilterChange({
                dateRange: {
                  startDate: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
                  endDate: new Date()
                }
              })}
            >
              {t('payments.filters.thisMonth')}
            </button>
            <button
              className="px-4 py-2 bg-bg-secondary text-text-primary rounded-lg hover:bg-bg-tertiary transition-colors"
              onClick={() => handleFilterChange({
                dateRange: {
                  startDate: new Date(new Date().getFullYear(), 0, 1),
                  endDate: new Date()
                }
              })}
            >
              {t('payments.filters.thisYear')}
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {/* Expense Overview - Full width on mobile, 2 cols on lg */}
        <div className="lg:col-span-2">
          <ExpenseOverview data={data.expenseOverview} filters={filters} />
        </div>

        {/* Expense Category Breakdown */}
        <div>
          <ExpenseCategoryBreakdown data={data.categoryBreakdown} filters={filters} />
        </div>

        {/* Cost Center Analysis */}
        <div className="lg:col-span-2 xl:col-span-1">
          <CostCenterAnalysis data={data.costCenters} filters={filters} />
        </div>

        {/* Vendor Management */}
        <div className="lg:col-span-2 xl:col-span-2">
          <VendorManagement data={data.vendors} filters={filters} />
        </div>

        {/* Payment Flow Analytics - Full width */}
        <div className="lg:col-span-2 xl:col-span-3">
          <PaymentFlowAnalytics data={data.paymentFlows} filters={filters} />
        </div>

        {/* Budget Monitoring */}
        <div className="lg:col-span-2 xl:col-span-2">
          <BudgetMonitoring data={data.budgets} filters={filters} />
        </div>

        {/* Cost Optimization Insights */}
        <div>
          <CostOptimizationInsights data={data.optimizations} filters={filters} />
        </div>

        {/* Operational Expense Trends */}
        <div className="lg:col-span-2 xl:col-span-2">
          <OperationalExpenseTrends data={data.expenseTrends} filters={filters} />
        </div>

        {/* Financial Control Panel */}
        <div>
          <FinancialControlPanel data={data.controlPanel} filters={filters} />
        </div>

        {/* Strategic Cost Intelligence - Full width */}
        <div className="lg:col-span-2 xl:col-span-3">
          <StrategicCostIntelligence data={data.strategicInsights} filters={filters} />
        </div>
      </div>
    </div>
  );
};

export default PaymentsDashboard;
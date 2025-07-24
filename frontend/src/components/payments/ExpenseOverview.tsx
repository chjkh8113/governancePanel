import React from 'react';
import { useTranslation } from 'react-i18next';
import { TrendingUp, TrendingDown, DollarSign, AlertTriangle } from 'lucide-react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import type { ExpenseData } from '../../services/mockPaymentsData';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface ExpenseOverviewProps {
  data: ExpenseData;
  filters: any;
}

const ExpenseOverview: React.FC<ExpenseOverviewProps> = ({ data }) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'fa';

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'currency',
      currency: data.currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatPercentage = (value: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'percent',
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }).format(value / 100);
  };

  const chartData = {
    labels: data.trends.labels,
    datasets: [
      {
        label: t('payments.expenseOverview.dailyExpenses'),
        data: data.trends.daily,
        borderColor: 'rgb(99, 102, 241)',
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        rtl: isRTL,
        labels: {
          font: {
            family: isRTL ? 'IRANSans' : 'Inter'
          }
        }
      },
      tooltip: {
        rtl: isRTL,
        callbacks: {
          label: (context: any) => {
            return `${context.dataset.label}: ${formatCurrency(context.parsed.y)}`;
          }
        }
      }
    },
    scales: {
      x: {
        reverse: isRTL,
        grid: {
          display: false
        },
        ticks: {
          font: {
            family: isRTL ? 'IRANSans' : 'Inter'
          }
        }
      },
      y: {
        position: (isRTL ? 'right' : 'left') as const,
        ticks: {
          callback: (value: any) => formatCurrency(value),
          font: {
            family: isRTL ? 'IRANSans' : 'Inter'
          }
        }
      }
    }
  };

  const getBudgetUtilizationColor = (utilization: number) => {
    if (utilization < 70) return 'text-status-success';
    if (utilization < 90) return 'text-status-warning';
    return 'text-status-error';
  };

  const gaugeStyle = {
    background: `conic-gradient(
      ${data.budgetUtilization < 70 ? '#10b981' : data.budgetUtilization < 90 ? '#f59e0b' : '#ef4444'} ${data.budgetUtilization * 3.6}deg,
      #e5e7eb ${data.budgetUtilization * 3.6}deg
    )`
  };

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
      <h2 className="text-xl font-semibold text-text-primary mb-6">
        {t('payments.expenseOverview.title')}
      </h2>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Today's Expenses */}
        <div className="bg-bg-secondary rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-text-secondary text-sm">
              {t('payments.expenseOverview.today')}
            </span>
            <DollarSign className="w-4 h-4 text-text-tertiary" />
          </div>
          <div className="text-2xl font-bold text-text-primary">
            {formatCurrency(data.today)}
          </div>
        </div>

        {/* MTD */}
        <div className="bg-bg-secondary rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-text-secondary text-sm">
              {t('payments.expenseOverview.mtd')}
            </span>
            <TrendingUp className="w-4 h-4 text-status-success" />
          </div>
          <div className="text-2xl font-bold text-text-primary">
            {formatCurrency(data.mtd)}
          </div>
        </div>

        {/* QTD */}
        <div className="bg-bg-secondary rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-text-secondary text-sm">
              {t('payments.expenseOverview.qtd')}
            </span>
            <TrendingUp className="w-4 h-4 text-text-tertiary" />
          </div>
          <div className="text-2xl font-bold text-text-primary">
            {formatCurrency(data.qtd)}
          </div>
        </div>

        {/* YTD */}
        <div className="bg-bg-secondary rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-text-secondary text-sm">
              {t('payments.expenseOverview.ytd')}
            </span>
            <TrendingUp className="w-4 h-4 text-text-tertiary" />
          </div>
          <div className="text-2xl font-bold text-text-primary">
            {formatCurrency(data.ytd)}
          </div>
        </div>
      </div>

      {/* Key Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {/* Budget Utilization Gauge */}
        <div className="bg-bg-secondary rounded-lg p-4 flex flex-col items-center">
          <h3 className="text-sm font-medium text-text-secondary mb-4">
            {t('payments.expenseOverview.budgetUtilization')}
          </h3>
          <div className="relative w-32 h-32 mb-2">
            <div 
              className="w-full h-full rounded-full"
              style={gaugeStyle}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className={`text-2xl font-bold ${getBudgetUtilizationColor(data.budgetUtilization)}`}>
                {formatPercentage(data.budgetUtilization)}
              </span>
            </div>
          </div>
          {data.budgetUtilization > 90 && (
            <div className="flex items-center text-status-error text-sm mt-2">
              <AlertTriangle className="w-4 h-4 mr-1" />
              {t('payments.expenseOverview.budgetWarning')}
            </div>
          )}
        </div>

        {/* Burn Rate */}
        <div className="bg-bg-secondary rounded-lg p-4">
          <h3 className="text-sm font-medium text-text-secondary mb-2">
            {t('payments.expenseOverview.burnRate')}
          </h3>
          <div className="text-2xl font-bold text-text-primary mb-1">
            {formatCurrency(data.burnRate)}
          </div>
          <span className="text-xs text-text-tertiary">
            {t('payments.expenseOverview.perDay')}
          </span>
        </div>

        {/* Cash Flow Impact */}
        <div className="bg-bg-secondary rounded-lg p-4">
          <h3 className="text-sm font-medium text-text-secondary mb-2">
            {t('payments.expenseOverview.cashFlowImpact')}
          </h3>
          <div className={`text-2xl font-bold ${data.cashFlowImpact < 0 ? 'text-status-error' : 'text-status-success'}`}>
            {formatCurrency(Math.abs(data.cashFlowImpact))}
          </div>
          <div className="flex items-center text-sm mt-1">
            {data.cashFlowImpact < 0 ? (
              <>
                <TrendingDown className="w-4 h-4 text-status-error mr-1" />
                <span className="text-status-error">{t('payments.expenseOverview.negative')}</span>
              </>
            ) : (
              <>
                <TrendingUp className="w-4 h-4 text-status-success mr-1" />
                <span className="text-status-success">{t('payments.expenseOverview.positive')}</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Expense Trend Chart */}
      <div className="bg-bg-secondary rounded-lg p-4">
        <h3 className="text-sm font-medium text-text-secondary mb-4">
          {t('payments.expenseOverview.trendChart')}
        </h3>
        <div className="h-64">
          <Line data={chartData} options={chartOptions} />
        </div>
      </div>
    </div>
  );
};

export default ExpenseOverview;
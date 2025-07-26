import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  TrendingUp, 
  CreditCard, 
  Building, 
  Zap, 
  Hand,
  Calendar,
  Info
} from 'lucide-react';
import { Line, Bar } from 'react-chartjs-2';
import type { PaymentFlow } from '../../services/mockPaymentsData';

interface PaymentFlowAnalyticsProps {
  data: PaymentFlow[];
  filters: Record<string, unknown>;
}

const PaymentFlowAnalytics: React.FC<PaymentFlowAnalyticsProps> = ({ data }) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'fa';
  const [viewMode, setViewMode] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  // const [selectedMethod, setSelectedMethod] = useState<'all' | 'bankTransfer' | 'creditCard' | 'automated' | 'manual'>('all');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat(isRTL ? 'fa-IR' : 'en-US', {
      month: 'short',
      day: 'numeric'
    }).format(date);
  };

  // Calculate aggregated data
  const totalPayments = data.reduce((sum, flow) => sum + flow.dailyTotal, 0);
  const avgDailyPayment = totalPayments / data.length;
  const peakPayment = Math.max(...data.map(flow => flow.dailyTotal));
  const lowPayment = Math.min(...data.map(flow => flow.dailyTotal));

  // Payment method totals
  const methodTotals = data.reduce((acc, flow) => {
    acc.bankTransfer += flow.paymentMethods.bankTransfer;
    acc.creditCard += flow.paymentMethods.creditCard;
    acc.automated += flow.paymentMethods.automated;
    acc.manual += flow.paymentMethods.manual;
    return acc;
  }, { bankTransfer: 0, creditCard: 0, automated: 0, manual: 0 });

  // Prepare chart data
  const flowChartData = {
    labels: data.map(flow => formatDate(flow.date)),
    datasets: [
      {
        label: t('payments.paymentFlow.totalPayments'),
        data: data.map(flow => flow.dailyTotal),
        borderColor: 'rgb(99, 102, 241)',
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const methodChartData = {
    labels: data.map(flow => formatDate(flow.date)),
    datasets: [
      {
        label: t('payments.paymentFlow.methods.bankTransfer'),
        data: data.map(flow => flow.paymentMethods.bankTransfer),
        backgroundColor: 'rgba(99, 102, 241, 0.8)',
        stack: 'Stack 0'
      },
      {
        label: t('payments.paymentFlow.methods.creditCard'),
        data: data.map(flow => flow.paymentMethods.creditCard),
        backgroundColor: 'rgba(139, 92, 246, 0.8)',
        stack: 'Stack 0'
      },
      {
        label: t('payments.paymentFlow.methods.automated'),
        data: data.map(flow => flow.paymentMethods.automated),
        backgroundColor: 'rgba(16, 185, 129, 0.8)',
        stack: 'Stack 0'
      },
      {
        label: t('payments.paymentFlow.methods.manual'),
        data: data.map(flow => flow.paymentMethods.manual),
        backgroundColor: 'rgba(245, 158, 11, 0.8)',
        stack: 'Stack 0'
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
        stacked: true,
        ticks: {
          callback: (value: any) => formatCurrency(value),
          font: {
            family: isRTL ? 'IRANSans' : 'Inter'
          }
        }
      }
    }
  };

  const getMethodIcon = (method: string) => {
    switch (method) {
      case 'bankTransfer':
        return <Building className="w-4 h-4" />;
      case 'creditCard':
        return <CreditCard className="w-4 h-4" />;
      case 'automated':
        return <Zap className="w-4 h-4" />;
      case 'manual':
        return <Hand className="w-4 h-4" />;
      default:
        return null;
    }
  };

  // Identify patterns
  const dayOfWeekTotals = data.reduce((acc, flow) => {
    const day = new Date(flow.date).getDay();
    acc[day] = (acc[day] || 0) + flow.dailyTotal;
    return acc;
  }, {} as Record<number, number>);

  const peakDayIndex = Object.entries(dayOfWeekTotals)
    .sort(([, a], [, b]) => b - a)[0]?.[0];
  const lowDayIndex = Object.entries(dayOfWeekTotals)
    .sort(([, a], [, b]) => a - b)[0]?.[0];

  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 gap-4">
        <h2 className="text-xl font-semibold text-text-primary">
          {t('payments.paymentFlow.title')}
        </h2>

        {/* View Mode Toggle */}
        <div className="flex gap-2">
          {(['daily', 'weekly', 'monthly'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                viewMode === mode
                  ? 'bg-interactive-primary text-white'
                  : 'bg-bg-secondary text-text-secondary hover:bg-bg-tertiary'
              }`}
            >
              {t(`payments.paymentFlow.view.${mode}`)}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-bg-secondary rounded-lg p-4">
          <div className="text-text-secondary text-sm mb-2">
            {t('payments.paymentFlow.avgDaily')}
          </div>
          <div className="text-2xl font-bold text-text-primary">
            {formatCurrency(avgDailyPayment)}
          </div>
        </div>

        <div className="bg-bg-secondary rounded-lg p-4">
          <div className="text-text-secondary text-sm mb-2">
            {t('payments.paymentFlow.peakPayment')}
          </div>
          <div className="text-2xl font-bold text-status-error">
            {formatCurrency(peakPayment)}
          </div>
        </div>

        <div className="bg-bg-secondary rounded-lg p-4">
          <div className="text-text-secondary text-sm mb-2">
            {t('payments.paymentFlow.lowPayment')}
          </div>
          <div className="text-2xl font-bold text-status-success">
            {formatCurrency(lowPayment)}
          </div>
        </div>

        <div className="bg-bg-secondary rounded-lg p-4">
          <div className="text-text-secondary text-sm mb-2">
            {t('payments.paymentFlow.automationRate')}
          </div>
          <div className="text-2xl font-bold text-text-primary">
            {((methodTotals.automated / totalPayments) * 100).toFixed(1)}%
          </div>
        </div>
      </div>

      {/* Payment Flow Chart */}
      <div className="bg-bg-secondary rounded-lg p-4 mb-6">
        <h3 className="text-sm font-medium text-text-secondary mb-4">
          {t('payments.paymentFlow.dailyTrend')}
        </h3>
        <div style={{ height: '300px' }}>
          <Line data={flowChartData} options={chartOptions} />
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Payment Method Distribution */}
        <div className="bg-bg-secondary rounded-lg p-4">
          <h3 className="text-sm font-medium text-text-secondary mb-4">
            {t('payments.paymentFlow.methodDistribution')}
          </h3>
          <div style={{ height: '250px' }}>
            <Bar data={methodChartData} options={chartOptions} />
          </div>
          
          {/* Method Summary */}
          <div className="grid grid-cols-2 gap-3 mt-4">
            {Object.entries(methodTotals).map(([method, total]) => (
              <div key={method} className="flex items-center justify-between p-2 bg-bg-primary rounded">
                <div className="flex items-center">
                  {getMethodIcon(method)}
                  <span className="ml-2 text-sm text-text-secondary">
                    {t(`payments.paymentFlow.methods.${method}`)}
                  </span>
                </div>
                <span className="text-sm font-medium text-text-primary">
                  {((total / totalPayments) * 100).toFixed(1)}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Patterns & Insights */}
        <div className="bg-bg-secondary rounded-lg p-4">
          <h3 className="text-sm font-medium text-text-secondary mb-4">
            {t('payments.paymentFlow.patterns')}
          </h3>
          
          <div className="space-y-4">
            {/* Peak Days */}
            <div className="p-3 bg-bg-primary rounded-lg">
              <div className="flex items-center mb-2">
                <TrendingUp className="w-4 h-4 text-status-success mr-2" />
                <span className="text-sm font-medium text-text-primary">
                  {t('payments.paymentFlow.peakDays')}
                </span>
              </div>
              <div className="text-sm text-text-secondary">
                {t(`common.days.${dayNames[Number(peakDayIndex)].toLowerCase()}`)}
              </div>
              <div className="text-xs text-text-tertiary mt-1">
                {t('payments.paymentFlow.peakDayAmount', { amount: formatCurrency(dayOfWeekTotals[Number(peakDayIndex)] / 4) })}
              </div>
            </div>

            {/* Low Days */}
            <div className="p-3 bg-bg-primary rounded-lg">
              <div className="flex items-center mb-2">
                <TrendingUp className="w-4 h-4 text-status-warning mr-2 rotate-180" />
                <span className="text-sm font-medium text-text-primary">
                  {t('payments.paymentFlow.lowDays')}
                </span>
              </div>
              <div className="text-sm text-text-secondary">
                {t(`common.days.${dayNames[Number(lowDayIndex)].toLowerCase()}`)}
              </div>
              <div className="text-xs text-text-tertiary mt-1">
                {t('payments.paymentFlow.lowDayAmount', { amount: formatCurrency(dayOfWeekTotals[Number(lowDayIndex)] / 4) })}
              </div>
            </div>

            {/* Seasonal Factor */}
            <div className="p-3 bg-bg-primary rounded-lg">
              <div className="flex items-center mb-2">
                <Calendar className="w-4 h-4 text-interactive-primary mr-2" />
                <span className="text-sm font-medium text-text-primary">
                  {t('payments.paymentFlow.seasonalFactor')}
                </span>
              </div>
              <div className="text-sm text-text-secondary">
                {data[0]?.patterns.seasonalFactor}x {t('payments.paymentFlow.normalVolume')}
              </div>
            </div>

            {/* Optimization Suggestions */}
            <div className="p-3 bg-interactive-primary bg-opacity-10 rounded-lg">
              <div className="flex items-start">
                <Info className="w-4 h-4 text-interactive-primary mr-2 mt-0.5" />
                <div className="flex-1">
                  <div className="text-sm font-medium text-text-primary mb-1">
                    {t('payments.paymentFlow.optimizationTitle')}
                  </div>
                  <ul className="text-xs text-text-secondary space-y-1">
                    <li>• {t('payments.paymentFlow.optimization1')}</li>
                    <li>• {t('payments.paymentFlow.optimization2')}</li>
                    <li>• {t('payments.paymentFlow.optimization3')}</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentFlowAnalytics;
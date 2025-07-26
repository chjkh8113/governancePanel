import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  TrendingUp, 
  TrendingDown,
  Repeat,
  Shield,
  ShoppingBag,
  BarChart3
} from 'lucide-react';
import { Line, Bar } from 'react-chartjs-2';
import type { ExpenseTrend } from '../../services/mockPaymentsData';

interface OperationalExpenseTrendsProps {
  data: ExpenseTrend[];
  filters: Record<string, unknown>;
}

const OperationalExpenseTrends: React.FC<OperationalExpenseTrendsProps> = ({ data }) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'fa';
  const [viewMode, setViewMode] = useState<'trend' | 'composition' | 'drivers'>('trend');
  // const [selectedMetric, setSelectedMetric] = useState<'all' | 'fixed' | 'variable' | 'essential'>('all');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'currency',
      currency: 'USD',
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

  // Calculate current vs previous period
  const currentPeriod = data[data.length - 1];
  const previousPeriod = data[data.length - 2];
  const fixedChange = ((currentPeriod.fixed - previousPeriod.fixed) / previousPeriod.fixed) * 100;
  const variableChange = ((currentPeriod.variable - previousPeriod.variable) / previousPeriod.variable) * 100;

  // Calculate ratios
  const fixedRatio = (currentPeriod.fixed / currentPeriod.total) * 100;
  const variableRatio = (currentPeriod.variable / currentPeriod.total) * 100;
  const recurringRatio = (currentPeriod.recurring / currentPeriod.total) * 100;
  const essentialRatio = (currentPeriod.essential / currentPeriod.total) * 100;

  // Trend line chart data
  const trendChartData = {
    labels: data.map(d => d.period),
    datasets: [
      {
        label: t('payments.expenseTrends.fixed'),
        data: data.map(d => d.fixed),
        borderColor: 'rgb(99, 102, 241)',
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        tension: 0.4
      },
      {
        label: t('payments.expenseTrends.variable'),
        data: data.map(d => d.variable),
        borderColor: 'rgb(236, 72, 153)',
        backgroundColor: 'rgba(236, 72, 153, 0.1)',
        tension: 0.4
      },
      {
        label: t('payments.expenseTrends.total'),
        data: data.map(d => d.total),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderWidth: 3,
        tension: 0.4
      }
    ]
  };

  // Composition chart data
  const compositionChartData = {
    labels: data.map(d => d.period),
    datasets: [
      {
        label: t('payments.expenseTrends.fixed'),
        data: data.map(d => d.fixed),
        backgroundColor: 'rgba(99, 102, 241, 0.8)',
        stack: 'Stack 0'
      },
      {
        label: t('payments.expenseTrends.variable'),
        data: data.map(d => d.variable),
        backgroundColor: 'rgba(236, 72, 153, 0.8)',
        stack: 'Stack 0'
      }
    ]
  };

  // Cost drivers data
  const driversChartData = {
    labels: data.map(d => d.period),
    datasets: [
      {
        label: t('payments.expenseTrends.recurring'),
        data: data.map(d => d.recurring),
        backgroundColor: 'rgba(16, 185, 129, 0.8)',
        stack: 'Stack 0'
      },
      {
        label: t('payments.expenseTrends.oneTime'),
        data: data.map(d => d.oneTime),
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
        stacked: viewMode !== 'trend',
        ticks: {
          callback: (value: any) => formatCurrency(value),
          font: {
            family: isRTL ? 'IRANSans' : 'Inter'
          }
        }
      }
    }
  };

  // Calculate YoY growth
  const yoyGrowth = data.length >= 12 ? 
    ((data[data.length - 1].total - data[0].total) / data[0].total) * 100 : 0;

  // Volume-based cost analysis
  const avgMarginImpact = data.reduce((sum, d) => sum + d.marginImpact, 0) / data.length;

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 gap-4">
        <h2 className="text-xl font-semibold text-text-primary">
          {t('payments.expenseTrends.title')}
        </h2>

        {/* View Mode Toggle */}
        <div className="flex gap-2">
          {(['trend', 'composition', 'drivers'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                viewMode === mode
                  ? 'bg-interactive-primary text-white'
                  : 'bg-bg-secondary text-text-secondary hover:bg-bg-tertiary'
              }`}
            >
              {t(`payments.expenseTrends.view.${mode}`)}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Fixed vs Variable */}
        <div className="bg-bg-secondary rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-text-secondary text-sm">
              {t('payments.expenseTrends.fixedCosts')}
            </span>
            <Shield className="w-4 h-4 text-text-tertiary" />
          </div>
          <div className="text-xl font-bold text-text-primary">
            {formatPercentage(fixedRatio)}
          </div>
          <div className={`text-xs flex items-center mt-1 ${fixedChange >= 0 ? 'text-status-error' : 'text-status-success'}`}>
            {fixedChange >= 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
            {Math.abs(fixedChange).toFixed(1)}% {t('payments.expenseTrends.vsLastMonth')}
          </div>
        </div>

        <div className="bg-bg-secondary rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-text-secondary text-sm">
              {t('payments.expenseTrends.variableCosts')}
            </span>
            <BarChart3 className="w-4 h-4 text-text-tertiary" />
          </div>
          <div className="text-xl font-bold text-text-primary">
            {formatPercentage(variableRatio)}
          </div>
          <div className={`text-xs flex items-center mt-1 ${variableChange >= 0 ? 'text-status-error' : 'text-status-success'}`}>
            {variableChange >= 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
            {Math.abs(variableChange).toFixed(1)}% {t('payments.expenseTrends.vsLastMonth')}
          </div>
        </div>

        {/* Recurring vs One-time */}
        <div className="bg-bg-secondary rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-text-secondary text-sm">
              {t('payments.expenseTrends.recurringRatio')}
            </span>
            <Repeat className="w-4 h-4 text-text-tertiary" />
          </div>
          <div className="text-xl font-bold text-text-primary">
            {formatPercentage(recurringRatio)}
          </div>
          <div className="text-xs text-text-tertiary mt-1">
            {t('payments.expenseTrends.predictable')}
          </div>
        </div>

        {/* Essential Costs */}
        <div className="bg-bg-secondary rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-text-secondary text-sm">
              {t('payments.expenseTrends.essentialRatio')}
            </span>
            <ShoppingBag className="w-4 h-4 text-text-tertiary" />
          </div>
          <div className="text-xl font-bold text-text-primary">
            {formatPercentage(essentialRatio)}
          </div>
          <div className="text-xs text-text-tertiary mt-1">
            {t('payments.expenseTrends.nonDiscretionary')}
          </div>
        </div>
      </div>

      {/* Main Chart */}
      <div className="bg-bg-secondary rounded-lg p-4 mb-6">
        <h3 className="text-sm font-medium text-text-secondary mb-4">
          {viewMode === 'trend' && t('payments.expenseTrends.trendAnalysis')}
          {viewMode === 'composition' && t('payments.expenseTrends.costComposition')}
          {viewMode === 'drivers' && t('payments.expenseTrends.costDrivers')}
        </h3>
        <div style={{ height: '300px' }}>
          {viewMode === 'trend' && <Line data={trendChartData} options={chartOptions} />}
          {viewMode === 'composition' && <Bar data={compositionChartData} options={chartOptions} />}
          {viewMode === 'drivers' && <Bar data={driversChartData} options={chartOptions} />}
        </div>
      </div>

      {/* Analysis Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Cost Driver Analysis */}
        <div className="bg-bg-secondary rounded-lg p-4">
          <h3 className="text-sm font-medium text-text-secondary mb-4">
            {t('payments.expenseTrends.driverAnalysis')}
          </h3>
          
          <div className="space-y-3">
            {/* Volume Impact */}
            <div className="flex items-center justify-between p-3 bg-bg-primary rounded">
              <div>
                <div className="text-sm font-medium text-text-primary">
                  {t('payments.expenseTrends.volumeBasedCosts')}
                </div>
                <div className="text-xs text-text-tertiary mt-1">
                  {t('payments.expenseTrends.correlatesWithUsage')}
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-text-primary">
                  {formatCurrency(currentPeriod.variable * 0.6)}
                </div>
                <div className="text-xs text-text-tertiary">60% {t('common.of')} {t('payments.expenseTrends.variable')}</div>
              </div>
            </div>

            {/* Growth Impact */}
            <div className="flex items-center justify-between p-3 bg-bg-primary rounded">
              <div>
                <div className="text-sm font-medium text-text-primary">
                  {t('payments.expenseTrends.growthRelated')}
                </div>
                <div className="text-xs text-text-tertiary mt-1">
                  {t('payments.expenseTrends.scalesWithBusiness')}
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-text-primary">
                  {formatCurrency(currentPeriod.variable * 0.3)}
                </div>
                <div className="text-xs text-text-tertiary">30% {t('common.of')} {t('payments.expenseTrends.variable')}</div>
              </div>
            </div>

            {/* Inflation Impact */}
            <div className="flex items-center justify-between p-3 bg-bg-primary rounded">
              <div>
                <div className="text-sm font-medium text-text-primary">
                  {t('payments.expenseTrends.inflationImpact')}
                </div>
                <div className="text-xs text-text-tertiary mt-1">
                  {t('payments.expenseTrends.externalFactors')}
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-status-warning">
                  +3.2%
                </div>
                <div className="text-xs text-text-tertiary">{t('payments.expenseTrends.annual')}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Margin Impact */}
        <div className="bg-bg-secondary rounded-lg p-4">
          <h3 className="text-sm font-medium text-text-secondary mb-4">
            {t('payments.expenseTrends.marginImpact')}
          </h3>
          
          <div className="mb-4">
            <div className="flex justify-between items-baseline mb-2">
              <span className="text-sm text-text-secondary">{t('payments.expenseTrends.avgMarginImpact')}</span>
              <span className="text-2xl font-bold text-text-primary">{avgMarginImpact.toFixed(1)}%</span>
            </div>
            <div className="w-full bg-bg-tertiary rounded-full h-2">
              <div 
                className="bg-interactive-primary h-2 rounded-full transition-all"
                style={{ width: `${Math.min(avgMarginImpact, 100)}%` }}
              />
            </div>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-text-secondary">{t('payments.expenseTrends.opexAsRevenue')}</span>
              <span className="font-medium text-text-primary">
                {((currentPeriod.total / 25000000) * 100).toFixed(1)}%
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-text-secondary">{t('payments.expenseTrends.yoyGrowth')}</span>
              <span className={`font-medium ${yoyGrowth > 10 ? 'text-status-error' : 'text-status-success'}`}>
                {yoyGrowth > 0 ? '+' : ''}{yoyGrowth.toFixed(1)}%
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-text-secondary">{t('payments.expenseTrends.efficiency')}</span>
              <span className="font-medium text-status-success">
                {t('payments.expenseTrends.improving')}
              </span>
            </div>
          </div>

          {/* Recommendations */}
          <div className="mt-4 p-3 bg-interactive-primary bg-opacity-10 rounded">
            <div className="text-xs font-medium text-text-primary mb-1">
              {t('payments.expenseTrends.recommendations')}
            </div>
            <ul className="text-xs text-text-secondary space-y-1">
              <li>• {t('payments.expenseTrends.recommendation1')}</li>
              <li>• {t('payments.expenseTrends.recommendation2')}</li>
              <li>• {t('payments.expenseTrends.recommendation3')}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OperationalExpenseTrends;
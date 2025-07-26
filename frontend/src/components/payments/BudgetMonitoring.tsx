import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  AlertCircle, 
  CheckCircle2, 
  TrendingUp,
  AlertTriangle,
  Activity,
  Target,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import type { Budget } from '../../services/mockPaymentsData';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface BudgetMonitoringProps {
  data: Budget[];
  filters: Record<string, unknown>;
}

const BudgetMonitoring: React.FC<BudgetMonitoringProps> = ({ data }) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'fa';
  const [selectedType, setSelectedType] = useState<'all' | 'department' | 'category' | 'project'>('all');
  const [showOnlyAlerts, setShowOnlyAlerts] = useState(false);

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

  // Filter budgets
  const filteredBudgets = data.filter(budget => {
    const matchesType = selectedType === 'all' || budget.type === selectedType;
    const matchesAlert = !showOnlyAlerts || budget.alerts.length > 0;
    return matchesType && matchesAlert;
  });

  // Calculate totals
  const totals = filteredBudgets.reduce((acc, budget) => {
    acc.allocated += budget.allocated;
    acc.spent += budget.spent;
    acc.remaining += budget.remaining;
    acc.projectedOverrun += budget.projectedOverrun;
    return acc;
  }, { allocated: 0, spent: 0, remaining: 0, projectedOverrun: 0 });

  const overallUtilization = (totals.spent / totals.allocated) * 100;

  // Prepare chart data
  const chartData = {
    labels: filteredBudgets.map(budget => 
      t(`payments.budgets.${budget.name.toLowerCase().replace(/\s+/g, '')}`)
    ),
    datasets: [
      {
        label: t('payments.budgetMonitoring.spent'),
        data: filteredBudgets.map(budget => budget.spent),
        backgroundColor: filteredBudgets.map(budget => 
          budget.utilizationPercentage > 100 ? 'rgba(239, 68, 68, 0.8)' :
          budget.utilizationPercentage > 90 ? 'rgba(245, 158, 11, 0.8)' :
          'rgba(16, 185, 129, 0.8)'
        ),
        borderWidth: 0
      },
      {
        label: t('payments.budgetMonitoring.remaining'),
        data: filteredBudgets.map(budget => Math.max(0, budget.remaining)),
        backgroundColor: 'rgba(229, 231, 235, 0.5)',
        borderWidth: 0
      }
    ]
  };

  const chartOptions = {
    indexAxis: 'y' as const,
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
            const budget = filteredBudgets[context.dataIndex];
            if (context.datasetIndex === 0) {
              return `${t('payments.budgetMonitoring.spent')}: ${formatCurrency(context.parsed.x)} (${formatPercentage(budget.utilizationPercentage)})`;
            } else {
              return `${t('payments.budgetMonitoring.remaining')}: ${formatCurrency(context.parsed.x)}`;
            }
          }
        }
      }
    },
    scales: {
      x: {
        stacked: true,
        position: isRTL ? 'top' : 'bottom',
        ticks: {
          callback: (value: any) => formatCurrency(value),
          font: {
            family: isRTL ? 'IRANSans' : 'Inter'
          }
        }
      },
      y: {
        stacked: true,
        position: (isRTL ? 'right' : 'left') as const,
        ticks: {
          font: {
            family: isRTL ? 'IRANSans' : 'Inter'
          },
          mirror: isRTL
        }
      }
    }
  };

  const getUtilizationColor = (percentage: number) => {
    if (percentage > 100) return 'bg-status-error text-status-error';
    if (percentage > 90) return 'bg-status-warning text-status-warning';
    if (percentage > 70) return 'bg-interactive-primary text-interactive-primary';
    return 'bg-status-success text-status-success';
  };

  const getUtilizationIcon = (percentage: number) => {
    if (percentage > 100) return <AlertCircle className="w-4 h-4" />;
    if (percentage > 90) return <AlertTriangle className="w-4 h-4" />;
    return <CheckCircle2 className="w-4 h-4" />;
  };

  const getBudgetTypeIcon = (type: Budget['type']) => {
    switch (type) {
      case 'department':
        return <Activity className="w-4 h-4" />;
      case 'category':
        return <Target className="w-4 h-4" />;
      case 'project':
        return <TrendingUp className="w-4 h-4" />;
    }
  };

  // Budget heatmap data
  const heatmapData = filteredBudgets.map(budget => ({
    name: budget.name,
    utilization: budget.utilizationPercentage,
    size: budget.allocated
  }));

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 gap-4">
        <h2 className="text-xl font-semibold text-text-primary">
          {t('payments.budgetMonitoring.title')}
        </h2>

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value as any)}
            className="px-4 py-2 bg-bg-secondary border border-border-secondary rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-interactive-focus"
          >
            <option value="all">{t('payments.budgetMonitoring.allTypes')}</option>
            <option value="department">{t('payments.budgetMonitoring.departments')}</option>
            <option value="category">{t('payments.budgetMonitoring.categories')}</option>
            <option value="project">{t('payments.budgetMonitoring.projects')}</option>
          </select>

          <label className="flex items-center px-4 py-2 bg-bg-secondary border border-border-secondary rounded-lg cursor-pointer">
            <input
              type="checkbox"
              checked={showOnlyAlerts}
              onChange={(e) => setShowOnlyAlerts(e.target.checked)}
              className="mr-2"
            />
            <span className="text-text-primary text-sm">{t('payments.budgetMonitoring.showAlertsOnly')}</span>
          </label>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-bg-secondary rounded-lg p-4">
          <div className="text-text-secondary text-sm mb-2">
            {t('payments.budgetMonitoring.totalAllocated')}
          </div>
          <div className="text-2xl font-bold text-text-primary">
            {formatCurrency(totals.allocated)}
          </div>
        </div>

        <div className="bg-bg-secondary rounded-lg p-4">
          <div className="text-text-secondary text-sm mb-2">
            {t('payments.budgetMonitoring.totalSpent')}
          </div>
          <div className="text-2xl font-bold text-text-primary">
            {formatCurrency(totals.spent)}
          </div>
          <div className={`text-xs mt-1 ${overallUtilization > 90 ? 'text-status-warning' : 'text-text-tertiary'}`}>
            {formatPercentage(overallUtilization)} {t('payments.budgetMonitoring.utilized')}
          </div>
        </div>

        <div className="bg-bg-secondary rounded-lg p-4">
          <div className="text-text-secondary text-sm mb-2">
            {t('payments.budgetMonitoring.remaining')}
          </div>
          <div className={`text-2xl font-bold ${totals.remaining < 0 ? 'text-status-error' : 'text-status-success'}`}>
            {formatCurrency(Math.abs(totals.remaining))}
          </div>
        </div>

        <div className="bg-bg-secondary rounded-lg p-4">
          <div className="text-text-secondary text-sm mb-2">
            {t('payments.budgetMonitoring.projectedOverrun')}
          </div>
          <div className={`text-2xl font-bold ${totals.projectedOverrun > 0 ? 'text-status-error' : 'text-text-tertiary'}`}>
            {formatCurrency(totals.projectedOverrun)}
          </div>
        </div>
      </div>

      {/* Budget Chart */}
      <div className="bg-bg-secondary rounded-lg p-4 mb-6">
        <h3 className="text-sm font-medium text-text-secondary mb-4">
          {t('payments.budgetMonitoring.budgetUtilization')}
        </h3>
        <div style={{ height: `${Math.max(200, filteredBudgets.length * 60)}px` }}>
          <Bar data={chartData} options={chartOptions} />
        </div>
      </div>

      {/* Budget Details Table */}
      <div className="overflow-x-auto mb-6">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border-secondary">
              <th className="text-left py-3 px-4 text-text-secondary font-medium">
                {t('payments.budgetMonitoring.budget')}
              </th>
              <th className="text-right py-3 px-4 text-text-secondary font-medium">
                {t('payments.budgetMonitoring.allocated')}
              </th>
              <th className="text-right py-3 px-4 text-text-secondary font-medium">
                {t('payments.budgetMonitoring.spent')}
              </th>
              <th className="text-right py-3 px-4 text-text-secondary font-medium">
                {t('payments.budgetMonitoring.variance')}
              </th>
              <th className="text-center py-3 px-4 text-text-secondary font-medium">
                {t('payments.budgetMonitoring.status')}
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredBudgets.map((budget) => (
              <tr key={budget.id} className="border-b border-border-tertiary hover:bg-bg-secondary transition-colors">
                <td className="py-4 px-4">
                  <div className="flex items-center">
                    {getBudgetTypeIcon(budget.type)}
                    <div className="ml-3">
                      <div className="font-medium text-text-primary">
                        {t(`payments.budgets.${budget.name.toLowerCase().replace(/\s+/g, '')}`)}
                      </div>
                      <div className="text-xs text-text-tertiary capitalize">
                        {t(`payments.budgetMonitoring.type.${budget.type}`)}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4 text-right text-text-primary">
                  {formatCurrency(budget.allocated)}
                </td>
                <td className="py-4 px-4 text-right">
                  <div className="text-text-primary">{formatCurrency(budget.spent)}</div>
                  <div className="text-xs text-text-tertiary">
                    {formatPercentage(budget.utilizationPercentage)}
                  </div>
                </td>
                <td className="py-4 px-4 text-right">
                  <div className={`flex items-center justify-end ${budget.remaining < 0 ? 'text-status-error' : 'text-status-success'}`}>
                    {budget.remaining < 0 ? <ArrowUp className="w-4 h-4 mr-1" /> : <ArrowDown className="w-4 h-4 mr-1" />}
                    {formatCurrency(Math.abs(budget.remaining))}
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center justify-center">
                    <div className={`flex items-center px-3 py-1 rounded-full ${getUtilizationColor(budget.utilizationPercentage)} bg-opacity-10`}>
                      {getUtilizationIcon(budget.utilizationPercentage)}
                      <span className="ml-1 text-xs font-medium">
                        {budget.utilizationPercentage > 100 ? t('payments.budgetMonitoring.overBudget') :
                         budget.utilizationPercentage > 90 ? t('payments.budgetMonitoring.nearLimit') :
                         t('payments.budgetMonitoring.onTrack')}
                      </span>
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Alerts Section */}
      {filteredBudgets.some(b => b.alerts.length > 0) && (
        <div className="bg-bg-secondary rounded-lg p-4">
          <h3 className="text-sm font-medium text-text-secondary mb-3">
            {t('payments.budgetMonitoring.activeAlerts')}
          </h3>
          <div className="space-y-2">
            {filteredBudgets.filter(b => b.alerts.length > 0).map(budget => (
              <div key={budget.id}>
                {budget.alerts.map((alert, index) => (
                  <div key={index} className="flex items-start p-3 bg-bg-primary rounded-lg">
                    <AlertTriangle className="w-4 h-4 text-status-warning mt-0.5 mr-3 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="text-sm font-medium text-text-primary">
                        {t(`payments.budgets.${budget.name.toLowerCase().replace(/\s+/g, '')}`)}
                      </div>
                      <div className="text-xs text-text-secondary mt-1">{alert}</div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Budget Utilization Heatmap */}
      <div className="mt-6">
        <h3 className="text-sm font-medium text-text-secondary mb-3">
          {t('payments.budgetMonitoring.utilizationHeatmap')}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {heatmapData.map((item) => {
            const color = getUtilizationColor(item.utilization);
            const opacity = Math.min(item.utilization / 100, 1);
            return (
              <div
                key={item.name}
                className={`relative p-4 rounded-lg border ${color.split(' ')[0]} bg-opacity-10 border-opacity-50`}
                style={{
                  backgroundColor: `rgba(${
                    item.utilization > 100 ? '239, 68, 68' :
                    item.utilization > 90 ? '245, 158, 11' :
                    item.utilization > 70 ? '99, 102, 241' :
                    '16, 185, 129'
                  }, ${opacity * 0.2})`
                }}
              >
                <div className="text-xs font-medium text-text-primary mb-1">
                  {t(`payments.budgets.${item.name.toLowerCase().replace(/\s+/g, '')}`)}
                </div>
                <div className={`text-lg font-bold ${color.split(' ')[1]}`}>
                  {item.utilization.toFixed(0)}%
                </div>
                <div className="text-xs text-text-tertiary">
                  {formatCurrency(item.size * (item.utilization / 100))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BudgetMonitoring;
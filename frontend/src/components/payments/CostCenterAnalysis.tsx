import React from 'react';
import { useTranslation } from 'react-i18next';
import { Users, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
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
import type { CostCenter } from '../../services/mockPaymentsData';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface CostCenterAnalysisProps {
  data: CostCenter[];
  filters: any;
}

const CostCenterAnalysis: React.FC<CostCenterAnalysisProps> = ({ data }) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'fa';

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  // const formatPercentage = (value: number) => {
  //   return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
  //     style: 'percent',
  //     minimumFractionDigits: 1,
  //     maximumFractionDigits: 1
  //   }).format(value / 100);
  // };

  const chartData = {
    labels: data.map(cc => t(`payments.costCenters.${cc.name.toLowerCase().replace(/[\/\s]+/g, '')}`)),
    datasets: [
      {
        label: t('payments.costCenterAnalysis.budget'),
        data: data.map(cc => cc.budget),
        backgroundColor: 'rgba(99, 102, 241, 0.5)',
        borderColor: 'rgb(99, 102, 241)',
        borderWidth: 1
      },
      {
        label: t('payments.costCenterAnalysis.actual'),
        data: data.map(cc => cc.actual),
        backgroundColor: 'rgba(239, 68, 68, 0.5)',
        borderColor: 'rgb(239, 68, 68)',
        borderWidth: 1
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

  const getVarianceColor = (variance: number) => {
    if (variance < 0) return 'text-status-success';
    if (variance > 0) return 'text-status-error';
    return 'text-text-secondary';
  };

  const getEfficiencyColor = (efficiency: number) => {
    if (efficiency >= 85) return 'text-status-success';
    if (efficiency >= 70) return 'text-status-warning';
    return 'text-status-error';
  };

  const getPerformanceIcon = (efficiency: number) => {
    if (efficiency >= 85) return <TrendingUp className="w-4 h-4" />;
    if (efficiency >= 70) return <TrendingUp className="w-4 h-4" />;
    return <TrendingDown className="w-4 h-4" />;
  };

  // Sort cost centers by efficiency for ranking
  const rankedData = [...data].sort((a, b) => b.efficiency - a.efficiency);

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6 h-full">
      <h2 className="text-xl font-semibold text-text-primary mb-6">
        {t('payments.costCenterAnalysis.title')}
      </h2>

      {/* Budget vs Actual Chart */}
      <div className="mb-6" style={{ height: '200px' }}>
        <Bar data={chartData} options={chartOptions} />
      </div>

      {/* Cost Centers Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border-secondary">
              <th className="text-left py-3 px-2 text-text-secondary font-medium">
                {t('payments.costCenterAnalysis.department')}
              </th>
              <th className="text-right py-3 px-2 text-text-secondary font-medium">
                {t('payments.costCenterAnalysis.variance')}
              </th>
              <th className="text-right py-3 px-2 text-text-secondary font-medium">
                {t('payments.costCenterAnalysis.efficiency')}
              </th>
              <th className="text-right py-3 px-2 text-text-secondary font-medium">
                {t('payments.costCenterAnalysis.costPerHead')}
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((center) => (
              <tr key={center.id} className="border-b border-border-tertiary hover:bg-bg-secondary transition-colors">
                <td className="py-3 px-2">
                  <div className="flex items-center">
                    <div className="mr-3 text-text-tertiary">
                      #{rankedData.findIndex(c => c.id === center.id) + 1}
                    </div>
                    <div>
                      <div className="font-medium text-text-primary">
                        {t(`payments.costCenters.${center.name.toLowerCase().replace(/[\/\s]+/g, '')}`)}
                      </div>
                      <div className="text-xs text-text-tertiary flex items-center mt-1">
                        <Users className="w-3 h-3 mr-1" />
                        {center.headcount} {t('payments.costCenterAnalysis.employees')}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-2 text-right">
                  <div className={getVarianceColor(center.variance)}>
                    {formatCurrency(Math.abs(center.variance))}
                  </div>
                  <div className={`text-xs ${getVarianceColor(center.variance)}`}>
                    {center.variance < 0 ? '-' : '+'}{Math.abs(center.variancePercentage)}%
                  </div>
                </td>
                <td className="py-3 px-2 text-right">
                  <div className="flex items-center justify-end">
                    <span className={`font-medium ${getEfficiencyColor(center.efficiency)}`}>
                      {center.efficiency}%
                    </span>
                    <span className={`ml-1 ${getEfficiencyColor(center.efficiency)}`}>
                      {getPerformanceIcon(center.efficiency)}
                    </span>
                  </div>
                </td>
                <td className="py-3 px-2 text-right text-text-primary">
                  {formatCurrency(center.costPerHead)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div className="bg-bg-secondary rounded-lg p-3">
          <div className="text-xs text-text-secondary mb-1">
            {t('payments.costCenterAnalysis.totalVariance')}
          </div>
          <div className={`text-lg font-semibold ${data.reduce((sum, cc) => sum + cc.variance, 0) < 0 ? 'text-status-success' : 'text-status-error'}`}>
            {formatCurrency(Math.abs(data.reduce((sum, cc) => sum + cc.variance, 0)))}
          </div>
        </div>
        <div className="bg-bg-secondary rounded-lg p-3">
          <div className="text-xs text-text-secondary mb-1">
            {t('payments.costCenterAnalysis.avgEfficiency')}
          </div>
          <div className="text-lg font-semibold text-text-primary">
            {Math.round(data.reduce((sum, cc) => sum + cc.efficiency, 0) / data.length)}%
          </div>
        </div>
      </div>

      {/* Alerts */}
      {data.some(cc => cc.variancePercentage > 10) && (
        <div className="mt-4 flex items-center p-3 bg-status-error bg-opacity-10 rounded-lg">
          <AlertCircle className="w-5 h-5 text-status-error mr-2" />
          <span className="text-sm text-text-primary">
            {t('payments.costCenterAnalysis.budgetAlert')}
          </span>
        </div>
      )}
    </div>
  );
};

export default CostCenterAnalysis;
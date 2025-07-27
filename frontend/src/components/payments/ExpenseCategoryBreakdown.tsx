import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDown, ChevronRight, TrendingUp, TrendingDown } from 'lucide-react';
import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';
import type { CategoryBreakdown } from '../../services/mockPaymentsData';

ChartJS.register(ArcElement, Tooltip, Legend);

interface ExpenseCategoryBreakdownProps {
  data: CategoryBreakdown[];
  filters: Record<string, unknown>;
}

const ExpenseCategoryBreakdown: React.FC<ExpenseCategoryBreakdownProps> = ({ data }) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'fa';
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(categoryId)) {
        newSet.delete(categoryId);
      } else {
        newSet.add(categoryId);
      }
      return newSet;
    });
  };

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

  const chartData = {
    labels: data.map(cat => t(`payments.categories.${cat.name.toLowerCase().replace(/\s+/g, '')}`)),
    datasets: [
      {
        data: data.map(cat => cat.amount),
        backgroundColor: [
          '#6366f1',
          '#8b5cf6',
          '#ec4899',
          '#f59e0b',
          '#10b981',
          '#14b8a6',
          '#3b82f6'
        ],
        borderWidth: 2,
        borderColor: 'var(--color-bg-primary)'
      }
    ]
  };

  const chartOptions: any = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: isRTL ? ('left' as const) : ('right' as const),
        rtl: isRTL,
        labels: {
          font: {
            family: isRTL ? 'IRANSans' : 'Inter',
            size: 12
          },
          padding: 10,
          generateLabels: (chart: any) => {
            const datasets = chart.data.datasets;
            if (datasets.length) {
              return chart.data.labels.map((label: string, i: number) => {
                const value = datasets[0].data[i];
                const percentage = ((value / data.reduce((sum, cat) => sum + cat.amount, 0)) * 100).toFixed(1);
                return {
                  text: `${label} (${percentage}%)`,
                  fillStyle: datasets[0].backgroundColor[i],
                  hidden: false,
                  index: i
                };
              });
            }
            return [];
          }
        }
      },
      tooltip: {
        rtl: isRTL,
        callbacks: {
          label: (context: any) => {
            const label = context.label || '';
            const value = formatCurrency(context.parsed);
            const percentage = ((context.parsed / data.reduce((sum, cat) => sum + cat.amount, 0)) * 100).toFixed(1);
            return `${label}: ${value} (${percentage}%)`;
          }
        }
      }
    }
  };

  const renderCategory = (category: CategoryBreakdown, level = 0) => {
    const isExpanded = expandedCategories.has(category.id);
    const hasSubcategories = category.subcategories && category.subcategories.length > 0;

    return (
      <div key={category.id} className={`${level > 0 ? 'ml-4' : ''}`}>
        <div
          className={`flex items-center justify-between p-3 hover:bg-bg-tertiary rounded-lg cursor-pointer transition-colors ${
            level === 0 ? 'bg-bg-secondary' : ''
          }`}
          onClick={() => hasSubcategories && toggleCategory(category.id)}
        >
          <div className="flex items-center flex-1">
            {hasSubcategories && (
              <span className="mr-2">
                {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </span>
            )}
            <span className={`${level === 0 ? 'font-medium' : ''} text-text-primary`}>
              {t(`payments.categories.${category.name.toLowerCase().replace(/\s+/g, '')}`)}
            </span>
          </div>
          
          <div className="flex items-center gap-4">
            <span className="text-text-primary font-medium">
              {formatCurrency(category.amount)}
            </span>
            <span className="text-text-secondary text-sm">
              {formatPercentage(category.percentage)}
            </span>
            <div className={`flex items-center ${category.trend >= 0 ? 'text-status-success' : 'text-status-error'}`}>
              {category.trend >= 0 ? (
                <TrendingUp className="w-4 h-4 mr-1" />
              ) : (
                <TrendingDown className="w-4 h-4 mr-1" />
              )}
              <span className="text-sm">{Math.abs(category.trend)}%</span>
            </div>
          </div>
        </div>

        {isExpanded && hasSubcategories && (
          <div className="mt-1">
            {category.subcategories!.map(sub => renderCategory(sub, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6 h-full">
      <h2 className="text-xl font-semibold text-text-primary mb-6">
        {t('payments.categoryBreakdown.title')}
      </h2>

      {/* Donut Chart */}
      <div className="mb-6" style={{ height: '250px' }}>
        <Doughnut data={chartData} options={chartOptions} />
      </div>

      {/* Category List */}
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {data.map(category => renderCategory(category))}
      </div>

      {/* Export Button */}
      <button className="mt-4 w-full px-4 py-2 bg-interactive-primary text-white rounded-lg hover:bg-interactive-hover transition-colors">
        {t('payments.categoryBreakdown.export')}
      </button>
    </div>
  );
};

export default ExpenseCategoryBreakdown;
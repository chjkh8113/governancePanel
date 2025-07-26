import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Lightbulb, 
  DollarSign, 
  Gauge, 
  CheckCircle,
  Clock,
  TrendingDown,
  Package,
  Server,
  FileText,
  Zap
} from 'lucide-react';
import type { CostOptimization } from '../../services/mockPaymentsData';

interface CostOptimizationInsightsProps {
  data: CostOptimization[];
  filters: Record<string, unknown>;
}

const CostOptimizationInsights: React.FC<CostOptimizationInsightsProps> = ({ data }) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'fa';
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'identified' | 'in-progress' | 'completed'>('all');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  // Filter optimizations
  const filteredOptimizations = data.filter(opt => 
    selectedStatus === 'all' || opt.status === selectedStatus
  );

  // Calculate totals
  const totalPotentialSavings = filteredOptimizations.reduce((sum, opt) => sum + opt.potentialSavings, 0);
  const completedSavings = data
    .filter(opt => opt.status === 'completed')
    .reduce((sum, opt) => sum + opt.potentialSavings, 0);
  const inProgressSavings = data
    .filter(opt => opt.status === 'in-progress')
    .reduce((sum, opt) => sum + opt.potentialSavings, 0);

  const getEffortColor = (effort: CostOptimization['implementationEffort']) => {
    switch (effort) {
      case 'low':
        return 'text-status-success bg-status-success';
      case 'medium':
        return 'text-status-warning bg-status-warning';
      case 'high':
        return 'text-status-error bg-status-error';
    }
  };

  const getStatusIcon = (status: CostOptimization['status']) => {
    switch (status) {
      case 'identified':
        return <Lightbulb className="w-4 h-4" />;
      case 'in-progress':
        return <Clock className="w-4 h-4" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: CostOptimization['status']) => {
    switch (status) {
      case 'identified':
        return 'text-interactive-primary bg-interactive-primary';
      case 'in-progress':
        return 'text-status-warning bg-status-warning';
      case 'completed':
        return 'text-status-success bg-status-success';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'software':
        return <Package className="w-5 h-5" />;
      case 'infrastructure':
        return <Server className="w-5 h-5" />;
      case 'services':
        return <FileText className="w-5 h-5" />;
      case 'operations':
        return <Zap className="w-5 h-5" />;
      default:
        return <DollarSign className="w-5 h-5" />;
    }
  };

  const getWasteTypeColor = (wasteType: string) => {
    if (wasteType.includes('Duplicate')) return 'text-purple-600 bg-purple-100';
    if (wasteType.includes('Overprovisioned')) return 'text-orange-600 bg-orange-100';
    if (wasteType.includes('inefficiency')) return 'text-red-600 bg-red-100';
    return 'text-gray-600 bg-gray-100';
  };

  // Sort by priority
  const sortedOptimizations = [...filteredOptimizations].sort((a, b) => a.priority - b.priority);

  // Group by category for summary
  const categoryStats = data.reduce((acc, opt) => {
    if (!acc[opt.category]) {
      acc[opt.category] = { count: 0, savings: 0 };
    }
    acc[opt.category].count++;
    acc[opt.category].savings += opt.potentialSavings;
    return acc;
  }, {} as Record<string, { count: number; savings: number }>);

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6 h-full flex flex-col">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h2 className="text-xl font-semibold text-text-primary">
          {t('payments.costOptimization.title')}
        </h2>

        {/* Status Filter */}
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value as any)}
          className="px-4 py-2 bg-bg-secondary border border-border-secondary rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-interactive-focus"
        >
          <option value="all">{t('payments.costOptimization.allStatuses')}</option>
          <option value="identified">{t('payments.costOptimization.identified')}</option>
          <option value="in-progress">{t('payments.costOptimization.inProgress')}</option>
          <option value="completed">{t('payments.costOptimization.completed')}</option>
        </select>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
        <div className="bg-bg-secondary rounded-lg p-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-text-secondary">
              {t('payments.costOptimization.totalSavings')}
            </span>
            <TrendingDown className="w-4 h-4 text-status-success" />
          </div>
          <div className="text-lg font-bold text-text-primary">
            {formatCurrency(totalPotentialSavings)}
          </div>
          <div className="text-xs text-text-tertiary mt-1">
            {filteredOptimizations.length} {t('payments.costOptimization.opportunities')}
          </div>
        </div>

        <div className="bg-bg-secondary rounded-lg p-3">
          <div className="text-xs text-text-secondary mb-1">
            {t('payments.costOptimization.inProgressSavings')}
          </div>
          <div className="text-lg font-bold text-status-warning">
            {formatCurrency(inProgressSavings)}
          </div>
        </div>

        <div className="bg-bg-secondary rounded-lg p-3">
          <div className="text-xs text-text-secondary mb-1">
            {t('payments.costOptimization.completedSavings')}
          </div>
          <div className="text-lg font-bold text-status-success">
            {formatCurrency(completedSavings)}
          </div>
        </div>
      </div>

      {/* Optimization List */}
      <div className="flex-1 space-y-3 overflow-y-auto max-h-96">
        {sortedOptimizations.map((optimization) => (
          <div
            key={optimization.id}
            className="bg-bg-secondary rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-start flex-1">
                <div className="mr-3 text-text-tertiary">
                  {getCategoryIcon(optimization.category)}
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-text-primary mb-1">
                    {optimization.description}
                  </h4>
                  {optimization.wasteType && (
                    <span className={`inline-block px-2 py-1 rounded text-xs ${getWasteTypeColor(optimization.wasteType)}`}>
                      {optimization.wasteType}
                    </span>
                  )}
                </div>
              </div>
              <div className="text-right ml-4">
                <div className="text-lg font-bold text-text-primary">
                  {formatCurrency(optimization.potentialSavings)}
                </div>
                <div className="text-xs text-text-tertiary">
                  {t('payments.costOptimization.annualSavings')}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mt-3">
              <div className="flex items-center gap-4">
                {/* Status */}
                <div className={`flex items-center px-2 py-1 rounded-full ${getStatusColor(optimization.status)} bg-opacity-10`}>
                  {getStatusIcon(optimization.status)}
                  <span className="ml-1 text-xs font-medium">
                    {t(`payments.costOptimization.status.${optimization.status}`)}
                  </span>
                </div>

                {/* Effort */}
                <div className="flex items-center">
                  <Gauge className={`w-4 h-4 mr-1 ${getEffortColor(optimization.implementationEffort).split(' ')[0]}`} />
                  <span className="text-xs text-text-secondary">
                    {t(`payments.costOptimization.effort.${optimization.implementationEffort}`)}
                  </span>
                </div>

                {/* Priority */}
                <div className="text-xs text-text-tertiary">
                  {t('payments.costOptimization.priority')} #{optimization.priority}
                </div>
              </div>

              {optimization.status === 'identified' && (
                <button className="px-3 py-1 bg-interactive-primary text-white text-xs rounded hover:bg-interactive-hover transition-colors">
                  {t('payments.costOptimization.implement')}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Category Summary */}
      <div className="mt-6 pt-4 border-t border-border-secondary">
        <h3 className="text-sm font-medium text-text-secondary mb-3">
          {t('payments.costOptimization.byCategory')}
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {Object.entries(categoryStats).map(([category, stats]) => (
            <div key={category} className="flex items-center justify-between p-2 bg-bg-secondary rounded">
              <div className="flex items-center">
                {getCategoryIcon(category)}
                <span className="ml-2 text-xs text-text-secondary">{category}</span>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium text-text-primary">
                  {formatCurrency(stats.savings)}
                </div>
                <div className="text-xs text-text-tertiary">
                  {stats.count} {t('payments.costOptimization.items')}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Benchmark Comparison */}
      <div className="mt-4 p-3 bg-interactive-primary bg-opacity-10 rounded-lg">
        <div className="flex items-start">
          <Lightbulb className="w-4 h-4 text-interactive-primary mr-2 mt-0.5" />
          <div className="flex-1">
            <div className="text-sm font-medium text-text-primary mb-1">
              {t('payments.costOptimization.benchmarkTitle')}
            </div>
            <div className="text-xs text-text-secondary">
              {t('payments.costOptimization.benchmarkText')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CostOptimizationInsights;
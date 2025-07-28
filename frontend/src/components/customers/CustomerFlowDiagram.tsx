import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Users, UserPlus, UserMinus, TrendingUp } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { toPersianNumbers } from '../../utils/numberLocalization';

interface FlowData {
  source: string;
  target: string;
  value: number;
  color: string;
  percentage: number;
}

interface CustomerFlowData {
  period: string;
  jalaliMonth: string;
  flows: FlowData[];
  summary: {
    totalNewCustomers: number;
    totalConversions: number;
    totalChurned: number;
    netGrowth: number;
    conversionRate: number;
    churnRate: number;
    reactivationRate: number;
  };
}

interface CustomerFlowDiagramProps {
  data: CustomerFlowData;
  selectedPeriod: string;
}

const CustomerFlowDiagram: React.FC<CustomerFlowDiagramProps> = ({ data, selectedPeriod: _selectedPeriod }) => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();

  if (!data) return null;

  // Group flows by source and target for visual organization
  // Reserved for future flow node logic: const flowNodes = ['New Signups', 'Trial', 'Active', 'Upgraded', 'Suspended', 'Churned'];
  
  const getFlowsBySource = (source: string) => 
    data.flows.filter(flow => flow.source === source);

  const getFlowsByTarget = (target: string) => 
    data.flows.filter(flow => flow.target === target);

  const getNodeLabel = (node: string) => {
    const labels: Record<string, string> = {
      'New Signups': t('common.customers.flow.newSignups'),
      'Trial': t('common.customers.flow.trial'),
      'Active': t('common.customers.flow.active'),
      'Upgraded': t('common.customers.flow.upgraded'),
      'Downgraded': t('common.customers.flow.downgraded'),
      'Suspended': t('common.customers.flow.suspended'),
      'Churned': t('common.customers.flow.churned'),
      'At Risk': t('common.customers.flow.atRisk'),
      'Reactivated': t('common.customers.flow.reactivated')
    };
    return labels[node] || node;
  };

  const getNodeColor = (node: string) => {
    switch (node) {
      case 'New Signups': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Trial': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Active': return 'bg-green-100 text-green-700 border-green-200';
      case 'Upgraded': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Suspended': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Churned': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-bg-secondary text-text-secondary border-border-primary';
    }
  };

  const getNodeIcon = (node: string) => {
    switch (node) {
      case 'New Signups': return <UserPlus className="w-4 h-4" />;
      case 'Trial': return <Users className="w-4 h-4" />;
      case 'Active': return <Users className="w-4 h-4" />;
      case 'Upgraded': return <TrendingUp className="w-4 h-4" />;
      case 'Suspended': return <UserMinus className="w-4 h-4" />;
      case 'Churned': return <UserMinus className="w-4 h-4" />;
      default: return <Users className="w-4 h-4" />;
    }
  };


  return (
    <div className="bg-bg-primary p-6 rounded-lg shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold">
            {t('customer.analytics.customerFlow')}
          </h3>
          <p className="text-sm text-text-tertiary">
            {data.jalaliMonth} ({data.period})
          </p>
        </div>
      </div>

      {/* Flow Visualization */}
      <div className="space-y-6">
        {/* Top Level - Sources */}
        <div className="grid grid-cols-2 gap-4">
          <div className={`p-4 rounded-lg border ${getNodeColor('New Signups')}`}>
            <div className="flex items-center gap-2 mb-2">
              {getNodeIcon('New Signups')}
              <span className="font-medium">{getNodeLabel('New Signups')}</span>
            </div>
            <div className="text-2xl font-bold">
              {isRTL ? toPersianNumbers((data.summary?.totalNewCustomers || getFlowsBySource('New Signups').reduce((sum, f) => sum + f.value, 0)).toString()) : (data.summary?.totalNewCustomers || getFlowsBySource('New Signups').reduce((sum, f) => sum + f.value, 0))}
            </div>
          </div>
          
          <div className={`p-4 rounded-lg border ${getNodeColor('Trial')}`}>
            <div className="flex items-center gap-2 mb-2">
              {getNodeIcon('Trial')}
              <span className="font-medium">{getNodeLabel('Trial')}</span>
            </div>
            <div className="text-2xl font-bold">
              {isRTL ? toPersianNumbers(getFlowsByTarget('Trial').reduce((sum, f) => sum + f.value, 0).toString()) : getFlowsByTarget('Trial').reduce((sum, f) => sum + f.value, 0)}
            </div>
          </div>
        </div>

        {/* Flow Connections */}
        <div className="space-y-3">
          {data.flows.map((flow, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-bg-secondary rounded-lg">
              <div className="flex items-center gap-3">
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${getNodeColor(flow.source)}`}>
                  {getNodeLabel(flow.source)}
                </div>
                <ArrowRight className="w-4 h-4 text-text-tertiary" />
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${getNodeColor(flow.target)}`}>
                  {getNodeLabel(flow.target)}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-text-primary">
                  {isRTL ? toPersianNumbers(flow.value.toLocaleString('fa-IR')) : flow.value.toLocaleString()}
                </span>
                <span className="text-sm text-text-tertiary">
                  ({isRTL ? toPersianNumbers(flow.percentage.toFixed(1)) : flow.percentage.toFixed(1)}%)
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Level - Outcomes */}
        <div className="grid grid-cols-3 gap-4">
          <div className={`p-4 rounded-lg border ${getNodeColor('Active')}`}>
            <div className="flex items-center gap-2 mb-2">
              {getNodeIcon('Active')}
              <span className="font-medium">{getNodeLabel('Active')}</span>
            </div>
            <div className="text-lg font-bold">
              {isRTL ? toPersianNumbers((data.summary?.totalConversions || getFlowsByTarget('Active').reduce((sum, f) => sum + f.value, 0)).toString()) : (data.summary?.totalConversions || getFlowsByTarget('Active').reduce((sum, f) => sum + f.value, 0))}
            </div>
          </div>
          
          <div className={`p-4 rounded-lg border ${getNodeColor('Upgraded')}`}>
            <div className="flex items-center gap-2 mb-2">
              {getNodeIcon('Upgraded')}
              <span className="font-medium">{getNodeLabel('Upgraded')}</span>
            </div>
            <div className="text-lg font-bold">
              {isRTL ? toPersianNumbers(getFlowsByTarget('Upgraded').reduce((sum, f) => sum + f.value, 0).toString()) : getFlowsByTarget('Upgraded').reduce((sum, f) => sum + f.value, 0)}
            </div>
          </div>
          
          <div className={`p-4 rounded-lg border ${getNodeColor('Churned')}`}>
            <div className="flex items-center gap-2 mb-2">
              {getNodeIcon('Churned')}
              <span className="font-medium">{getNodeLabel('Churned')}</span>
            </div>
            <div className="text-lg font-bold">
              {isRTL ? toPersianNumbers((data.summary?.totalChurned || getFlowsByTarget('Churned').reduce((sum, f) => sum + f.value, 0)).toString()) : (data.summary?.totalChurned || getFlowsByTarget('Churned').reduce((sum, f) => sum + f.value, 0))}
            </div>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="mt-6 pt-4 border-t border-border-primary">
        <div className="grid grid-cols-4 gap-4 text-center text-sm text-text-secondary">
          <div>
            <div className="font-medium">{t('common.customers.flow.totalFlows')}</div>
            <div>{isRTL ? toPersianNumbers(data.flows.length.toString()) : data.flows.length}</div>
          </div>
          <div>
            <div className="font-medium">{t('common.customers.flow.netGrowth')}</div>
            <div className="font-semibold text-green-600">
              +{isRTL ? toPersianNumbers((data.summary?.netGrowth || 0).toLocaleString('fa-IR')) : (data.summary?.netGrowth || 0).toLocaleString()}
            </div>
          </div>
          <div>
            <div className="font-medium">{t('common.customers.flow.conversionRate')}</div>
            <div className="font-semibold text-blue-600">
              {isRTL ? toPersianNumbers(data.summary?.conversionRate?.toFixed(1) || '0.0') : (data.summary?.conversionRate?.toFixed(1) || '0.0')}%
            </div>
          </div>
          <div>
            <div className="font-medium">{t('common.customers.flow.churnRate')}</div>
            <div className="font-semibold text-red-600">
              {isRTL ? toPersianNumbers(data.summary?.churnRate?.toFixed(1) || '0.0') : (data.summary?.churnRate?.toFixed(1) || '0.0')}%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerFlowDiagram;
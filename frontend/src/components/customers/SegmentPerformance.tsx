import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Users, 
  ShieldAlert,
  UserPlus
} from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { toPersianNumbers, formatCompactNumber } from '../../utils/numberLocalization';
import LocalizedNumber from '../LocalizedNumber';

interface SegmentData {
  customers: number;
  revenue: number;
  churnRisk: number;
}

interface SegmentsData {
  segments: {
    enterprise: SegmentData;
    business: SegmentData;
    starter: SegmentData;
  };
}

interface SegmentPerformanceProps {
  data: SegmentsData;
  selectedSegment: string | null;
}

const SEGMENT_COLORS = {
  enterprise: 'bg-purple-600',
  business: 'bg-blue-600',
  starter: 'bg-green-600',
};

const SEGMENT_ICONS = {
  enterprise: ShieldAlert,
  business: Users,
  starter: UserPlus,
};

const SegmentPerformance: React.FC<SegmentPerformanceProps> = ({ 
  data, 
  selectedSegment 
}) => {
  const { t, i18n } = useTranslation();
  const { isRTL } = useLanguage();
  
  // Calculate total metrics
  const totalCustomers = data ? Object.values(data.segments).reduce((sum, segment) => sum + segment.customers, 0) : 0;
  const totalRevenue = data ? Object.values(data.segments).reduce((sum, segment) => sum + segment.revenue, 0) : 0;

  // Segment performance calculation
  const segmentPerformance = useMemo(() => {
    if (!data) return [];
    const { segments } = data;
    return Object.entries(segments).map(([segmentKey, segment]) => ({
      key: segmentKey,
      name: t(`customer.segments.${segmentKey}`),
      customers: segment.customers,
      revenue: segment.revenue,
      churnRisk: segment.churnRisk,
      customerPercentage: totalCustomers > 0 ? (segment.customers / totalCustomers) * 100 : 0,
      revenuePercentage: totalRevenue > 0 ? (segment.revenue / totalRevenue) * 100 : 0,
      color: SEGMENT_COLORS[segmentKey as keyof typeof SEGMENT_COLORS],
      Icon: SEGMENT_ICONS[segmentKey as keyof typeof SEGMENT_ICONS],
    })).sort((a, b) => b.revenue - a.revenue);
  }, [data, t, totalCustomers, totalRevenue]);

  // Churn risk color classification
  const getChurnRiskColor = (risk: number) => {
    if (risk <= 20) return 'text-green-600';
    if (risk <= 35) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="bg-bg-primary p-6 rounded-lg shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold">
            {t('customer.analytics.segmentPerformance')}
          </h3>
          <p className="text-sm text-text-tertiary">
            {t('customer.analytics.customerTiers')}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-sm">
            <span className="font-medium text-text-secondary">
              {isRTL ? toPersianNumbers(totalCustomers.toLocaleString('fa-IR')) : totalCustomers.toLocaleString()}
            </span>
            <span className="text-text-tertiary ml-1">
              {t('customer.analytics.totalCustomers')}
            </span>
          </div>
          <div className="text-sm">
            <LocalizedNumber 
              value={totalRevenue} 
              format="currency" 
              currency="IRR" 
              className="font-medium text-green-700" 
            />
            <span className="text-text-tertiary ml-1">
              {t('customer.analytics.totalRevenue')}
            </span>
          </div>
        </div>
      </div>

      {/* Segment Details */}
      <div className="space-y-4 mb-6">
        {segmentPerformance.map((segment) => {
          const SegmentIcon = segment.Icon;
          return (
            <div 
              key={segment.key} 
              className={`
                p-4 rounded-lg border transition-all duration-200 
                ${selectedSegment === segment.key 
                  ? 'border-blue-300 bg-blue-50' 
                  : 'border-border-primary hover:bg-bg-secondary'
                }
              `}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div 
                    className={`
                      w-12 h-12 rounded-full flex items-center justify-center 
                      ${segment.color} text-white
                    `}
                  >
                    <SegmentIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-semibold text-text-primary">
                      {segment.name}
                    </div>
                    <div className="text-sm text-text-tertiary">
                      {isRTL ? toPersianNumbers(segment.customers.toLocaleString('fa-IR')) : segment.customers.toLocaleString()} {t('customer.analytics.customers')}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <div className="text-sm text-text-secondary font-medium">
                      {isRTL ? toPersianNumbers(segment.customerPercentage.toFixed(1)) : segment.customerPercentage.toFixed(1)}%
                    </div>
                    <div className="text-xs text-text-tertiary">
                      {t('customer.analytics.customerShare')}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-green-700 font-medium">
                      <LocalizedNumber 
                        value={segment.revenue} 
                        format="currency" 
                        currency="IRR" 
                      />
                    </div>
                    <div className="text-xs text-text-tertiary">
                      {isRTL ? toPersianNumbers(segment.revenuePercentage.toFixed(1)) : segment.revenuePercentage.toFixed(1)}%
                    </div>
                  </div>
                  <div className="text-center">
                    <div className={`
                      text-sm font-medium 
                      ${getChurnRiskColor(segment.churnRisk)}
                    `}>
                      {isRTL ? toPersianNumbers(segment.churnRisk.toString()) : segment.churnRisk}%
                    </div>
                    <div className="text-xs text-text-tertiary">
                      {t('customer.analytics.churnRisk')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Insights and Warnings */}
      <div className="border-t pt-4 grid grid-cols-3 gap-4 text-sm">
        <div className="text-center">
          <div className="text-lg font-semibold text-purple-600">
            {segmentPerformance.length > 0 ? segmentPerformance[0].name : 'N/A'}
          </div>
          <div className="text-text-secondary">
            {t('customer.analytics.topPerformingSegment')}
          </div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-red-600">
            {segmentPerformance.find(s => s.churnRisk > 30)?.name || 'N/A'}
          </div>
          <div className="text-text-secondary">
            {t('customer.analytics.highestChurnRisk')}
          </div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-green-600">
            <LocalizedNumber 
              value={segmentPerformance.length > 0 ? Math.max(...segmentPerformance.map(s => s.revenue)) : 0} 
              format="currency" 
              currency="IRR" 
            />
          </div>
          <div className="text-text-secondary">
            {t('customer.analytics.highestRevenue')}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SegmentPerformance;
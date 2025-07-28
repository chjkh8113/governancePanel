import React from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, Users, TrendingDown } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { toPersianNumbers } from '../../utils/numberLocalization';
import LocalizedNumber from '../LocalizedNumber';

interface CohortData {
  cohortMonth: string;
  jalaliMonth: string;
  initialSize: number;
  retentionByMonth: number[];
  lifetimeValue: number;
  averageRevenue: number;
}

interface CohortAnalysisData {
  dateRange: string;
  cohorts: CohortData[];
  summary: {
    averageRetention: {
      month1: number;
      month3: number;
      month6: number;
      month12: number;
    };
    bestCohort: {
      month: string;
      jalaliMonth: string;
      retentionMonth1: number;
      lifetimeValue: number;
    };
    overallTrend: string;
    totalCustomersAnalyzed: number;
  };
}

interface CohortAnalysisGridProps {
  data: CohortAnalysisData;
}

const CohortAnalysisGrid: React.FC<CohortAnalysisGridProps> = ({ data }) => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();

  if (!data) return null;

  // Generate month headers (0 to 11 representing months after initial)
  const monthHeaders = Array.from({ length: 12 }, (_, i) => i);

  // Get color based on retention percentage
  const getRetentionColor = (retention: number) => {
    if (retention >= 80) return 'bg-green-100 text-green-800 border-green-200';
    if (retention >= 60) return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    if (retention >= 40) return 'bg-orange-100 text-orange-800 border-orange-200';
    return 'bg-red-100 text-red-800 border-red-200';
  };

  // Get cohort performance status
  const getCohortStatus = (cohort: CohortData) => {
    const retention12Month = cohort.retentionByMonth[11] || 0;
    if (retention12Month >= 40) return { icon: <Users className="w-4 h-4 text-green-600" />, label: t('common.customers.cohort.strong'), color: 'text-green-600' };
    if (retention12Month >= 30) return { icon: <Calendar className="w-4 h-4 text-yellow-600" />, label: t('common.customers.cohort.moderate'), color: 'text-yellow-600' };
    return { icon: <TrendingDown className="w-4 h-4 text-red-600" />, label: t('common.customers.cohort.weak'), color: 'text-red-600' };
  };

  return (
    <div className="bg-bg-primary p-6 rounded-lg shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold">
            {t('customer.analytics.cohortAnalysis')}
          </h3>
          <p className="text-sm text-text-tertiary">
            {t('common.customers.cohort.retentionAnalysis')}
          </p>
        </div>
      </div>

      {/* Cohort Grid Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border-primary">
              <th className="text-left py-3 px-2 font-medium text-text-secondary min-w-32">
                {t('common.customers.cohort.cohortMonth')}
              </th>
              <th className="text-left py-3 px-2 font-medium text-text-secondary min-w-20">
                {t('common.customers.cohort.size')}
              </th>
              {monthHeaders.map((month) => (
                <th key={month} className="text-center py-3 px-2 font-medium text-text-secondary min-w-16">
                  M{month}
                </th>
              ))}
              <th className="text-left py-3 px-2 font-medium text-text-secondary min-w-20">
                {t('common.customers.cohort.ltv')}
              </th>
              <th className="text-left py-3 px-2 font-medium text-text-secondary min-w-20">
                {t('common.customers.cohort.status')}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-primary">
            {data.cohorts.map((cohort, index) => {
              const status = getCohortStatus(cohort);
              return (
                <tr key={index} className="hover:bg-bg-secondary">
                  <td className="py-3 px-2">
                    <div>
                      <div className="font-medium text-text-primary">
                        {cohort.jalaliMonth}
                      </div>
                      <div className="text-xs text-text-tertiary">
                        {isRTL ? toPersianNumbers(cohort.cohortMonth) : cohort.cohortMonth}
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-2 font-medium">
                    {isRTL ? toPersianNumbers(cohort.initialSize.toLocaleString('fa-IR')) : cohort.initialSize.toLocaleString()}
                  </td>
                  {monthHeaders.map((monthIndex) => {
                    const retention = cohort.retentionByMonth[monthIndex];
                    if (retention === undefined) {
                      return (
                        <td key={monthIndex} className="py-3 px-2 text-center">
                          <div className="w-10 h-8 bg-bg-tertiary rounded border border-border-primary flex items-center justify-center">
                            -
                          </div>
                        </td>
                      );
                    }
                    return (
                      <td key={monthIndex} className="py-3 px-2 text-center">
                        <div className={`w-10 h-8 rounded border text-xs font-medium flex items-center justify-center ${getRetentionColor(retention)}`}>
                          {isRTL ? toPersianNumbers(retention.toString()) : retention}%
                        </div>
                      </td>
                    );
                  })}
                  <td className="py-3 px-2">
                    <div className="font-medium text-text-primary">
                      <LocalizedNumber 
                        value={cohort.lifetimeValue} 
                        format="currency" 
                        currency="IRR" 
                      />
                    </div>
                    <div className="text-xs text-text-tertiary">
                      {t('common.customers.cohort.average')}: <LocalizedNumber 
                        value={cohort.averageRevenue} 
                        format="currency" 
                        currency="IRR" 
                      />
                    </div>
                  </td>
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-2">
                      {status.icon}
                      <span className={`text-xs font-medium ${status.color}`}>
                        {status.label}
                      </span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Insights Summary */}
      <div className="mt-6 pt-4 border-t border-border-primary">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          <div className="text-center">
            <div className="font-semibold text-blue-600 text-lg">
              {isRTL ? toPersianNumbers((data.summary?.averageRetention?.month12?.toFixed(1) || '0.0')) : (data.summary?.averageRetention?.month12?.toFixed(1) || '0.0')}%
            </div>
            <div className="text-text-secondary">{t('common.customers.cohort.average12MRetention')}</div>
          </div>
          <div className="text-center">
            <div className="font-semibold text-green-600 text-lg">
              <LocalizedNumber 
                value={data.cohorts.length > 0 ? Math.round(data.cohorts.reduce((sum, c) => sum + c.lifetimeValue, 0) / data.cohorts.length) : 0} 
                format="currency" 
                currency="IRR" 
              />
            </div>
            <div className="text-text-secondary">{t('common.customers.cohort.averageLTV')}</div>
          </div>
          <div className="text-center">
            <div className="font-semibold text-purple-600 text-lg">
              <LocalizedNumber 
                value={data.summary?.bestCohort?.lifetimeValue || Math.max(...data.cohorts.map(c => c.lifetimeValue))} 
                format="currency" 
                currency="IRR" 
              />
            </div>
            <div className="text-text-secondary">{t('common.customers.cohort.highestLTV')}</div>
          </div>
          <div className="text-center">
            <div className="font-semibold text-orange-600 text-lg">
              {data.summary?.bestCohort?.jalaliMonth || data.summary?.bestCohort?.month || 'N/A'}
            </div>
            <div className="text-text-secondary">{t('common.customers.cohort.bestCohort')}</div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-4 h-3 bg-green-100 border border-green-200 rounded"></div>
          <span className="text-text-secondary">{isRTL ? '۸۰٪+' : '80%+'} {t('common.customers.cohort.retention')}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-3 bg-yellow-100 border border-yellow-200 rounded"></div>
          <span className="text-text-secondary">{isRTL ? '۶۰-۷۹٪' : '60-79%'} {t('common.customers.cohort.retention')}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-3 bg-orange-100 border border-orange-200 rounded"></div>
          <span className="text-text-secondary">{isRTL ? '۴۰-۵۹٪' : '40-59%'} {t('common.customers.cohort.retention')}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-3 bg-red-100 border border-red-200 rounded"></div>
          <span className="text-text-secondary">{isRTL ? '<۴۰٪' : '<40%'} {t('common.customers.cohort.retention')}</span>
        </div>
      </div>
    </div>
  );
};

export default CohortAnalysisGrid;
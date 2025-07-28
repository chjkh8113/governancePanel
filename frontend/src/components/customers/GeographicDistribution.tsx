import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { TrendingUp, TrendingDown, Users } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { toPersianNumbers } from '../../utils/numberLocalization';

interface Province {
  id: string;
  nameEn: string;
  nameFa: string;
  customers: number;
  percentage: number;
  growth: number;
  density: string;
}

interface GeographicData {
  totalCustomers: number;
  provinces: Province[];
  topCities: {
    name: string;
    customers: number;
    growth: number;
  }[];
}

interface GeographicDistributionProps {
  data: GeographicData;
}

const GeographicDistribution: React.FC<GeographicDistributionProps> = ({ data }) => {
  const { t, i18n } = useTranslation();
  const { isRTL } = useLanguage();

  // Removed early return for react-hooks/rules-of-hooks compatibility

  // Sort provinces by number of customers (descending)
  const sortedProvinces = useMemo(() => {
    return [...data.provinces].sort((a, b) => b.customers - a.customers);
  }, [data.provinces]);

  // Get color for growth rate
  const getGrowthColor = (growth: number) => {
    if (growth >= 5) return 'text-green-600';
    if (growth >= 3) return 'text-yellow-600';
    return 'text-red-600';
  };

  // Get density classification color
  const getDensityColor = (density: string) => {
    switch (density) {
      case 'high': return 'bg-green-100 text-green-800 border-green-300';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'low': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-bg-secondary text-text-primary border-border-secondary';
    }
  };

  return (
    <div className="bg-bg-primary p-6 rounded-lg shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold">
            {t('customer.analytics.geographicDistribution')}
          </h3>
          <p className="text-sm text-text-tertiary">
            {t('customer.analytics.customersByProvince')}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-sm">
            <span className="font-medium text-text-secondary">
              {isRTL ? toPersianNumbers(data.totalCustomers.toLocaleString('fa-IR')) : data.totalCustomers.toLocaleString()}
            </span>
            <span className="text-text-tertiary ml-1">
              {t('customer.analytics.totalCustomers')}
            </span>
          </div>
        </div>
      </div>

      {/* Province List */}
      <div className="space-y-3 mb-6">
        {sortedProvinces.map((province, index) => (
          <div 
            key={province.id} 
            className="flex items-center justify-between p-3 bg-bg-secondary rounded-lg hover:bg-bg-tertiary transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 text-center text-sm font-medium text-text-tertiary">
                #{isRTL ? toPersianNumbers((index + 1).toString()) : (index + 1)}
              </div>
              <div>
                <div className="font-semibold text-text-primary">
                  {isRTL ? province.nameFa : `${province.nameFa} (${province.nameEn})`}
                </div>
                <div className="text-xs text-text-tertiary">
                  {isRTL ? toPersianNumbers(province.customers.toLocaleString('fa-IR')) : province.customers.toLocaleString()} {t('customer.analytics.customers')}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className={`px-2 py-1 rounded-full text-xs font-medium ${getDensityColor(province.density)}`}>
                {t(`customer.analytics.density.${province.density}`)}
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-sm font-medium ${getGrowthColor(province.growth)}`}>
                  {province.growth > 0 ? '+' : ''}{isRTL ? toPersianNumbers(province.growth.toFixed(1)) : province.growth.toFixed(1)}%
                </span>
                {province.growth > 0 ? (
                  <TrendingUp className={`w-4 h-4 ${getGrowthColor(province.growth)}`} />
                ) : (
                  <TrendingDown className={`w-4 h-4 ${getGrowthColor(province.growth)}`} />
                )}
              </div>
              <div className="text-sm text-text-tertiary">
                {isRTL ? toPersianNumbers(province.percentage.toFixed(1)) : province.percentage.toFixed(1)}%
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Top Cities */}
      <div className="grid grid-cols-3 gap-4 border-t border-border-primary pt-4 text-sm">
        {data.topCities.map((city, index) => (
          <div key={index} className="text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Users className="w-5 h-5 text-blue-600" />
              <span className="font-semibold text-blue-600">
                {city.name}
              </span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="text-text-primary font-medium">
                {isRTL ? toPersianNumbers(city.customers.toLocaleString('fa-IR')) : city.customers.toLocaleString()}
              </span>
              <span className={`text-sm font-medium ${
                city.growth > 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {city.growth > 0 ? '+' : ''}{isRTL ? toPersianNumbers(city.growth.toFixed(1)) : city.growth.toFixed(1)}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GeographicDistribution;
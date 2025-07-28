import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  TrendingUp, 
  TrendingDown, 
  BarChart, 
  CloudSun, 
  AlertCircle 
} from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { toPersianNumbers } from '../../utils/numberLocalization';

interface PredictionDataPoint {
  jalaliDate: string;
  predicted: number;
  confidence: number;
}

interface PredictionData {
  forecastPeriod: string;
  confidence: number;
  predictedGrowth: number;
  seasonalFactors: string[];
  data: PredictionDataPoint[];
}

interface TrendPredictorProps {
  data: PredictionData;
}

const TrendPredictor: React.FC<TrendPredictorProps> = ({ data }) => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();

  // Format seasonal factors
  const formattedSeasonalFactors = useMemo(() => 
    data?.seasonalFactors.map(factor => 
      t(`customer.analytics.seasonalFactors.${factor}`)
    ).join(', ') || '',
    [data?.seasonalFactors, t]
  );

  if (!data) return null;

  // Determine confidence color and icon
  const getConfidenceStyle = (confidence: number) => {
    if (confidence >= 0.8) return { color: 'text-green-600', label: t('customer.analytics.confidence.high') };
    if (confidence >= 0.6) return { color: 'text-yellow-600', label: t('customer.analytics.confidence.medium') };
    return { color: 'text-red-600', label: t('customer.analytics.confidence.low') };
  };


  // Determine overall trend direction
  const trendDirection = data.predictedGrowth >= 0 ? 'positive' : 'negative';

  return (
    <div className="bg-bg-primary p-6 rounded-lg shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold">
            {t('customer.analytics.aiTrendPredictor')}
          </h3>
          <p className="text-sm text-text-tertiary">
            {t('customer.analytics.forecastPeriod', { period: data.forecastPeriod })}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className={`flex items-center gap-1 ${
            getConfidenceStyle(data.confidence).color
          }`}>
            <AlertCircle className="w-4 h-4" />
            <span className="text-sm font-medium">
              {getConfidenceStyle(data.confidence).label}
            </span>
          </div>
        </div>
      </div>

      {/* Trend Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            {trendDirection === 'positive' ? (
              <TrendingUp className="w-5 h-5 text-green-600" />
            ) : (
              <TrendingDown className="w-5 h-5 text-red-600" />
            )}
            <span className={`text-lg font-semibold ${
              trendDirection === 'positive' ? 'text-green-600' : 'text-red-600'
            }`}>
              {data.predictedGrowth > 0 ? '+' : ''}{isRTL ? toPersianNumbers(data.predictedGrowth.toFixed(1)) : data.predictedGrowth.toFixed(1)}%
            </span>
          </div>
          <div className="text-text-secondary text-sm">
            {t('customer.analytics.predictedGrowth')}
          </div>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <CloudSun className="w-5 h-5 text-blue-600" />
            <span className="text-lg font-semibold text-blue-600">
              {formattedSeasonalFactors}
            </span>
          </div>
          <div className="text-text-secondary text-sm">
            {t('customer.analytics.seasonalFactors')}
          </div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-purple-600">
            {isRTL ? toPersianNumbers(data.data[data.data.length - 1].predicted.toLocaleString('fa-IR')) : data.data[data.data.length - 1].predicted.toLocaleString()}
          </div>
          <div className="text-text-secondary text-sm">
            {t('customer.analytics.finalPrediction')}
          </div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-indigo-600">
            {isRTL ? toPersianNumbers(data.data.length.toString()) : data.data.length}
          </div>
          <div className="text-text-secondary text-sm">
            {t('customer.analytics.forecastMonths')}
          </div>
        </div>
      </div>

      {/* Prediction Timeline */}
      <div className="border-t border-border-primary pt-6">
        <div className="flex justify-between items-end h-32">
          {data.data.map((point, index) => {
            const confidenceStyle = getConfidenceStyle(point.confidence);
            const height = (point.predicted / Math.max(...data.data.map(p => p.predicted))) * 100;
            return (
              <div key={index} className="flex flex-col items-center w-full">
                <div 
                  className={`w-10 ${confidenceStyle.color} rounded-t-lg`} 
                  style={{ height: `${height}%` }}
                  title={`${t('customer.analytics.confidence.label')}: ${isRTL ? toPersianNumbers((point.confidence * 100).toFixed(0)) : (point.confidence * 100).toFixed(0)}%`}
                />
                <div className="text-xs text-text-secondary mt-2">
                  {isRTL ? toPersianNumbers(point.jalaliDate.split('/').slice(1).join('/')) : point.jalaliDate.split('/').slice(1).join('/')}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* AI Context */}
      <div className="mt-6 pt-4 border-t border-border-primary text-xs text-text-tertiary">
        <div className="flex items-center gap-2">
          <BarChart className="w-4 h-4" />
          <span>
            {t('customer.analytics.aiPredictionDisclaimer')}
          </span>
        </div>
      </div>
    </div>
  );
};

export default TrendPredictor;
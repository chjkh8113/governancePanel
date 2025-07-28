import React, { useEffect, useRef, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { TrendingUp, TrendingDown, Target } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { toPersianNumbers } from '../../utils/numberLocalization';

interface GrowthVelocityData {
  current: number;
  target: number;
  historical: number;
  unit: string;
  period: string;
  status: string;
  zones: {
    green: { min: number; max: number; label: { en: string; fa: string } };
    yellow: { min: number; max: number; label: { en: string; fa: string } };
    red: { min: number; max: number; label: { en: string; fa: string } };
  };
  needlePosition: number;
  lastUpdated: string;
  monthlyHistory: Array<{ jalaliMonth: string; value: number }>;
  projectedNextMonth: {
    value: number;
    confidence: number;
    jalaliMonth: string;
  };
  factors: Array<{
    name: { en: string; fa: string };
    impact: number;
    trend: string;
  }>;
  benchmarks: {
    industry: number;
    competitors: number;
    bestInClass: number;
  };
}

interface GrowthVelocityMeterProps {
  data: GrowthVelocityData;
}

const GrowthVelocityMeter: React.FC<GrowthVelocityMeterProps> = ({ data }) => {
  const { t, i18n } = useTranslation();
  const { isRTL } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const drawGauge = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height - 20;
    const radius = 120;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw gauge background
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, Math.PI, 2 * Math.PI);
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 20;
    ctx.stroke();

    // Draw colored zones
    const drawZone = (startAngle: number, endAngle: number, color: string) => {
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.strokeStyle = color;
      ctx.lineWidth = 20;
      ctx.stroke();
    };

    // Red zone (0-40%)
    drawZone(Math.PI, Math.PI + (0.4 * Math.PI), '#ef4444');
    // Yellow zone (40-80%)
    drawZone(Math.PI + (0.4 * Math.PI), Math.PI + (0.8 * Math.PI), '#eab308');
    // Green zone (80-100%)
    drawZone(Math.PI + (0.8 * Math.PI), 2 * Math.PI, '#22c55e');

    // Draw needle
    const needleAngle = Math.PI + ((data.needlePosition / 100) * Math.PI);
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(
      centerX + Math.cos(needleAngle) * (radius - 10),
      centerY + Math.sin(needleAngle) * (radius - 10)
    );
    ctx.strokeStyle = '#1f2937';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Draw center circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, 8, 0, 2 * Math.PI);
    ctx.fillStyle = '#1f2937';
    ctx.fill();

    // Draw scale numbers
    ctx.fillStyle = '#6b7280';
    ctx.font = '12px Inter';
    ctx.textAlign = 'center';
    for (let i = 0; i <= 8; i++) {
      const angle = Math.PI + (i / 8) * Math.PI;
      const x = centerX + Math.cos(angle) * (radius + 15);
      const y = centerY + Math.sin(angle) * (radius + 15) + 4;
      ctx.fillText(isRTL ? toPersianNumbers(i.toString()) : i.toString(), x, y);
    }
  }, [data]);

  useEffect(() => {
    if (canvasRef.current && data) {
      drawGauge();
    }
  }, [data, i18n.language, drawGauge]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'above-target': return 'text-green-600';
      case 'approaching-target': return 'text-yellow-600';
      case 'below-target': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'above-target': return <TrendingUp className="w-5 h-5 text-green-600" />;
      case 'approaching-target': return <Target className="w-5 h-5 text-yellow-600" />;
      case 'below-target': return <TrendingDown className="w-5 h-5 text-red-600" />;
      default: return null;
    }
  };

  if (!data) return null;

  return (
    <div className="bg-bg-primary p-6 rounded-lg shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">
          {t('customer.analytics.growthVelocityMeter')}
        </h3>
        <div className={`flex items-center gap-2 ${getStatusColor(data.status)}`}>
          {getStatusIcon(data.status)}
          <span className="text-sm font-medium">
            {data.zones[data.status as keyof typeof data.zones]?.label[i18n.language as 'en' | 'fa']}
          </span>
        </div>
      </div>

      {/* Gauge Chart */}
      <div className="flex justify-center mb-6">
        <div className="relative">
          <canvas
            ref={canvasRef}
            width={280}
            height={160}
            className="block"
          />
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-center">
            <div className="text-2xl font-bold text-text-primary">
              {isRTL ? toPersianNumbers(data.current.toFixed(1)) : data.current.toFixed(1)}%
            </div>
            <div className="text-sm text-text-tertiary">
              {t('customer.analytics.current')}
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center">
          <div className="text-lg font-semibold text-blue-600">
            {isRTL ? toPersianNumbers(data.target.toFixed(1)) : data.target.toFixed(1)}%
          </div>
          <div className="text-sm text-text-tertiary">
            {t('customer.analytics.target')}
          </div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-text-secondary">
            {isRTL ? toPersianNumbers(data.historical.toFixed(1)) : data.historical.toFixed(1)}%
          </div>
          <div className="text-sm text-text-tertiary">
            {t('customer.analytics.historical')}
          </div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-purple-600">
            {isRTL ? toPersianNumbers(data.projectedNextMonth.value.toFixed(1)) : data.projectedNextMonth.value.toFixed(1)}%
          </div>
          <div className="text-sm text-text-tertiary">
            {t('customer.analytics.projected')}
          </div>
        </div>
      </div>

      {/* Growth Factors */}
      <div className="mb-4">
        <h4 className="text-sm font-medium text-text-secondary mb-3">
          {t('customer.analytics.growthFactors')}
        </h4>
        <div className="space-y-2">
          {data.factors.map((factor, index) => (
            <div key={index} className="flex items-center justify-between py-2 px-3 bg-bg-secondary rounded">
              <span className="text-sm text-text-secondary">
                {factor.name[i18n.language as 'en' | 'fa']}
              </span>
              <div className="flex items-center gap-2">
                <span className={`text-sm font-medium ${
                  factor.impact > 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {factor.impact > 0 ? '+' : ''}{isRTL ? toPersianNumbers(factor.impact.toFixed(1)) : factor.impact.toFixed(1)}%
                </span>
                {factor.trend === 'positive' ? (
                  <TrendingUp className="w-4 h-4 text-green-600" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-red-600" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Benchmarks */}
      <div className="grid grid-cols-3 gap-3 text-xs text-text-tertiary">
        <div className="text-center">
          <div className="font-medium">{t('customer.analytics.industry')}</div>
          <div>{isRTL ? toPersianNumbers(data.benchmarks.industry.toString()) : data.benchmarks.industry}%</div>
        </div>
        <div className="text-center">
          <div className="font-medium">{t('customer.analytics.competitors')}</div>
          <div>{isRTL ? toPersianNumbers(data.benchmarks.competitors.toString()) : data.benchmarks.competitors}%</div>
        </div>
        <div className="text-center">
          <div className="font-medium">{t('customer.analytics.bestInClass')}</div>
          <div>{isRTL ? toPersianNumbers(data.benchmarks.bestInClass.toString()) : data.benchmarks.bestInClass}%</div>
        </div>
      </div>
    </div>
  );
};

export default GrowthVelocityMeter;
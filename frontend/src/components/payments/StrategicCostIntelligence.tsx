import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Brain, 
  TrendingUp, 
  TrendingDown,
  Target,
  AlertTriangle,
  Lightbulb,
  BarChart3,
  Bell,
  Activity,
  Zap
} from 'lucide-react';
import { Radar, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
} from 'chart.js';
import type { StrategicInsight } from '../../services/mockPaymentsData';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

interface StrategicCostIntelligenceProps {
  data: StrategicInsight[];
  filters: Record<string, unknown>;
}

const StrategicCostIntelligence: React.FC<StrategicCostIntelligenceProps> = ({ data }) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'fa';
  const [selectedView, setSelectedView] = useState<'insights' | 'kpis' | 'scenarios' | 'alerts'>('insights');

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

  // KPI data
  const kpiData = {
    opexAsRevenue: 18.5,
    costEfficiencyRatio: 0.82,
    yoyChange: -3.2,
    productivityIndex: 1.15
  };

  // Radar chart for multi-dimensional analysis
  const radarData = {
    labels: [
      t('payments.strategic.efficiency'),
      t('payments.strategic.automation'),
      t('payments.strategic.optimization'),
      t('payments.strategic.scalability'),
      t('payments.strategic.riskManagement'),
      t('payments.strategic.compliance')
    ],
    datasets: [
      {
        label: t('payments.strategic.current'),
        data: [75, 60, 80, 70, 85, 92],
        borderColor: 'rgb(99, 102, 241)',
        backgroundColor: 'rgba(99, 102, 241, 0.2)',
        pointBackgroundColor: 'rgb(99, 102, 241)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgb(99, 102, 241)'
      },
      {
        label: t('payments.strategic.target'),
        data: [85, 80, 90, 85, 90, 95],
        borderColor: 'rgb(16, 185, 129)',
        backgroundColor: 'rgba(16, 185, 129, 0.2)',
        pointBackgroundColor: 'rgb(16, 185, 129)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgb(16, 185, 129)'
      }
    ]
  };

  const radarOptions = {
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
      }
    },
    scales: {
      r: {
        beginAtZero: true,
        max: 100,
        ticks: {
          stepSize: 20,
          font: {
            family: isRTL ? 'IRANSans' : 'Inter'
          }
        },
        pointLabels: {
          font: {
            family: isRTL ? 'IRANSans' : 'Inter',
            size: 11
          }
        }
      }
    }
  };

  // Forecast data
  const forecastData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: t('payments.strategic.actual'),
        data: [3.8, 3.9, 4.1, 4.0, 4.2, 4.3, null, null, null, null, null, null],
        borderColor: 'rgb(99, 102, 241)',
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        tension: 0.4
      },
      {
        label: t('payments.strategic.forecast'),
        data: [null, null, null, null, null, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9],
        borderColor: 'rgb(239, 68, 68)',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        borderDash: [5, 5],
        tension: 0.4
      }
    ]
  };

  const forecastOptions = {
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
            return `${context.dataset.label}: ${context.parsed.y ? `$${context.parsed.y}M` : ''}`;
          }
        }
      }
    },
    scales: {
      x: {
        reverse: isRTL,
        grid: {
          display: false
        },
        ticks: {
          font: {
            family: isRTL ? 'IRANSans' : 'Inter'
          }
        }
      },
      y: {
        position: (isRTL ? 'right' : 'left') as const,
        ticks: {
          callback: (value: any) => `$${value}M`,
          font: {
            family: isRTL ? 'IRANSans' : 'Inter'
          }
        }
      }
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'cost reduction':
        return <TrendingDown className="w-5 h-5" />;
      case 'efficiency':
        return <Activity className="w-5 h-5" />;
      case 'investment':
        return <TrendingUp className="w-5 h-5" />;
      case 'risk':
        return <AlertTriangle className="w-5 h-5" />;
      default:
        return <Lightbulb className="w-5 h-5" />;
    }
  };

  const getImpactColor = (impact: number) => {
    if (impact > 0) return 'text-status-success';
    if (impact < 0) return 'text-status-error';
    return 'text-text-secondary';
  };

  // What-if scenarios
  const scenarios = [
    {
      name: t('payments.strategic.scenario1'),
      description: t('payments.strategic.scenario1Desc'),
      impact: 15,
      costIncrease: 2500000,
      efficiency: 'high'
    },
    {
      name: t('payments.strategic.scenario2'),
      description: t('payments.strategic.scenario2Desc'),
      impact: -5,
      costIncrease: -1200000,
      efficiency: 'medium'
    },
    {
      name: t('payments.strategic.scenario3'),
      description: t('payments.strategic.scenario3Desc'),
      impact: 8,
      costIncrease: 1800000,
      efficiency: 'low'
    }
  ];

  // Automated alerts
  const alerts = [
    {
      type: 'threshold',
      message: t('payments.strategic.alert1'),
      severity: 'high',
      timestamp: new Date().toISOString()
    },
    {
      type: 'pattern',
      message: t('payments.strategic.alert2'),
      severity: 'medium',
      timestamp: new Date(Date.now() - 3600000).toISOString()
    },
    {
      type: 'contract',
      message: t('payments.strategic.alert3'),
      severity: 'low',
      timestamp: new Date(Date.now() - 7200000).toISOString()
    }
  ];

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 gap-4">
        <h2 className="text-xl font-semibold text-text-primary">
          {t('payments.strategic.title')}
        </h2>

        {/* View Toggle */}
        <div className="flex gap-2">
          {(['insights', 'kpis', 'scenarios', 'alerts'] as const).map((view) => (
            <button
              key={view}
              onClick={() => setSelectedView(view)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedView === view
                  ? 'bg-interactive-primary text-white'
                  : 'bg-bg-secondary text-text-secondary hover:bg-bg-tertiary'
              }`}
            >
              {t(`payments.strategic.view.${view}`)}
            </button>
          ))}
        </div>
      </div>

      {/* Insights View */}
      {selectedView === 'insights' && (
        <div className="space-y-6">
          {/* Executive Summary */}
          <div className="bg-bg-secondary rounded-lg p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
              <Brain className="w-5 h-5 mr-2" />
              {t('payments.strategic.executiveInsights')}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.map((insight) => (
                <div key={insight.id} className="bg-bg-primary rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-start">
                      <div className="mr-3 text-text-tertiary">
                        {getCategoryIcon(insight.category)}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-text-primary mb-1">
                          {insight.insight}
                        </div>
                        <div className={`text-xl font-bold ${getImpactColor(insight.impact)}`}>
                          {insight.impact !== 0 && formatCurrency(Math.abs(insight.impact))}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-interactive-primary">
                        {insight.confidence}%
                      </div>
                      <div className="text-xs text-text-tertiary">
                        {t('payments.strategic.confidence')}
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-3 p-3 bg-bg-secondary rounded">
                    <div className="text-xs font-medium text-text-secondary mb-1">
                      {t('payments.strategic.recommendation')}
                    </div>
                    <div className="text-sm text-text-primary">{insight.recommendation}</div>
                  </div>
                  
                  <div className="mt-2 flex items-center justify-between text-xs text-text-tertiary">
                    <span>{insight.dataPoints} {t('payments.strategic.dataPoints')}</span>
                    <span className={`px-2 py-1 rounded ${
                      insight.category === 'Cost Reduction' ? 'bg-status-success bg-opacity-10 text-status-success' :
                      insight.category === 'Risk' ? 'bg-status-error bg-opacity-10 text-status-error' :
                      'bg-interactive-primary bg-opacity-10 text-interactive-primary'
                    }`}>
                      {insight.category}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Predictive Analytics */}
          <div className="bg-bg-secondary rounded-lg p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">
              {t('payments.strategic.expenseForecast')}
            </h3>
            <div style={{ height: '250px' }}>
              <Line data={forecastData} options={forecastOptions} />
            </div>
          </div>
        </div>
      )}

      {/* KPIs View */}
      {selectedView === 'kpis' && (
        <div className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-bg-secondary rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-text-secondary text-sm">
                  {t('payments.strategic.opexAsRevenue')}
                </span>
                <BarChart3 className="w-4 h-4 text-text-tertiary" />
              </div>
              <div className="text-2xl font-bold text-text-primary">
                {formatPercentage(kpiData.opexAsRevenue)}
              </div>
              <div className="text-xs text-status-success mt-1">
                {t('payments.strategic.belowTarget')}
              </div>
            </div>

            <div className="bg-bg-secondary rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-text-secondary text-sm">
                  {t('payments.strategic.costEfficiency')}
                </span>
                <Activity className="w-4 h-4 text-text-tertiary" />
              </div>
              <div className="text-2xl font-bold text-text-primary">
                {kpiData.costEfficiencyRatio.toFixed(2)}
              </div>
              <div className="text-xs text-text-tertiary mt-1">
                {t('payments.strategic.ratio')}
              </div>
            </div>

            <div className="bg-bg-secondary rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-text-secondary text-sm">
                  {t('payments.strategic.yoyChange')}
                </span>
                <TrendingDown className="w-4 h-4 text-status-success" />
              </div>
              <div className="text-2xl font-bold text-status-success">
                {kpiData.yoyChange}%
              </div>
              <div className="text-xs text-text-tertiary mt-1">
                {t('payments.strategic.reduction')}
              </div>
            </div>

            <div className="bg-bg-secondary rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-text-secondary text-sm">
                  {t('payments.strategic.productivity')}
                </span>
                <Zap className="w-4 h-4 text-text-tertiary" />
              </div>
              <div className="text-2xl font-bold text-text-primary">
                {kpiData.productivityIndex.toFixed(2)}
              </div>
              <div className="text-xs text-status-success mt-1">
                {t('payments.strategic.improving')}
              </div>
            </div>
          </div>

          {/* Multi-dimensional Analysis */}
          <div className="bg-bg-secondary rounded-lg p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">
              {t('payments.strategic.performanceRadar')}
            </h3>
            <div style={{ height: '300px' }}>
              <Radar data={radarData} options={radarOptions} />
            </div>
          </div>
        </div>
      )}

      {/* Scenarios View */}
      {selectedView === 'scenarios' && (
        <div className="space-y-4">
          <div className="bg-bg-secondary rounded-lg p-4">
            <h3 className="text-sm font-medium text-text-secondary mb-3">
              {t('payments.strategic.whatIfAnalysis')}
            </h3>
            {scenarios.map((scenario, index) => (
              <div key={index} className="mb-4 p-4 bg-bg-primary rounded-lg">
                <h4 className="text-sm font-semibold text-text-primary mb-2">{scenario.name}</h4>
                <p className="text-xs text-text-secondary mb-3">{scenario.description}</p>
                
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <div className="text-xs text-text-tertiary">{t('payments.strategic.growthImpact')}</div>
                    <div className={`text-lg font-bold ${scenario.impact > 0 ? 'text-status-success' : 'text-status-error'}`}>
                      {scenario.impact > 0 ? '+' : ''}{scenario.impact}%
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-text-tertiary">{t('payments.strategic.costChange')}</div>
                    <div className={`text-lg font-bold ${scenario.costIncrease > 0 ? 'text-status-error' : 'text-status-success'}`}>
                      {formatCurrency(Math.abs(scenario.costIncrease))}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-text-tertiary">{t('payments.strategic.implementation')}</div>
                    <div className={`text-sm font-medium ${
                      scenario.efficiency === 'high' ? 'text-status-success' :
                      scenario.efficiency === 'medium' ? 'text-status-warning' :
                      'text-status-error'
                    }`}>
                      {t(`payments.strategic.effort.${scenario.efficiency}`)}
                    </div>
                  </div>
                </div>

                <button className="mt-3 px-4 py-2 bg-interactive-primary text-white text-sm rounded hover:bg-interactive-hover transition-colors">
                  {t('payments.strategic.runSimulation')}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Alerts View */}
      {selectedView === 'alerts' && (
        <div className="space-y-4">
          <div className="bg-bg-secondary rounded-lg p-4">
            <h3 className="text-sm font-medium text-text-secondary mb-3">
              {t('payments.strategic.automatedAlerts')}
            </h3>
            {alerts.map((alert, index) => (
              <div key={index} className="mb-3 p-3 bg-bg-primary rounded-lg flex items-start">
                <Bell className={`w-5 h-5 mr-3 flex-shrink-0 ${
                  alert.severity === 'high' ? 'text-status-error' :
                  alert.severity === 'medium' ? 'text-status-warning' :
                  'text-interactive-primary'
                }`} />
                <div className="flex-1">
                  <p className="text-sm text-text-primary">{alert.message}</p>
                  <div className="text-xs text-text-tertiary mt-1">
                    {new Date(alert.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-interactive-primary bg-opacity-10 rounded-lg p-4">
            <div className="flex items-start">
              <Target className="w-5 h-5 text-interactive-primary mr-3 mt-0.5" />
              <div>
                <h4 className="text-sm font-medium text-text-primary mb-1">
                  {t('payments.strategic.alertSettings')}
                </h4>
                <p className="text-xs text-text-secondary">
                  {t('payments.strategic.customizeAlerts')}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StrategicCostIntelligence;
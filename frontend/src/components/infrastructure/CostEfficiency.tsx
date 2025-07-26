import { useTranslation } from 'react-i18next'
import { useLanguage } from '../../hooks/useLanguage'
import { useTheme } from '../../hooks/useTheme'
import { DataCenter } from '../../data/mockInfrastructureData'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js'
import { Bar } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

interface CostEfficiencyProps {
  dataCenters: DataCenter[]
}

const CostEfficiency = ({ dataCenters }: CostEfficiencyProps) => {
  const { t } = useTranslation('common')
  const { currentLanguage } = useLanguage()
  const { theme } = useTheme()
  const isRTL = currentLanguage === 'fa'

  const textColor = theme === 'dark' ? '#e5e7eb' : '#374151'
  const gridColor = theme === 'dark' ? '#374151' : '#e5e7eb'

  const chartData = {
    labels: dataCenters.map(dc => dc.name),
    datasets: [
      {
        label: t('infrastructure.cost.power'),
        data: dataCenters.map(dc => dc.costs.monthlyPower),
        backgroundColor: 'rgba(239, 68, 68, 0.8)'
      },
      {
        label: t('infrastructure.cost.cooling'),
        data: dataCenters.map(dc => dc.costs.monthlyCooling),
        backgroundColor: 'rgba(59, 130, 246, 0.8)'
      },
      {
        label: t('infrastructure.cost.maintenance'),
        data: dataCenters.map(dc => dc.costs.monthlyMaintenance),
        backgroundColor: 'rgba(16, 185, 129, 0.8)'
      },
      {
        label: t('infrastructure.cost.staff'),
        data: dataCenters.map(dc => dc.costs.monthlyStaff),
        backgroundColor: 'rgba(245, 158, 11, 0.8)'
      }
    ]
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: textColor,
          font: {
            family: isRTL ? 'Vazirmatn' : 'Inter'
          }
        }
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            return `${context.dataset.label}: $${context.parsed.y.toLocaleString()}`
          }
        }
      }
    },
    scales: {
      x: {
        stacked: true,
        grid: {
          color: gridColor
        },
        ticks: {
          color: textColor
        }
      },
      y: {
        stacked: true,
        grid: {
          color: gridColor
        },
        ticks: {
          color: textColor,
          callback: function(value: any) {
            return '$' + value.toLocaleString()
          }
        }
      }
    }
  }

  return (
    <div className={`space-y-6 ${isRTL ? 'dir-rtl' : ''}`}>
      <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
        <h3 className="text-lg font-semibold mb-4">{t('infrastructure.cost.title')}</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {dataCenters.map(dc => (
            <div key={dc.id} className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
              <h4 className="font-semibold mb-3">{dc.name}</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">{t('infrastructure.cost.perRack')}</span>
                  <span className="font-semibold">${dc.costs.costPerRack}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">{t('infrastructure.cost.perKw')}</span>
                  <span className="font-semibold">${dc.costs.costPerKw}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">{t('infrastructure.cost.totalMonthly')}</span>
                  <span className="font-semibold">
                    ${(dc.costs.monthlyPower + dc.costs.monthlyCooling + dc.costs.monthlyMaintenance + dc.costs.monthlyStaff).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ height: '400px' }}>
          <Bar data={chartData} options={options} />
        </div>
      </div>
    </div>
  )
}

export default CostEfficiency
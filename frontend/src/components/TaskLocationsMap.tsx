import { MapPin, Navigation } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface TaskLocationsMapProps {
  className?: string
}

const TaskLocationsMap = ({ className = "" }: TaskLocationsMapProps) => {
  const { t } = useTranslation()
  
  // Mock data for task locations with translation keys
  const taskLocations = [
    { 
      id: 1, 
      nameKey: "common.taskLocationsMap.serverFarmA", 
      locationKey: "common.taskLocationsMap.newYork", 
      tasks: 12, 
      statusKey: "common.taskLocationsMap.active" 
    },
    { 
      id: 2, 
      nameKey: "common.taskLocationsMap.cloudRegionB", 
      locationKey: "common.taskLocationsMap.california", 
      tasks: 8, 
      statusKey: "common.taskLocationsMap.maintenance" 
    },
    { 
      id: 3, 
      nameKey: "common.taskLocationsMap.dataCenterC", 
      locationKey: "common.taskLocationsMap.london", 
      tasks: 15, 
      statusKey: "common.taskLocationsMap.active" 
    },
    { 
      id: 4, 
      nameKey: "common.taskLocationsMap.edgeNodeD", 
      locationKey: "common.taskLocationsMap.tokyo", 
      tasks: 6, 
      statusKey: "common.taskLocationsMap.active" 
    }
  ]

  return (
    <div className={`bg-bg-primary rounded-lg shadow-sm border border-border-primary p-4 ${className}`}>
      <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
        <MapPin size={20} className="text-interactive-primary" />
        {t('common.taskLocationsMap.title')}
      </h3>
      
      {/* Simulated Map View */}
      <div className="bg-bg-secondary border-2 border-dashed border-border-secondary rounded-lg p-4 mb-4 min-h-[200px] flex items-center justify-center">
        <div className="text-center text-text-tertiary">
          <Navigation size={48} className="mx-auto mb-2" />
          <p className="text-sm">{t('common.taskLocationsMap.subtitle')}</p>
          <p className="text-xs">{t('common.taskLocationsMap.description')}</p>
        </div>
      </div>

      {/* Location Summary */}
      <div className="grid grid-cols-2 gap-2">
        {taskLocations.map(location => (
          <div key={location.id} className="bg-bg-secondary rounded p-2 text-xs">
            <div className="flex items-center gap-1 mb-1">
              <div className={`w-2 h-2 rounded-full ${
                t(location.statusKey) === t('common.taskLocationsMap.active') ? 'bg-green-500' : 'bg-yellow-500'
              }`}></div>
              <span className="font-medium text-text-primary">{t(location.nameKey)}</span>
            </div>
            <p className="text-text-secondary">{t(location.locationKey)}</p>
            <p className="text-gray-500">{location.tasks} {t('common.taskLocationsMap.tasks')}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TaskLocationsMap
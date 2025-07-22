import { MapPin, Navigation } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface TaskLocationsMapProps {
  className?: string
}

const TaskLocationsMap = ({ className = "" }: TaskLocationsMapProps) => {
  const { t } = useTranslation()
  // Mock data for task locations
  const taskLocations = [
    { id: 1, name: t('common.taskLocationsMap.locations.serverFarmA'), location: t('common.taskLocationsMap.locations.newYork'), tasks: 12, status: "active" },
    { id: 2, name: t('common.taskLocationsMap.locations.cloudRegionB'), location: t('common.taskLocationsMap.locations.california'), tasks: 8, status: "maintenance" },
    { id: 3, name: t('common.taskLocationsMap.locations.dataCenterC'), location: t('common.taskLocationsMap.locations.london'), tasks: 15, status: "active" },
    { id: 4, name: t('common.taskLocationsMap.locations.edgeNodeD'), location: t('common.taskLocationsMap.locations.tokyo'), tasks: 6, status: "active" }
  ]

  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-200 p-4 ${className}`}>
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <MapPin size={20} className="text-blue-600" />
        {t('common.taskLocationsMap.title')}
      </h3>
      
      {/* Simulated Map View */}
      <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-4 mb-4 min-h-[200px] flex items-center justify-center">
        <div className="text-center text-gray-500">
          <Navigation size={48} className="mx-auto mb-2" />
          <p className="text-sm">{t('common.taskLocationsMap.subtitle')}</p>
          <p className="text-xs">{t('common.taskLocationsMap.description')}</p>
        </div>
      </div>

      {/* Location Summary */}
      <div className="grid grid-cols-2 gap-2">
        {taskLocations.map(location => (
          <div key={location.id} className="bg-gray-50 rounded p-2 text-xs">
            <div className="flex items-center gap-1 mb-1">
              <div className={`w-2 h-2 rounded-full ${
                location.status === 'active' ? 'bg-green-500' : 'bg-yellow-500'
              }`}></div>
              <span className="font-medium text-gray-900">{location.name}</span>
            </div>
            <p className="text-gray-600">{location.location}</p>
            <p className="text-gray-500">{location.tasks} {t('common.taskLocationsMap.tasks')}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TaskLocationsMap
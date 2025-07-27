import { MapPin, Navigation } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import LocalizedNumber from './LocalizedNumber'

interface TaskLocationsMapProps {
  className?: string
}

const TaskLocationsMap = ({ className = "" }: TaskLocationsMapProps) => {
  const { t, i18n } = useTranslation()
  const isPersian = i18n.language === 'fa' || i18n.language === 'fa-IR'
  
  // Task locations - Iran cities for Persian, global locations for English
  const taskLocations = isPersian ? [
    { 
      id: 1, 
      name: "تهران",
      tasks: 24,
      lat: 35.6892,
      lng: 51.3890,
      status: "active"
    },
    { 
      id: 2, 
      name: "اصفهان",
      tasks: 15,
      lat: 32.6546,
      lng: 51.6680,
      status: "active"
    },
    { 
      id: 3, 
      name: "شیراز",
      tasks: 12,
      lat: 29.5918,
      lng: 52.5836,
      status: "maintenance"
    },
    { 
      id: 4, 
      name: "مشهد",
      tasks: 18,
      lat: 36.2605,
      lng: 59.6168,
      status: "active"
    },
    { 
      id: 5, 
      name: "تبریز",
      tasks: 10,
      lat: 38.0667,
      lng: 46.2731,
      status: "active"
    },
    { 
      id: 6, 
      name: "کرج",
      tasks: 8,
      lat: 35.8400,
      lng: 50.9391,
      status: "active"
    }
  ] : [
    { 
      id: 1, 
      name: "New York",
      location: "USA",
      tasks: 12,
      status: "active"
    },
    { 
      id: 2, 
      name: "California",
      location: "USA",
      tasks: 8,
      status: "maintenance"
    },
    { 
      id: 3, 
      name: "London",
      location: "UK",
      tasks: 15,
      status: "active"
    },
    { 
      id: 4, 
      name: "Tokyo",
      location: "Japan",
      tasks: 6,
      status: "active"
    }
  ]

  // SVG path for Iran map outline
  const IranMapSVG = () => (
    <svg viewBox="0 0 800 600" className="w-full h-full">
      {/* Simplified Iran map outline */}
      <path
        d="M 300 150 L 350 120 L 400 110 L 450 120 L 500 140 L 520 180 L 530 220 L 520 260 L 500 300 L 480 340 L 450 370 L 400 380 L 350 370 L 300 350 L 280 310 L 270 270 L 280 230 L 290 190 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="text-border-primary"
      />
      
      {/* Cities on map */}
      {isPersian && taskLocations.map(city => {
        // Map coordinates to SVG viewBox
        if ('lng' in city && 'lat' in city) {
          const x = 300 + (city.lng - 50) * 10
          const y = 400 - (city.lat - 25) * 10
          
          return (
            <g key={city.id}>
              <circle
                cx={x}
                cy={y}
                r="8"
                className={city.status === 'active' ? 'fill-green-500' : 'fill-yellow-500'}
              />
              <text
                x={x}
                y={y - 12}
                textAnchor="middle"
                className="text-xs fill-text-primary font-medium"
              >
                {city.name}
              </text>
            </g>
          )
        }
        return null
      })}
    </svg>
  )

  // Generic world map for English version
  const WorldMapPlaceholder = () => (
    <div className="text-center text-text-tertiary">
      <Navigation size={48} className="mx-auto mb-2" />
      <p className="text-sm">{t('common.taskLocationsMap.subtitle')}</p>
      <p className="text-xs">{t('common.taskLocationsMap.description')}</p>
    </div>
  )

  return (
    <div className={`bg-bg-primary rounded-lg shadow-sm border border-border-primary p-4 ${className}`}>
      <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
        <MapPin size={20} className="text-interactive-primary" />
        {t('common.taskLocationsMap.title')}
      </h3>
      
      {/* Map View */}
      <div className="bg-bg-secondary border-2 border-dashed border-border-secondary rounded-lg p-4 mb-4 min-h-[200px] flex items-center justify-center">
        {isPersian ? <IranMapSVG /> : <WorldMapPlaceholder />}
      </div>

      {/* Location Summary */}
      <div className={`grid ${isPersian ? 'grid-cols-3' : 'grid-cols-2'} gap-2`}>
        {taskLocations.map(location => (
          <div key={location.id} className="bg-bg-secondary rounded p-2 text-xs">
            <div className="flex items-center gap-1 mb-1">
              <div className={`w-2 h-2 rounded-full ${
                location.status === 'active' ? 'bg-green-500' : 'bg-yellow-500'
              }`}></div>
              <span className="font-medium text-text-primary">{location.name}</span>
            </div>
            {!isPersian && 'location' in location && (
              <p className="text-text-secondary">{location.location}</p>
            )}
            <p className="text-gray-500">
              <LocalizedNumber value={location.tasks} /> {t('common.taskLocationsMap.tasks')}
            </p>
          </div>
        ))}
      </div>
      
      {/* Total Summary */}
      <div className="mt-3 pt-3 border-t border-border-primary flex justify-between text-xs text-text-tertiary">
        <span>{t('common.taskLocationsMap.total-locations')}: <LocalizedNumber value={taskLocations.length} /></span>
        <span>{t('common.taskLocationsMap.total-tasks')}: <LocalizedNumber value={taskLocations.reduce((sum, loc) => sum + loc.tasks, 0)} /></span>
      </div>
    </div>
  )
}

export default TaskLocationsMap
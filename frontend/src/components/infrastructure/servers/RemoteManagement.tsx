import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { useLanguage } from '../../../hooks/useLanguage'
import { Server, RemoteManagementInfo, generateRemoteManagementInfo } from '../../../data/mockServerData'

interface Props {
  servers: Server[]
}

const RemoteManagement = ({ servers }: Props) => {
  const { t } = useTranslation('common')
  const { theme } = useTheme()
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'
  
  const [selectedServer, setSelectedServer] = useState<Server | null>(servers[0] || null)
  const [remoteInfo, setRemoteInfo] = useState<RemoteManagementInfo[]>([])
  const [showPowerControl, setShowPowerControl] = useState(false)
  const [showKVMConsole, setShowKVMConsole] = useState(false)

  useEffect(() => {
    const info = generateRemoteManagementInfo()
    setRemoteInfo(servers.map(s => ({ ...info, serverId: s.id })))
  }, [servers])

  const getSelectedRemoteInfo = () => {
    return remoteInfo.find(info => info.serverId === selectedServer?.id)
  }

  const getPowerStatusColor = (status: string) => {
    switch (status) {
      case 'on': return { bg: 'bg-green-100 dark:bg-green-900/20', text: 'text-green-600 dark:text-green-400' }
      case 'off': return { bg: 'bg-red-100 dark:bg-red-900/20', text: 'text-red-600 dark:text-red-400' }
      case 'suspended': return { bg: 'bg-yellow-100 dark:bg-yellow-900/20', text: 'text-yellow-600 dark:text-yellow-400' }
      default: return { bg: 'bg-gray-100 dark:bg-gray-900/20', text: 'text-gray-600 dark:text-gray-400' }
    }
  }

  const getFanStatusColor = (status: string) => {
    return status === 'Normal' 
      ? 'text-green-600 dark:text-green-400'
      : 'text-yellow-600 dark:text-yellow-400'
  }

  const getTempColor = (value: number, threshold: number) => {
    const ratio = value / threshold
    if (ratio >= 0.9) return 'text-red-600 dark:text-red-400'
    if (ratio >= 0.75) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-green-600 dark:text-green-400'
  }

  const selectedRemoteInfo = getSelectedRemoteInfo()

  return (
    <div className={`space-y-6 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Server Selection and IPMI Info */}
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.servers.remote.ipmiInfo')}
          </h3>
          <select
            value={selectedServer?.id || ''}
            onChange={(e) => {
              const server = servers.find(s => s.id === e.target.value)
              setSelectedServer(server || null)
            }}
            className={`px-4 py-2 rounded-lg border ${
              theme === 'dark' 
                ? 'bg-gray-700 border-gray-600 text-white' 
                : 'bg-white border-gray-300 text-gray-900'
            } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
          >
            {servers.map(server => (
              <option key={server.id} value={server.id}>
                {server.hostname} - {server.ipAddress}
              </option>
            ))}
          </select>
        </div>

        {selectedRemoteInfo && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.servers.remote.ipmiStatus')}
              </h4>
              <p className={`text-lg font-medium ${selectedRemoteInfo.ipmiEnabled ? 'text-green-600' : 'text-red-600'}`}>
                {selectedRemoteInfo.ipmiEnabled ? t('common.enabled') : t('common.disabled')}
              </p>
              <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {selectedRemoteInfo.ipmiVersion}
              </p>
            </div>
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.servers.remote.ipmiAddress')}
              </h4>
              <p className={`text-lg font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {selectedRemoteInfo.ipmiAddress || 'N/A'}
              </p>
            </div>
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.servers.remote.features')}
              </h4>
              <p className={`text-lg font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {selectedRemoteInfo.supportedFeatures?.length || 0} {t('common.available')}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Power Control */}
      {selectedRemoteInfo && (
        <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <div className="flex justify-between items-center mb-4">
            <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {t('infrastructure.servers.remote.powerControl')}
            </h3>
            <button
              onClick={() => setShowPowerControl(true)}
              className={`px-4 py-2 rounded-lg ${
                theme === 'dark'
                  ? 'bg-red-600 hover:bg-red-700 text-white'
                  : 'bg-red-500 hover:bg-red-600 text-white'
              } transition-colors`}
            >
              {t('infrastructure.servers.remote.powerActions')}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.servers.remote.currentStatus')}
              </p>
              <span className={`px-3 py-1 text-sm font-semibold rounded-full ${
                getPowerStatusColor(selectedRemoteInfo.powerControl?.status || selectedRemoteInfo.powerStatus).bg
              } ${getPowerStatusColor(selectedRemoteInfo.powerControl?.status || selectedRemoteInfo.powerStatus).text}`}>
                {t(`infrastructure.servers.remote.power.${selectedRemoteInfo.powerControl?.status || selectedRemoteInfo.powerStatus}`)}
              </span>
            </div>
            <div>
              <p className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.servers.remote.lastStateChange')}
              </p>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                {new Date(selectedRemoteInfo.powerControl.lastStateChange).toLocaleString()}
              </p>
            </div>
            <div>
              <p className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.servers.remote.scheduledActions')}
              </p>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                {selectedRemoteInfo.powerControl.scheduledActions.length}
              </p>
            </div>
          </div>

          {selectedRemoteInfo.powerControl.scheduledActions.length > 0 && (
            <div className="mt-4">
              <h4 className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.servers.remote.upcomingActions')}
              </h4>
              <div className="space-y-2">
                {selectedRemoteInfo.powerControl.scheduledActions.map((action, index) => (
                  <div key={index} className={`p-3 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
                    <div className="flex justify-between items-center">
                      <span className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                        {t(`infrastructure.servers.remote.action.${action.action}`)}
                      </span>
                      <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                        {new Date(action.scheduledTime).toLocaleString()}
                      </span>
                    </div>
                    <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                      {action.reason}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* KVM Access */}
      {selectedRemoteInfo && (
        <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <div className="flex justify-between items-center mb-4">
            <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {t('infrastructure.servers.remote.kvmAccess')}
            </h3>
            <button
              onClick={() => setShowKVMConsole(true)}
              disabled={!selectedRemoteInfo.kvmAccess.available}
              className={`px-4 py-2 rounded-lg ${
                selectedRemoteInfo.kvmAccess.available
                  ? theme === 'dark'
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : 'bg-blue-500 hover:bg-blue-600 text-white'
                  : 'bg-gray-400 text-gray-200 cursor-not-allowed'
              } transition-colors`}
            >
              {t('infrastructure.servers.remote.launchConsole')}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.servers.remote.kvmAvailable')}
              </p>
              <p className={`text-lg font-medium ${selectedRemoteInfo.kvmAccess.available ? 'text-green-600' : 'text-red-600'}`}>
                {selectedRemoteInfo.kvmAccess.available ? t('common.yes') : t('common.no')}
              </p>
            </div>
            <div>
              <p className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.servers.remote.activeSession')}
              </p>
              <p className={`text-lg font-medium ${selectedRemoteInfo.kvmAccess.activeSession ? 'text-yellow-600' : 'text-gray-600'}`}>
                {selectedRemoteInfo.kvmAccess.activeSession ? t('common.yes') : t('common.no')}
              </p>
            </div>
            <div>
              <p className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.servers.remote.lastAccess')}
              </p>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                {new Date(selectedRemoteInfo.kvmAccess.lastAccess).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Sensor Data */}
      {selectedRemoteInfo && (
        <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('infrastructure.servers.remote.sensorData')}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Temperature Sensors */}
            <div>
              <h4 className={`text-sm font-medium mb-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.servers.remote.temperature')}
              </h4>
              <div className="space-y-2">
                {selectedRemoteInfo.sensorData.temperature.map((sensor, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                      {sensor.name}
                    </span>
                    <span className={`font-medium ${getTempColor(sensor.value, sensor.threshold)}`}>
                      {sensor.value}°C
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Fan Speed */}
            <div>
              <h4 className={`text-sm font-medium mb-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.servers.remote.fanSpeed')}
              </h4>
              <div className="space-y-2">
                {selectedRemoteInfo.sensorData.fanSpeed.map((fan, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                      {fan.name}
                    </span>
                    <span className={`font-medium ${getFanStatusColor(fan.status)}`}>
                      {fan.rpm} RPM
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Voltage */}
            <div>
              <h4 className={`text-sm font-medium mb-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {t('infrastructure.servers.remote.voltage')}
              </h4>
              <div className="space-y-2">
                {selectedRemoteInfo.sensorData.voltage.map((voltage, index) => {
                  const isInRange = voltage.value >= voltage.min && voltage.value <= voltage.max
                  return (
                    <div key={index} className="flex justify-between items-center">
                      <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                        {voltage.name}
                      </span>
                      <span className={`font-medium ${isInRange ? 'text-green-600' : 'text-red-600'}`}>
                        {voltage.value.toFixed(2)}V
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Power Control Modal */}
      {showPowerControl && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`p-6 rounded-lg shadow-xl max-w-md w-full ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {t('infrastructure.servers.remote.powerControl')}
            </h3>
            <p className={`mb-4 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('infrastructure.servers.remote.powerWarning')}
            </p>
            <div className="space-y-2">
              <button className={`w-full px-4 py-2 rounded-lg ${
                theme === 'dark'
                  ? 'bg-green-600 hover:bg-green-700 text-white'
                  : 'bg-green-500 hover:bg-green-600 text-white'
              } transition-colors`}>
                {t('infrastructure.servers.remote.powerOn')}
              </button>
              <button className={`w-full px-4 py-2 rounded-lg ${
                theme === 'dark'
                  ? 'bg-red-600 hover:bg-red-700 text-white'
                  : 'bg-red-500 hover:bg-red-600 text-white'
              } transition-colors`}>
                {t('infrastructure.servers.remote.powerOff')}
              </button>
              <button className={`w-full px-4 py-2 rounded-lg ${
                theme === 'dark'
                  ? 'bg-yellow-600 hover:bg-yellow-700 text-white'
                  : 'bg-yellow-500 hover:bg-yellow-600 text-white'
              } transition-colors`}>
                {t('infrastructure.servers.remote.reboot')}
              </button>
              <button
                onClick={() => setShowPowerControl(false)}
                className={`w-full px-4 py-2 rounded-lg ${
                  theme === 'dark'
                    ? 'bg-gray-600 hover:bg-gray-700 text-white'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                } transition-colors`}
              >
                {t('common.cancel')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* KVM Console Modal */}
      {showKVMConsole && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`p-6 rounded-lg shadow-xl max-w-4xl w-full ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {t('infrastructure.servers.remote.kvmConsole')} - {selectedServer?.hostname}
              </h3>
              <button
                onClick={() => setShowKVMConsole(false)}
                className={`text-2xl ${theme === 'dark' ? 'text-gray-400 hover:text-gray-300' : 'text-gray-600 hover:text-gray-700'}`}
              >
                ×
              </button>
            </div>
            <div className={`h-96 rounded-lg flex items-center justify-center ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-100'}`}>
              <p className={`text-lg ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {t('infrastructure.servers.remote.kvmPlaceholder')}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default RemoteManagement
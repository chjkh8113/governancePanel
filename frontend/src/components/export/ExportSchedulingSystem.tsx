import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../hooks/useTheme'
import {
  ClockIcon,
  CalendarDaysIcon,
  EnvelopeIcon,
  CloudArrowUpIcon,
  LinkIcon,
  PlayIcon,
  PauseIcon,
  TrashIcon,
  PencilIcon,
  UserGroupIcon,
  BellIcon
} from '@heroicons/react/24/outline'

interface Schedule {
  id: string
  name: string
  frequency: 'daily' | 'weekly' | 'monthly' | 'custom'
  nextRun: string
  lastRun: string | null
  status: 'active' | 'paused' | 'completed'
  recipients: string[]
  deliveryMethod: 'email' | 'ftp' | 'cloud' | 'download'
  template: string
}

interface Recipient {
  id: string
  name: string
  email: string
}

const ExportSchedulingSystem = () => {
  const { t } = useTranslation()
  const { theme } = useTheme()
  const [selectedSchedule, setSelectedSchedule] = useState<string | null>(null)
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list')

  const schedules: Schedule[] = [
    {
      id: '1',
      name: t('export.schedules.dailySalesReport'),
      frequency: 'daily',
      nextRun: '2024-01-21 08:00',
      lastRun: '2024-01-20 08:00',
      status: 'active',
      recipients: ['manager@company.com', 'sales@company.com'],
      deliveryMethod: 'email',
      template: 'Sales Report Template'
    },
    {
      id: '2',
      name: t('export.schedules.weeklyCustomerAnalysis'),
      frequency: 'weekly',
      nextRun: '2024-01-25 09:00',
      lastRun: '2024-01-18 09:00',
      status: 'active',
      recipients: ['analytics@company.com'],
      deliveryMethod: 'cloud',
      template: 'Customer Analytics Template'
    },
    {
      id: '3',
      name: t('export.schedules.monthlyFinancialSummary'),
      frequency: 'monthly',
      nextRun: '2024-02-01 06:00',
      lastRun: '2024-01-01 06:00',
      status: 'paused',
      recipients: ['cfo@company.com', 'finance@company.com'],
      deliveryMethod: 'email',
      template: 'Financial Summary Template'
    }
  ]

  const deliveryMethods = [
    { id: 'email', name: t('export.delivery.email'), icon: EnvelopeIcon },
    { id: 'ftp', name: t('export.delivery.ftp'), icon: CloudArrowUpIcon },
    { id: 'cloud', name: t('export.delivery.cloud'), icon: CloudArrowUpIcon },
    { id: 'download', name: t('export.delivery.download'), icon: LinkIcon }
  ]

  const frequencies = [
    { id: 'daily', name: t('export.frequency.daily') },
    { id: 'weekly', name: t('export.frequency.weekly') },
    { id: 'monthly', name: t('export.frequency.monthly') },
    { id: 'custom', name: t('export.frequency.custom') }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return theme === 'dark' ? 'text-green-400 bg-green-900' : 'text-green-700 bg-green-100'
      case 'paused':
        return theme === 'dark' ? 'text-yellow-400 bg-yellow-900' : 'text-yellow-700 bg-yellow-100'
      case 'completed':
        return theme === 'dark' ? 'text-gray-400 bg-gray-700' : 'text-gray-600 bg-gray-100'
      default:
        return theme === 'dark' ? 'text-gray-400 bg-gray-700' : 'text-gray-600 bg-gray-100'
    }
  }

  const getDeliveryIcon = (method: string) => {
    const delivery = deliveryMethods.find(d => d.id === method)
    return delivery?.icon || EnvelopeIcon
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('export.scheduling.title')}
        </h2>
        <div className="flex gap-2">
          <div className={`flex rounded-lg p-1 ${
            theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'
          }`}>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1 rounded ${
                viewMode === 'list'
                  ? theme === 'dark'
                    ? 'bg-gray-700 text-white'
                    : 'bg-white text-gray-900 shadow'
                  : theme === 'dark'
                    ? 'text-gray-400'
                    : 'text-gray-600'
              }`}
            >
              {t('export.scheduling.listView')}
            </button>
            <button
              onClick={() => setViewMode('calendar')}
              className={`px-3 py-1 rounded ${
                viewMode === 'calendar'
                  ? theme === 'dark'
                    ? 'bg-gray-700 text-white'
                    : 'bg-white text-gray-900 shadow'
                  : theme === 'dark'
                    ? 'text-gray-400'
                    : 'text-gray-600'
              }`}
            >
              {t('export.scheduling.calendarView')}
            </button>
          </div>
          <button
            onClick={() => setShowScheduleModal(true)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              theme === 'dark'
                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                : 'bg-blue-500 hover:bg-blue-600 text-white'
            }`}
          >
            <ClockIcon className="w-5 h-5" />
            {t('export.scheduling.createSchedule')}
          </button>
        </div>
      </div>

      {/* Schedule List View */}
      {viewMode === 'list' && (
        <div className="space-y-4">
          {schedules.map(schedule => {
            const DeliveryIcon = getDeliveryIcon(schedule.deliveryMethod)
            return (
              <div
                key={schedule.id}
                className={`p-4 rounded-lg border transition-all ${
                  selectedSchedule === schedule.id
                    ? theme === 'dark'
                      ? 'border-blue-500 bg-gray-800'
                      : 'border-blue-500 bg-blue-50'
                    : theme === 'dark'
                      ? 'border-gray-700 bg-gray-800 hover:border-gray-600'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className={`font-semibold ${
                        theme === 'dark' ? 'text-white' : 'text-gray-900'
                      }`}>
                        {schedule.name}
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(schedule.status)}`}>
                        {t(`export.status.${schedule.status}`)}
                      </span>
                    </div>
                    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm ${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      <div className="flex items-center gap-2">
                        <CalendarDaysIcon className="w-4 h-4" />
                        <span>{t(`export.frequency.${schedule.frequency}`)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <ClockIcon className="w-4 h-4" />
                        <span>{t('export.scheduling.nextRun')}: {schedule.nextRun}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DeliveryIcon className="w-4 h-4" />
                        <span>{t(`export.delivery.${schedule.deliveryMethod}`)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <UserGroupIcon className="w-4 h-4" />
                        <span>{schedule.recipients.length} {t('export.scheduling.recipients')}</span>
                      </div>
                    </div>
                    {schedule.lastRun && (
                      <p className={`mt-2 text-xs ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        {t('export.scheduling.lastRun')}: {schedule.lastRun}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-2 ml-4">
                    {schedule.status === 'active' ? (
                      <button className={`p-2 rounded-lg transition-colors ${
                        theme === 'dark'
                          ? 'text-yellow-400 hover:bg-gray-700'
                          : 'text-yellow-600 hover:bg-gray-100'
                      }`} title={t('export.actions.pause')}>
                        <PauseIcon className="w-5 h-5" />
                      </button>
                    ) : (
                      <button className={`p-2 rounded-lg transition-colors ${
                        theme === 'dark'
                          ? 'text-green-400 hover:bg-gray-700'
                          : 'text-green-600 hover:bg-gray-100'
                      }`} title={t('export.actions.resume')}>
                        <PlayIcon className="w-5 h-5" />
                      </button>
                    )}
                    <button className={`p-2 rounded-lg transition-colors ${
                      theme === 'dark'
                        ? 'text-gray-400 hover:bg-gray-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`} title={t('export.actions.edit')}>
                      <PencilIcon className="w-5 h-5" />
                    </button>
                    <button className={`p-2 rounded-lg transition-colors ${
                      theme === 'dark'
                        ? 'text-red-400 hover:bg-gray-700'
                        : 'text-red-600 hover:bg-gray-100'
                    }`} title={t('export.actions.delete')}>
                      <TrashIcon className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Calendar View (placeholder) */}
      {viewMode === 'calendar' && (
        <div className={`p-8 rounded-lg border text-center ${
          theme === 'dark'
            ? 'border-gray-700 bg-gray-800'
            : 'border-gray-200 bg-white'
        }`}>
          <CalendarDaysIcon className={`w-16 h-16 mx-auto mb-4 ${
            theme === 'dark' ? 'text-gray-600' : 'text-gray-400'
          }`} />
          <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
            {t('export.scheduling.calendarPlaceholder')}
          </p>
        </div>
      )}

      {/* Quick Actions */}
      <div className={`p-4 rounded-lg ${
        theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'
      }`}>
        <h3 className={`font-semibold mb-3 ${
          theme === 'dark' ? 'text-white' : 'text-gray-900'
        }`}>
          {t('export.scheduling.quickActions')}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <button className={`p-3 rounded-lg text-left transition-colors ${
            theme === 'dark'
              ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
              : 'bg-white hover:bg-gray-50 text-gray-700 border border-gray-200'
          }`}>
            <BellIcon className="w-5 h-5 mb-1" />
            <p className="font-medium">{t('export.scheduling.manageNotifications')}</p>
            <p className={`text-xs mt-1 ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
            }`}>
              {t('export.scheduling.manageNotificationsDesc')}
            </p>
          </button>
          <button className={`p-3 rounded-lg text-left transition-colors ${
            theme === 'dark'
              ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
              : 'bg-white hover:bg-gray-50 text-gray-700 border border-gray-200'
          }`}>
            <UserGroupIcon className="w-5 h-5 mb-1" />
            <p className="font-medium">{t('export.scheduling.recipientGroups')}</p>
            <p className={`text-xs mt-1 ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
            }`}>
              {t('export.scheduling.recipientGroupsDesc')}
            </p>
          </button>
          <button className={`p-3 rounded-lg text-left transition-colors ${
            theme === 'dark'
              ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
              : 'bg-white hover:bg-gray-50 text-gray-700 border border-gray-200'
          }`}>
            <CloudArrowUpIcon className="w-5 h-5 mb-1" />
            <p className="font-medium">{t('export.scheduling.deliverySettings')}</p>
            <p className={`text-xs mt-1 ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
            }`}>
              {t('export.scheduling.deliverySettingsDesc')}
            </p>
          </button>
        </div>
      </div>

      {/* Schedule Modal (placeholder) */}
      {showScheduleModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`p-6 rounded-lg max-w-2xl w-full mx-4 ${
            theme === 'dark' ? 'bg-gray-800' : 'bg-white'
          }`}>
            <h3 className={`text-xl font-bold mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              {t('export.scheduling.createScheduleTitle')}
            </h3>
            <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>
              {t('export.scheduling.createSchedulePlaceholder')}
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setShowScheduleModal(false)}
                className={`px-4 py-2 rounded-lg ${
                  theme === 'dark'
                    ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                }`}
              >
                {t('common.cancel')}
              </button>
              <button
                onClick={() => setShowScheduleModal(false)}
                className={`px-4 py-2 rounded-lg ${
                  theme === 'dark'
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : 'bg-blue-500 hover:bg-blue-600 text-white'
                }`}
              >
                {t('common.save')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ExportSchedulingSystem
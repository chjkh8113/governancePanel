import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../hooks/useTheme'
import { useLanguage } from '../../hooks/useLanguage'

type QuotaMetric = {
  id: string
  label: string
  used: number
  limit: number
  unit: string
}

type QuotaUser = {
  id: string
  name: string
  resource: string
  used: number
  limit: number
  unit: string
}

const getUsagePercent = (used: number, limit: number) =>
  limit === 0 ? 0 : Math.min(100, Math.round((used / limit) * 100))

const getStatusTone = (percent: number) => {
  if (percent >= 95) return 'critical'
  if (percent >= 80) return 'warning'
  return 'ok'
}

const QuotaDashboard = () => {
  const { t } = useTranslation()
  const { theme, resolvedTheme } = useTheme()
  const { currentLanguage } = useLanguage()
  const isRTL = currentLanguage === 'fa'
  const surfaceTone = theme === 'dark' || resolvedTheme === 'dark' ? 'dark' : 'light'

  // TODO: replace mock data with API response.
  const metrics: QuotaMetric[] = useMemo(
    () => [
      { id: 'storage', label: t('quota.cards.storage'), used: 6.4, limit: 10, unit: 'TB' },
      { id: 'bandwidth', label: t('quota.cards.bandwidth'), used: 720, limit: 1000, unit: 'TB' },
      { id: 'api', label: t('quota.cards.apiRequests'), used: 860000, limit: 1000000, unit: t('quota.units.requests') }
    ],
    [t]
  )

  const topUsers: QuotaUser[] = useMemo(
    () => [
      { id: 'u1', name: 'TechCorp', resource: t('quota.cards.storage'), used: 3.1, limit: 5, unit: 'TB' },
      { id: 'u2', name: 'DataFlow', resource: t('quota.cards.bandwidth'), used: 280, limit: 400, unit: 'TB' },
      { id: 'u3', name: 'CloudFirst', resource: t('quota.cards.apiRequests'), used: 320000, limit: 400000, unit: t('quota.units.requests') },
      { id: 'u4', name: 'StreamMax', resource: t('quota.cards.bandwidth'), used: 190, limit: 300, unit: 'TB' }
    ],
    [t]
  )

  const alerts = metrics
    .map((metric) => ({
      ...metric,
      percent: getUsagePercent(metric.used, metric.limit),
      tone: getStatusTone(getUsagePercent(metric.used, metric.limit))
    }))
    .filter((metric) => metric.tone !== 'ok')

  return (
    <main
      role="main"
      className={`min-h-screen p-6 ${surfaceTone === 'dark' ? 'bg-gray-900' : 'bg-gray-50'} ${
        isRTL ? 'rtl' : 'ltr'
      }`}
      aria-label={t('quota.title')}
    >
      <nav aria-label="Breadcrumb" className="mb-4">
        <ol className="flex items-center gap-2 text-sm">
          <li>
            <a
              href="/"
              className={`hover:underline ${
                surfaceTone === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {t('navigation.home')}
            </a>
          </li>
          <li className={surfaceTone === 'dark' ? 'text-gray-500' : 'text-gray-400'}>/</li>
          <li>
            <a
              href="/infrastructure"
              className={`hover:underline ${
                surfaceTone === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {t('navigation.infrastructure')}
            </a>
          </li>
          <li className={surfaceTone === 'dark' ? 'text-gray-500' : 'text-gray-400'}>/</li>
          <li className={surfaceTone === 'dark' ? 'text-white' : 'text-gray-900'} aria-current="page">
            {t('quota.title')}
          </li>
        </ol>
      </nav>

      <header
        className={`mb-8 rounded-lg p-6 shadow-md ${
          surfaceTone === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">{t('quota.title')}</h1>
            <p className={`${surfaceTone === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('quota.description')}
            </p>
          </div>
          <div
            className={`rounded-full px-4 py-2 text-sm font-medium ${
              surfaceTone === 'dark' ? 'bg-gray-700 text-gray-200' : 'bg-gray-100 text-gray-700'
            }`}
          >
            {t('quota.scope.label')}: {t('quota.scope.account')}
          </div>
        </div>
      </header>

      <section className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {metrics.map((metric) => {
          const percent = getUsagePercent(metric.used, metric.limit)
          const tone = getStatusTone(percent)
          const toneClass =
            tone === 'critical'
              ? 'bg-red-500'
              : tone === 'warning'
              ? 'bg-amber-500'
              : 'bg-emerald-500'

          return (
            <div
              key={metric.id}
              className={`rounded-lg p-5 shadow-sm ${
                surfaceTone === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
              }`}
              data-testid={`quota-card-${metric.id}`}
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">{metric.label}</h2>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {percent}%
                </span>
              </div>
              <p className="mt-2 text-2xl font-semibold">
                {metric.used} / {metric.limit} {metric.unit}
              </p>
              <div className="mt-4 h-2 w-full rounded-full bg-gray-200 dark:bg-gray-700">
                <div
                  className={`h-2 rounded-full ${toneClass}`}
                  style={{ width: `${percent}%` }}
                  aria-label={`${metric.label} ${percent}%`}
                />
              </div>
              <p
                className={`mt-3 text-sm ${
                  tone === 'critical'
                    ? 'text-red-600 dark:text-red-400'
                    : tone === 'warning'
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-emerald-600 dark:text-emerald-400'
                }`}
              >
                {tone === 'critical'
                  ? t('quota.status.critical')
                  : tone === 'warning'
                  ? t('quota.status.warning')
                  : t('quota.status.ok')}
              </p>
            </div>
          )
        })}
      </section>

      {alerts.length > 0 && (
        <section
          className={`mb-8 rounded-lg p-5 shadow-sm ${
            surfaceTone === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
          }`}
          aria-label={t('quota.alerts.title')}
        >
          <h2 className="text-lg font-semibold mb-3">{t('quota.alerts.title')}</h2>
          <ul className="space-y-2">
            {alerts.map((alert) => (
              <li
                key={alert.id}
                className={`flex items-center justify-between rounded-md px-4 py-3 ${
                  surfaceTone === 'dark' ? 'bg-gray-700' : 'bg-gray-100'
                }`}
              >
                <span>{alert.label}</span>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {alert.used} / {alert.limit} {alert.unit} ({alert.percent}%)
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section
        className={`rounded-lg p-5 shadow-sm ${
          surfaceTone === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
        }`}
        aria-label={t('quota.topUsers.title')}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">{t('quota.topUsers.title')}</h2>
          <span className="text-sm text-gray-500 dark:text-gray-400">{t('quota.topUsers.subtitle')}</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className={surfaceTone === 'dark' ? 'text-gray-300' : 'text-gray-600'}>
                <th className="px-3 py-2 text-start">{t('quota.table.customer')}</th>
                <th className="px-3 py-2 text-start">{t('quota.table.resource')}</th>
                <th className="px-3 py-2 text-right">{t('quota.table.usage')}</th>
                <th className="px-3 py-2 text-right">{t('quota.table.percent')}</th>
              </tr>
            </thead>
            <tbody>
              {topUsers.map((user) => {
                const percent = getUsagePercent(user.used, user.limit)
                return (
                  <tr
                    key={user.id}
                    className={`border-t ${surfaceTone === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}
                  >
                    <td className="px-3 py-3">{user.name}</td>
                    <td className="px-3 py-3">{user.resource}</td>
                    <td className="px-3 py-3 text-right">
                      {user.used} / {user.limit} {user.unit}
                    </td>
                    <td className="px-3 py-3 text-right">{percent}%</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}

export default QuotaDashboard

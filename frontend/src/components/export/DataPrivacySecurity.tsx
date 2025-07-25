import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../hooks/useTheme'
import {
  ShieldCheckIcon,
  LockClosedIcon,
  EyeIcon,
  EyeSlashIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  UserGroupIcon,
  DocumentCheckIcon,
  KeyIcon,
  FingerPrintIcon
} from '@heroicons/react/24/outline'

interface SecurityRule {
  id: string
  name: string
  type: 'pii' | 'financial' | 'custom'
  action: 'mask' | 'remove' | 'encrypt'
  enabled: boolean
  fields: string[]
}

interface AccessControl {
  id: string
  role: string
  permissions: string[]
  canExport: boolean
  requiresApproval: boolean
}

const DataPrivacySecurity = () => {
  const { t } = useTranslation()
  const { theme } = useTheme()
  const [activeTab, setActiveTab] = useState('datamasking')
  const [encryptExport, setEncryptExport] = useState(false)
  const [requirePassword, setRequirePassword] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [password, setPassword] = useState('')
  const [auditLog, setAuditLog] = useState(true)
  const [watermarkEnabled, setWatermarkEnabled] = useState(true)
  const [watermarkText, setWatermarkText] = useState('')
  const [expiringLinks, setExpiringLinks] = useState(false)
  const [linkExpiration, setLinkExpiration] = useState(24)
  
  const [securityRules, setSecurityRules] = useState<SecurityRule[]>([
    {
      id: '1',
      name: t('export.security.rules.maskSSN'),
      type: 'pii',
      action: 'mask',
      enabled: true,
      fields: ['ssn', 'social_security']
    },
    {
      id: '2',
      name: t('export.security.rules.removeCreditCard'),
      type: 'financial',
      action: 'remove',
      enabled: true,
      fields: ['credit_card', 'card_number']
    },
    {
      id: '3',
      name: t('export.security.rules.encryptSalary'),
      type: 'financial',
      action: 'encrypt',
      enabled: false,
      fields: ['salary', 'compensation', 'bonus']
    },
    {
      id: '4',
      name: t('export.security.rules.maskEmail'),
      type: 'pii',
      action: 'mask',
      enabled: true,
      fields: ['email', 'email_address']
    }
  ])

  const [accessControls, setAccessControls] = useState<AccessControl[]>([
    {
      id: '1',
      role: t('export.security.roles.admin'),
      permissions: ['full_access'],
      canExport: true,
      requiresApproval: false
    },
    {
      id: '2',
      role: t('export.security.roles.manager'),
      permissions: ['view', 'export_limited'],
      canExport: true,
      requiresApproval: true
    },
    {
      id: '3',
      role: t('export.security.roles.user'),
      permissions: ['view'],
      canExport: false,
      requiresApproval: true
    }
  ])

  const tabs = [
    { id: 'datamasking', name: t('export.security.tabs.datamasking'), icon: EyeSlashIcon },
    { id: 'access', name: t('export.security.tabs.access'), icon: UserGroupIcon },
    { id: 'encryption', name: t('export.security.tabs.encryption'), icon: LockClosedIcon },
    { id: 'audit', name: t('export.security.tabs.audit'), icon: DocumentCheckIcon }
  ]

  const toggleRule = (id: string) => {
    setSecurityRules(rules => 
      rules.map(rule => 
        rule.id === id ? { ...rule, enabled: !rule.enabled } : rule
      )
    )
  }

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'mask':
        return EyeSlashIcon
      case 'remove':
        return ExclamationTriangleIcon
      case 'encrypt':
        return LockClosedIcon
      default:
        return ShieldCheckIcon
    }
  }

  const getActionColor = (action: string) => {
    switch (action) {
      case 'mask':
        return theme === 'dark' ? 'text-yellow-400' : 'text-yellow-600'
      case 'remove':
        return theme === 'dark' ? 'text-red-400' : 'text-red-600'
      case 'encrypt':
        return theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
      default:
        return theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {t('export.security.title')}
        </h2>
        <div className="flex items-center gap-2">
          <ShieldCheckIcon className={`w-5 h-5 ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`} />
          <span className={`text-sm font-medium ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`}>
            {t('export.security.protectedExport')}
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className={`flex gap-1 p-1 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'}`}>
        {tabs.map(tab => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === tab.id
                  ? theme === 'dark'
                    ? 'bg-gray-700 text-white'
                    : 'bg-white text-gray-900 shadow'
                  : theme === 'dark'
                    ? 'text-gray-400 hover:text-gray-300'
                    : 'text-gray-600 hover:text-gray-700'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{tab.name}</span>
            </button>
          )
        })}
      </div>

      {/* Tab Content */}
      {activeTab === 'datamasking' && (
        <div className="space-y-4">
          <h3 className={`text-lg font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('export.security.dataProtectionRules')}
          </h3>
          <div className="space-y-3">
            {securityRules.map((rule) => {
              const Icon = getActionIcon(rule.action)
              return (
                <div
                  key={rule.id}
                  className={`p-4 rounded-lg border transition-all ${
                    rule.enabled
                      ? theme === 'dark'
                        ? 'border-blue-500 bg-blue-900/20'
                        : 'border-blue-500 bg-blue-50'
                      : theme === 'dark'
                        ? 'border-gray-700 bg-gray-800'
                        : 'border-gray-200 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Icon className={`w-5 h-5 ${getActionColor(rule.action)}`} />
                      <div>
                        <p className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                          {rule.name}
                        </p>
                        <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                          {t(`export.security.types.${rule.type}`)} • {t(`export.security.actions.${rule.action}`)}
                        </p>
                        <p className={`text-xs mt-1 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>
                          {t('export.security.appliesTo')}: {rule.fields.join(', ')}
                        </p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={rule.enabled}
                        onChange={() => toggleRule(rule.id)}
                        className="sr-only peer"
                      />
                      <div className={`w-11 h-6 rounded-full peer transition-colors ${
                        theme === 'dark'
                          ? 'bg-gray-700 peer-checked:bg-blue-600'
                          : 'bg-gray-200 peer-checked:bg-blue-500'
                      }`}>
                        <div className={`absolute top-[2px] left-[2px] bg-white rounded-full h-5 w-5 transition-transform ${
                          rule.enabled ? 'translate-x-5' : ''
                        }`}></div>
                      </div>
                    </label>
                  </div>
                </div>
              )
            })}
          </div>
          <button className={`text-sm ${
            theme === 'dark' ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
          }`}>
            {t('export.security.addCustomRule')}
          </button>
        </div>
      )}

      {activeTab === 'access' && (
        <div className="space-y-4">
          <h3 className={`text-lg font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('export.security.accessControl')}
          </h3>
          <div className="space-y-3">
            {accessControls.map((control) => (
              <div
                key={control.id}
                className={`p-4 rounded-lg border ${
                  theme === 'dark'
                    ? 'border-gray-700 bg-gray-800'
                    : 'border-gray-200 bg-white'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                      {control.role}
                    </h4>
                    <div className={`mt-2 space-y-1 text-sm ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      <p>{t('export.security.permissions')}: {control.permissions.join(', ')}</p>
                      <p>{t('export.security.canExport')}: {control.canExport ? t('common.yes') : t('common.no')}</p>
                      <p>{t('export.security.requiresApproval')}: {control.requiresApproval ? t('common.yes') : t('common.no')}</p>
                    </div>
                  </div>
                  <button className={`p-2 rounded-lg transition-colors ${
                    theme === 'dark'
                      ? 'text-gray-400 hover:bg-gray-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}>
                    <KeyIcon className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'encryption' && (
        <div className="space-y-6">
          <h3 className={`text-lg font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('export.security.exportEncryption')}
          </h3>
          
          {/* Encryption Options */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="encryptExport"
                checked={encryptExport}
                onChange={(e) => setEncryptExport(e.target.checked)}
                className="w-4 h-4 rounded"
              />
              <label htmlFor="encryptExport" className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
                {t('export.security.encryptExportFile')}
              </label>
            </div>

            {encryptExport && (
              <div className="ml-7 space-y-4">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="requirePassword"
                    checked={requirePassword}
                    onChange={(e) => setRequirePassword(e.target.checked)}
                    className="w-4 h-4 rounded"
                  />
                  <label htmlFor="requirePassword" className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
                    {t('export.security.requirePassword')}
                  </label>
                </div>

                {requirePassword && (
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={t('export.security.enterPassword')}
                      className={`w-full px-4 py-2 pr-10 rounded-lg border ${
                        theme === 'dark'
                          ? 'bg-gray-700 text-white border-gray-600'
                          : 'bg-white text-gray-900 border-gray-300'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className={`absolute right-2 top-1/2 -translate-y-1/2 ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                      }`}
                    >
                      {showPassword ? <EyeSlashIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Watermarking */}
          <div className={`border-t pt-6 ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
            <h4 className={`font-medium mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {t('export.security.watermarking')}
            </h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="watermark"
                  checked={watermarkEnabled}
                  onChange={(e) => setWatermarkEnabled(e.target.checked)}
                  className="w-4 h-4 rounded"
                />
                <label htmlFor="watermark" className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
                  {t('export.security.enableWatermark')}
                </label>
              </div>
              {watermarkEnabled && (
                <input
                  type="text"
                  value={watermarkText}
                  onChange={(e) => setWatermarkText(e.target.value)}
                  placeholder={t('export.security.watermarkText')}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    theme === 'dark'
                      ? 'bg-gray-700 text-white border-gray-600'
                      : 'bg-white text-gray-900 border-gray-300'
                  }`}
                />
              )}
            </div>
          </div>

          {/* Expiring Links */}
          <div className={`border-t pt-6 ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
            <h4 className={`font-medium mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {t('export.security.downloadLinks')}
            </h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="expiringLinks"
                  checked={expiringLinks}
                  onChange={(e) => setExpiringLinks(e.target.checked)}
                  className="w-4 h-4 rounded"
                />
                <label htmlFor="expiringLinks" className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
                  {t('export.security.expiringLinks')}
                </label>
              </div>
              {expiringLinks && (
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={linkExpiration}
                    onChange={(e) => setLinkExpiration(parseInt(e.target.value))}
                    min="1"
                    max="168"
                    className={`w-20 px-3 py-2 rounded-lg border ${
                      theme === 'dark'
                        ? 'bg-gray-700 text-white border-gray-600'
                        : 'bg-white text-gray-900 border-gray-300'
                    }`}
                  />
                  <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
                    {t('export.security.hours')}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'audit' && (
        <div className="space-y-6">
          <h3 className={`text-lg font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {t('export.security.auditCompliance')}
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="auditLog"
                checked={auditLog}
                onChange={(e) => setAuditLog(e.target.checked)}
                className="w-4 h-4 rounded"
              />
              <label htmlFor="auditLog" className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
                {t('export.security.enableAuditLog')}
              </label>
            </div>

            <div className={`p-4 rounded-lg ${
              theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'
            }`}>
              <h4 className={`font-medium mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {t('export.security.complianceChecks')}
              </h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircleIcon className={`w-4 h-4 ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`} />
                  <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
                    {t('export.security.gdprCompliant')}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircleIcon className={`w-4 h-4 ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`} />
                  <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
                    {t('export.security.hipaaCompliant')}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircleIcon className={`w-4 h-4 ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`} />
                  <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
                    {t('export.security.pciCompliant')}
                  </span>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className={`p-4 rounded-lg ${
              theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'
            }`}>
              <h4 className={`font-medium mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {t('export.security.recentActivity')}
              </h4>
              <div className={`space-y-2 text-sm ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>
                <p>{t('export.security.lastExport')}: 2024-01-20 14:30</p>
                <p>{t('export.security.exportedBy')}: admin@company.com</p>
                <p>{t('export.security.dataScope')}: 15,420 records</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Security Summary */}
      <div className={`mt-6 p-4 rounded-lg ${
        theme === 'dark' ? 'bg-blue-900/20 border-blue-700' : 'bg-blue-50 border-blue-300'
      } border`}>
        <div className="flex items-start gap-3">
          <ShieldCheckIcon className={`w-5 h-5 mt-0.5 ${
            theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
          }`} />
          <div className="flex-1">
            <h4 className={`font-medium mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {t('export.security.securityLevel')}
            </h4>
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              {encryptExport && requirePassword
                ? t('export.security.highSecurity')
                : encryptExport
                ? t('export.security.mediumSecurity')
                : t('export.security.standardSecurity')}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DataPrivacySecurity
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Shield, Lock, Eye, EyeOff, AlertTriangle, Check } from 'lucide-react'

interface SecurityRule {
  id: string
  name: string
  type: 'pii' | 'financial' | 'custom'
  action: 'mask' | 'remove' | 'encrypt'
  enabled: boolean
}

const DataPrivacySecurity = () => {
  const { t } = useTranslation()
  const [encryptExport, setEncryptExport] = useState(false)
  const [requirePassword, setRequirePassword] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [password, setPassword] = useState('')
  const [auditLog, setAuditLog] = useState(true)
  const [securityRules, setSecurityRules] = useState<SecurityRule[]>([
    {
      id: '1',
      name: t('export.security.rules.maskSSN'),
      type: 'pii',
      action: 'mask',
      enabled: true
    },
    {
      id: '2',
      name: t('export.security.rules.removeCreditCard'),
      type: 'financial',
      action: 'remove',
      enabled: true
    },
    {
      id: '3',
      name: t('export.security.rules.encryptSalary'),
      type: 'financial',
      action: 'encrypt',
      enabled: false
    }
  ])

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
        return <EyeOff className="w-4 h-4 text-yellow-500" />
      case 'remove':
        return <AlertTriangle className="w-4 h-4 text-red-500" />
      case 'encrypt':
        return <Lock className="w-4 h-4 text-blue-500" />
      default:
        return null
    }
  }

  return (
    <div className="bg-bg-secondary p-6 rounded-lg border border-border-primary">
      <div className="flex items-center gap-2 mb-6">
        <Shield className="w-5 h-5 text-primary" />
        <h2 className="text-xl font-semibold text-text-primary">
          {t('export.security.title')}
        </h2>
      </div>

      <p className="text-text-secondary mb-6">
        {t('export.security.description')}
      </p>

      {/* Security Rules */}
      <div className="mb-8">
        <h3 className="text-lg font-medium text-text-primary mb-4">
          {t('export.security.dataProtectionRules')}
        </h3>
        <div className="space-y-3">
          {securityRules.map((rule) => (
            <div
              key={rule.id}
              className={`p-4 rounded-lg border transition-all ${
                rule.enabled
                  ? 'border-primary/50 bg-primary/5'
                  : 'border-border-secondary bg-bg-tertiary'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {getActionIcon(rule.action)}
                  <div>
                    <p className="font-medium text-text-primary">{rule.name}</p>
                    <p className="text-sm text-text-secondary">
                      {t(`export.security.types.${rule.type}`)} • {t(`export.security.actions.${rule.action}`)}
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
                  <div className="w-11 h-6 bg-bg-tertiary peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          ))}
        </div>
        <button className="mt-4 text-primary hover:text-primary-dark underline text-sm">
          {t('export.security.addCustomRule')}
        </button>
      </div>

      {/* Export Encryption */}
      <div className="border-t border-border-secondary pt-6 mb-6">
        <h3 className="text-lg font-medium text-text-primary mb-4">
          {t('export.security.exportEncryption')}
        </h3>
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="encryptExport"
              checked={encryptExport}
              onChange={(e) => setEncryptExport(e.target.checked)}
              className="w-4 h-4 text-primary focus:ring-primary border-border-secondary rounded"
            />
            <label htmlFor="encryptExport" className="text-text-primary">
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
                  className="w-4 h-4 text-primary focus:ring-primary border-border-secondary rounded"
                />
                <label htmlFor="requirePassword" className="text-text-primary">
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
                    className="w-full px-4 py-2 pr-10 bg-bg-tertiary text-text-primary border border-border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Audit & Compliance */}
      <div className="border-t border-border-secondary pt-6">
        <h3 className="text-lg font-medium text-text-primary mb-4">
          {t('export.security.auditCompliance')}
        </h3>
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="auditLog"
              checked={auditLog}
              onChange={(e) => setAuditLog(e.target.checked)}
              className="w-4 h-4 text-primary focus:ring-primary border-border-secondary rounded"
            />
            <label htmlFor="auditLog" className="text-text-primary">
              {t('export.security.enableAuditLog')}
            </label>
          </div>

          <div className="bg-bg-tertiary p-4 rounded-lg">
            <h4 className="font-medium text-text-primary mb-2">
              {t('export.security.complianceChecks')}
            </h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Check className="w-4 h-4 text-green-500" />
                <span className="text-text-secondary">{t('export.security.gdprCompliant')}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Check className="w-4 h-4 text-green-500" />
                <span className="text-text-secondary">{t('export.security.hipaaCompliant')}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Check className="w-4 h-4 text-green-500" />
                <span className="text-text-secondary">{t('export.security.pciCompliant')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Security Summary */}
      <div className="mt-6 bg-primary/10 border border-primary/30 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Shield className="w-5 h-5 text-primary mt-0.5" />
          <div className="flex-1">
            <h4 className="font-medium text-text-primary mb-1">
              {t('export.security.securityLevel')}
            </h4>
            <p className="text-sm text-text-secondary">
              {encryptExport && requirePassword
                ? t('export.security.highSecurity')
                : encryptExport
                ? t('export.security.mediumSecurity')
                : t('export.security.standardSecurity')}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-end gap-4">
        <button className="px-6 py-2 text-text-secondary hover:text-text-primary transition-colors">
          {t('common.cancel')}
        </button>
        <button className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors">
          {t('export.security.applySettings')}
        </button>
      </div>
    </div>
  )
}

export default DataPrivacySecurity
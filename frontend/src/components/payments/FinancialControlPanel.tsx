import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  AlertCircle, 
  CheckCircle, 
  Clock,
  FileCheck,
  AlertTriangle,
  Bell,
  Shield,
  Search,
  ChevronRight,
  User
} from 'lucide-react';
import type { ControlPanelItem } from '../../services/mockPaymentsData';

interface FinancialControlPanelProps {
  data: ControlPanelItem[];
  filters: Record<string, unknown>;
}

const FinancialControlPanel: React.FC<FinancialControlPanelProps> = ({ data }) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'fa';
  const [selectedType, setSelectedType] = useState<'all' | 'approval' | 'exception' | 'alert'>('all');
  const [selectedUrgency, setSelectedUrgency] = useState<'all' | 'critical' | 'high' | 'medium' | 'low'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) {
      return t('payments.controlPanel.minutesAgo', { count: diffMins });
    } else if (diffHours < 24) {
      return t('payments.controlPanel.hoursAgo', { count: diffHours });
    } else {
      return t('payments.controlPanel.daysAgo', { count: diffDays });
    }
  };

  // Filter items
  const filteredItems = data.filter(item => {
    const matchesType = selectedType === 'all' || item.type === selectedType;
    const matchesUrgency = selectedUrgency === 'all' || item.urgency === selectedUrgency;
    const matchesSearch = searchTerm === '' || 
      item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesUrgency && matchesSearch;
  });

  // Sort by urgency and status
  const urgencyOrder = { critical: 0, high: 1, medium: 2, low: 3 };
  const statusOrder = { pending: 0, escalated: 1, resolved: 2 };
  
  filteredItems.sort((a, b) => {
    if (a.status !== b.status) {
      return statusOrder[a.status] - statusOrder[b.status];
    }
    return urgencyOrder[a.urgency] - urgencyOrder[b.urgency];
  });

  // Count by status
  const pendingCount = data.filter(item => item.status === 'pending').length;
  const escalatedCount = data.filter(item => item.status === 'escalated').length;
  const resolvedCount = data.filter(item => item.status === 'resolved').length;

  // Compliance score (mock calculation)
  const complianceScore = 92; // This would be calculated based on actual compliance metrics

  const getTypeIcon = (type: ControlPanelItem['type']) => {
    switch (type) {
      case 'approval':
        return <FileCheck className="w-5 h-5" />;
      case 'exception':
        return <AlertTriangle className="w-5 h-5" />;
      case 'alert':
        return <Bell className="w-5 h-5" />;
    }
  };

  const getTypeColor = (type: ControlPanelItem['type']) => {
    switch (type) {
      case 'approval':
        return 'text-interactive-primary bg-interactive-primary';
      case 'exception':
        return 'text-status-warning bg-status-warning';
      case 'alert':
        return 'text-status-error bg-status-error';
    }
  };

  const getUrgencyColor = (urgency: ControlPanelItem['urgency']) => {
    switch (urgency) {
      case 'critical':
        return 'text-status-error bg-status-error';
      case 'high':
        return 'text-orange-600 bg-orange-600';
      case 'medium':
        return 'text-status-warning bg-status-warning';
      case 'low':
        return 'text-interactive-primary bg-interactive-primary';
    }
  };

  const getStatusIcon = (status: ControlPanelItem['status']) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'escalated':
        return <AlertCircle className="w-4 h-4" />;
      case 'resolved':
        return <CheckCircle className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: ControlPanelItem['status']) => {
    switch (status) {
      case 'pending':
        return 'text-status-warning';
      case 'escalated':
        return 'text-status-error';
      case 'resolved':
        return 'text-status-success';
    }
  };

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6 h-full flex flex-col">
      <h2 className="text-xl font-semibold text-text-primary mb-6">
        {t('payments.controlPanel.title')}
      </h2>

      {/* Status Overview */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-bg-secondary rounded-lg p-3 text-center">
          <div className="text-2xl font-bold text-status-warning">{pendingCount}</div>
          <div className="text-xs text-text-secondary">{t('payments.controlPanel.pending')}</div>
        </div>
        <div className="bg-bg-secondary rounded-lg p-3 text-center">
          <div className="text-2xl font-bold text-status-error">{escalatedCount}</div>
          <div className="text-xs text-text-secondary">{t('payments.controlPanel.escalated')}</div>
        </div>
        <div className="bg-bg-secondary rounded-lg p-3 text-center">
          <div className="text-2xl font-bold text-status-success">{resolvedCount}</div>
          <div className="text-xs text-text-secondary">{t('payments.controlPanel.resolved')}</div>
        </div>
      </div>

      {/* Compliance Score */}
      <div className="bg-bg-secondary rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center">
            <Shield className="w-5 h-5 text-status-success mr-2" />
            <span className="text-sm font-medium text-text-primary">
              {t('payments.controlPanel.complianceScore')}
            </span>
          </div>
          <span className="text-2xl font-bold text-status-success">{complianceScore}%</span>
        </div>
        <div className="w-full bg-bg-tertiary rounded-full h-2">
          <div 
            className="bg-status-success h-2 rounded-full transition-all"
            style={{ width: `${complianceScore}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-text-tertiary mt-2">
          <span>{t('payments.controlPanel.lastAudit')}: {t('payments.controlPanel.daysAgo', { count: 15 })}</span>
          <span>{t('payments.controlPanel.nextAudit')}: {t('payments.controlPanel.inDays', { count: 75 })}</span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-tertiary" />
          <input
            type="text"
            placeholder={t('payments.controlPanel.searchPlaceholder')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-bg-secondary border border-border-secondary rounded-lg text-text-primary placeholder-text-tertiary focus:outline-none focus:ring-2 focus:ring-interactive-focus"
          />
        </div>

        <select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value as any)}
          className="px-4 py-2 bg-bg-secondary border border-border-secondary rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-interactive-focus"
        >
          <option value="all">{t('payments.controlPanel.allTypes')}</option>
          <option value="approval">{t('payments.controlPanel.approvals')}</option>
          <option value="exception">{t('payments.controlPanel.exceptions')}</option>
          <option value="alert">{t('payments.controlPanel.alerts')}</option>
        </select>

        <select
          value={selectedUrgency}
          onChange={(e) => setSelectedUrgency(e.target.value as any)}
          className="px-4 py-2 bg-bg-secondary border border-border-secondary rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-interactive-focus"
        >
          <option value="all">{t('payments.controlPanel.allUrgencies')}</option>
          <option value="critical">{t('payments.controlPanel.critical')}</option>
          <option value="high">{t('payments.controlPanel.high')}</option>
          <option value="medium">{t('payments.controlPanel.medium')}</option>
          <option value="low">{t('payments.controlPanel.low')}</option>
        </select>
      </div>

      {/* Items List */}
      <div className="flex-1 overflow-y-auto space-y-3 max-h-96">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-bg-secondary rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-start flex-1">
                <div className={`p-2 rounded-lg ${getTypeColor(item.type)} bg-opacity-10 mr-3`}>
                  {getTypeIcon(item.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getUrgencyColor(item.urgency)} bg-opacity-10`}>
                      {t(`payments.controlPanel.${item.urgency}`)}
                    </span>
                    <span className={`flex items-center text-xs ${getStatusColor(item.status)}`}>
                      {getStatusIcon(item.status)}
                      <span className="ml-1">{t(`payments.controlPanel.status.${item.status}`)}</span>
                    </span>
                  </div>
                  <p className="text-sm text-text-primary font-medium">{item.description}</p>
                  {item.amount && (
                    <p className="text-lg font-bold text-text-primary mt-1">
                      {formatCurrency(item.amount)}
                    </p>
                  )}
                  <div className="flex items-center gap-4 mt-2 text-xs text-text-tertiary">
                    <span>{formatTime(item.timestamp)}</span>
                    {item.assignee && (
                      <span className="flex items-center">
                        <User className="w-3 h-3 mr-1" />
                        {item.assignee}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              
              {item.status === 'pending' && (
                <div className="flex gap-2 ml-4">
                  <button className="px-3 py-1 bg-status-success text-white text-xs rounded hover:bg-opacity-90 transition-colors">
                    {t('payments.controlPanel.approve')}
                  </button>
                  <button className="px-3 py-1 bg-status-error text-white text-xs rounded hover:bg-opacity-90 transition-colors">
                    {t('payments.controlPanel.reject')}
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {filteredItems.length === 0 && (
          <div className="text-center py-8 text-text-tertiary">
            {t('payments.controlPanel.noItems')}
          </div>
        )}
      </div>

      {/* Audit Trail Link */}
      <div className="mt-4 pt-4 border-t border-border-secondary">
        <button className="flex items-center justify-between w-full p-3 bg-bg-secondary rounded-lg hover:bg-bg-tertiary transition-colors">
          <div className="flex items-center">
            <Shield className="w-5 h-5 text-text-tertiary mr-3" />
            <div className="text-left">
              <div className="text-sm font-medium text-text-primary">
                {t('payments.controlPanel.auditTrail')}
              </div>
              <div className="text-xs text-text-tertiary">
                {t('payments.controlPanel.viewAllTransactions')}
              </div>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-text-tertiary" />
        </button>
      </div>
    </div>
  );
};

export default FinancialControlPanel;
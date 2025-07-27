import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Building2, 
  Calendar, 
  AlertTriangle, 
  CheckCircle2, 
  Clock,
  Search,
  Download
} from 'lucide-react';
import type { Vendor } from '../../services/mockPaymentsData';

interface VendorManagementProps {
  data: Vendor[];
  filters: Record<string, unknown>;
}

const VendorManagement: React.FC<VendorManagementProps> = ({ data }) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'fa';
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'name' | 'amount' | 'risk'>('amount');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat(isRTL ? 'fa-IR' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat(isRTL ? 'fa-IR' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  };

  const getContractStatusIcon = (status: Vendor['contractStatus']) => {
    switch (status) {
      case 'active':
        return <CheckCircle2 className="w-4 h-4 text-status-success" />;
      case 'expiring':
        return <Clock className="w-4 h-4 text-status-warning" />;
      case 'expired':
        return <AlertTriangle className="w-4 h-4 text-status-error" />;
    }
  };

  const getContractStatusColor = (status: Vendor['contractStatus']) => {
    switch (status) {
      case 'active':
        return 'text-status-success bg-status-success';
      case 'expiring':
        return 'text-status-warning bg-status-warning';
      case 'expired':
        return 'text-status-error bg-status-error';
    }
  };

  const getRiskLevelColor = (risk: Vendor['riskLevel']) => {
    switch (risk) {
      case 'low':
        return 'text-status-success bg-status-success';
      case 'medium':
        return 'text-status-warning bg-status-warning';
      case 'high':
        return 'text-status-error bg-status-error';
    }
  };

  const getPerformanceColor = (score: number) => {
    if (score >= 90) return 'text-status-success';
    if (score >= 70) return 'text-status-warning';
    return 'text-status-error';
  };

  // Filter and sort vendors
  const filteredVendors = data.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vendor.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || vendor.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  filteredVendors.sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'amount':
        return b.totalPaymentsYTD - a.totalPaymentsYTD;
      case 'risk': {
        const riskOrder = { high: 0, medium: 1, low: 2 };
        return riskOrder[a.riskLevel] - riskOrder[b.riskLevel];
      }
      default:
        return 0;
    }
  });

  // Calculate vendor concentration
  const totalPayments = data.reduce((sum, v) => sum + v.totalPaymentsYTD, 0);
  const top3Concentration = data
    .sort((a, b) => b.totalPaymentsYTD - a.totalPaymentsYTD)
    .slice(0, 3)
    .reduce((sum, v) => sum + v.totalPaymentsYTD, 0) / totalPayments * 100;

  const categories = Array.from(new Set(data.map(v => v.category)));

  return (
    <div className="bg-bg-primary rounded-lg shadow-sm border border-border-primary p-6">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 gap-4">
        <h2 className="text-xl font-semibold text-text-primary">
          {t('payments.vendorManagement.title')}
        </h2>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          <div className="relative flex-1 lg:w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-tertiary" />
            <input
              type="text"
              placeholder={t('payments.vendorManagement.searchPlaceholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-bg-secondary border border-border-secondary rounded-lg text-text-primary placeholder-text-tertiary focus:outline-none focus:ring-2 focus:ring-interactive-focus"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 bg-bg-secondary border border-border-secondary rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-interactive-focus"
          >
            <option value="all">{t('payments.vendorManagement.allCategories')}</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-4 py-2 bg-bg-secondary border border-border-secondary rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-interactive-focus"
          >
            <option value="amount">{t('payments.vendorManagement.sortByAmount')}</option>
            <option value="name">{t('payments.vendorManagement.sortByName')}</option>
            <option value="risk">{t('payments.vendorManagement.sortByRisk')}</option>
          </select>
        </div>
      </div>

      {/* Risk Analysis Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-bg-secondary rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-text-secondary text-sm">
              {t('payments.vendorManagement.vendorConcentration')}
            </span>
            {top3Concentration > 60 && <AlertTriangle className="w-4 h-4 text-status-warning" />}
          </div>
          <div className="text-2xl font-bold text-text-primary">
            {top3Concentration.toFixed(1)}%
          </div>
          <div className="text-xs text-text-tertiary mt-1">
            {t('payments.vendorManagement.top3Vendors')}
          </div>
        </div>

        <div className="bg-bg-secondary rounded-lg p-4">
          <div className="text-text-secondary text-sm mb-2">
            {t('payments.vendorManagement.expiringContracts')}
          </div>
          <div className="text-2xl font-bold text-status-warning">
            {data.filter(v => v.contractStatus === 'expiring').length}
          </div>
          <div className="text-xs text-text-tertiary mt-1">
            {t('payments.vendorManagement.within90Days')}
          </div>
        </div>

        <div className="bg-bg-secondary rounded-lg p-4">
          <div className="text-text-secondary text-sm mb-2">
            {t('payments.vendorManagement.highRiskVendors')}
          </div>
          <div className="text-2xl font-bold text-status-error">
            {data.filter(v => v.riskLevel === 'high').length}
          </div>
          <div className="text-xs text-text-tertiary mt-1">
            {t('payments.vendorManagement.requireAttention')}
          </div>
        </div>
      </div>

      {/* Vendors Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border-secondary">
              <th className="text-left py-3 px-4 text-text-secondary font-medium">
                {t('payments.vendorManagement.vendor')}
              </th>
              <th className="text-right py-3 px-4 text-text-secondary font-medium">
                {t('payments.vendorManagement.mtdPayments')}
              </th>
              <th className="text-right py-3 px-4 text-text-secondary font-medium">
                {t('payments.vendorManagement.ytdPayments')}
              </th>
              <th className="text-center py-3 px-4 text-text-secondary font-medium">
                {t('payments.vendorManagement.contractStatus')}
              </th>
              <th className="text-center py-3 px-4 text-text-secondary font-medium">
                {t('payments.vendorManagement.performance')}
              </th>
              <th className="text-center py-3 px-4 text-text-secondary font-medium">
                {t('payments.vendorManagement.risk')}
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredVendors.map((vendor) => (
              <tr key={vendor.id} className="border-b border-border-tertiary hover:bg-bg-secondary transition-colors">
                <td className="py-4 px-4">
                  <div className="flex items-center">
                    <Building2 className="w-5 h-5 text-text-tertiary mr-3" />
                    <div>
                      <div className="font-medium text-text-primary">{vendor.name}</div>
                      <div className="text-xs text-text-tertiary">{vendor.category}</div>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4 text-right">
                  <div className="text-text-primary font-medium">
                    {formatCurrency(vendor.totalPaymentsMTD)}
                  </div>
                </td>
                <td className="py-4 px-4 text-right">
                  <div className="text-text-primary font-medium">
                    {formatCurrency(vendor.totalPaymentsYTD)}
                  </div>
                  <div className="text-xs text-text-tertiary">{vendor.paymentTerms}</div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center justify-center">
                    <div className={`flex items-center px-2 py-1 rounded-full ${getContractStatusColor(vendor.contractStatus)} bg-opacity-10`}>
                      {getContractStatusIcon(vendor.contractStatus)}
                      <span className="ml-1 text-xs font-medium">
                        {t(`payments.vendorManagement.status.${vendor.contractStatus}`)}
                      </span>
                    </div>
                  </div>
                  {vendor.contractStatus !== 'expired' && (
                    <div className="text-xs text-text-tertiary text-center mt-1">
                      <Calendar className="w-3 h-3 inline mr-1" />
                      {formatDate(vendor.contractEndDate)}
                    </div>
                  )}
                </td>
                <td className="py-4 px-4 text-center">
                  <div className={`text-lg font-bold ${getPerformanceColor(vendor.performanceScore)}`}>
                    {vendor.performanceScore}
                  </div>
                  <div className="text-xs text-text-tertiary">
                    {t('payments.vendorManagement.score')}
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex justify-center">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getRiskLevelColor(vendor.riskLevel)} bg-opacity-10`}>
                      {t(`payments.vendorManagement.risk.${vendor.riskLevel}`)}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Payment Schedule Calendar Preview */}
      <div className="mt-6 p-4 bg-bg-secondary rounded-lg">
        <h3 className="text-sm font-medium text-text-secondary mb-3">
          {t('payments.vendorManagement.upcomingPayments')}
        </h3>
        <div className="grid grid-cols-7 gap-2 text-xs">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="text-center text-text-tertiary font-medium py-1">
              {t(`common.days.${day.toLowerCase()}`)}
            </div>
          ))}
          {/* Sample calendar days with payment indicators */}
          {Array.from({ length: 28 }, (_, i) => (
            <div
              key={i}
              className={`aspect-square flex items-center justify-center rounded ${
                [5, 12, 15, 20, 25].includes(i + 1)
                  ? 'bg-interactive-primary text-white font-medium'
                  : 'bg-bg-primary text-text-secondary hover:bg-bg-tertiary'
              }`}
            >
              {i + 1}
            </div>
          ))}
        </div>
      </div>

      {/* Export Button */}
      <button className="mt-4 flex items-center px-4 py-2 bg-interactive-primary text-white rounded-lg hover:bg-interactive-hover transition-colors">
        <Download className="w-4 h-4 mr-2" />
        {t('payments.vendorManagement.exportVendorReport')}
      </button>
    </div>
  );
};

export default VendorManagement;
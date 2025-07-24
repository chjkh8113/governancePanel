/**
 * Route compatibility mapping for backward compatibility
 * Maps old routes to new hierarchical routes
 */
export const routeCompatibilityMap: Record<string, string> = {
  // Main menu mappings
  '/main-menu/current-status-historical-reports': '/main-menu/current-status',
  '/main-menu/customers': '/main-menu/customers',
  '/main-menu/revenue': '/main-menu/revenue',
  '/main-menu/services': '/main-menu/services',
  '/main-menu/sales': '/main-menu/sales',
  '/main-menu/top-customers': '/main-menu/top-customers',
  '/main-menu/total-revenue': '/main-menu/total-revenue',
  '/main-menu/payments': '/main-menu/payments',
  '/main-menu/export': '/main-menu/export',
  
  // Infrastructure mappings
  '/infrastructure/datacenters': '/infrastructure/datacenters',
  '/infrastructure/servers': '/infrastructure/servers',
  '/infrastructure/storage': '/infrastructure/storage',
  '/infrastructure/traffic': '/infrastructure/traffic',
  '/infrastructure/quota': '/infrastructure/quota',
  '/infrastructure/ip': '/infrastructure/ip',
  '/infrastructure/ip-monitoring': '/infrastructure/ip-monitoring',
  '/infrastructure/resources': '/infrastructure/resources',
  
  // Security mappings
  '/security/panel': '/security/panel',
  '/security/customer-services': '/security/customer-services',
  '/security/api': '/security/api',
  '/security/apps': '/security/apps',
  '/security/events': '/security/events',
  
  // Customer management mappings
  '/customers/new': '/customer-management/new',
  '/customers/status': '/customer-management/status',
  '/customers/list': '/customer-management/list',
  '/customers/debt': '/customer-management/debt',
  '/customers/plans': '/customer-management/plans',
  '/customers/contracts': '/customer-management/contracts',
  '/customers/projects': '/customer-management/projects',
  '/customers/signups': '/customer-management/signups',
  
  // Finance mappings
  '/finance/wallets': '/finance/wallets',
  '/finance/tax': '/finance/tax',
  '/finance/tax-reports': '/finance/tax-reports',
  '/finance/payments': '/finance/payments',
  '/finance/official-invoices': '/finance/official-invoices',
  '/finance/plan-revenue': '/finance/plan-revenue',
  '/finance/sales-timeline': '/finance/sales-timeline',
  '/finance/channel-sales': '/finance/channel-sales',
  '/finance/provincial-sales': '/finance/provincial-sales',
  
  // Reports mappings
  '/reports/organizations': '/reports/organizations',
  '/reports/tax': '/reports/tax',
  '/reports/invoices': '/reports/invoices',
  '/reports/export': '/reports/export',
  
  // Support mappings
  '/support/tickets': '/support/tickets',
  '/support/monitoring': '/support/monitoring',
  '/support/notifications': '/support/notifications',
  '/support/email': '/support/email',
  '/support/sms': '/support/sms',
  '/support/noc-shifts': '/support/noc-shifts',
  
  // Monitoring mappings
  '/monitoring/general': '/monitoring/general',
  '/monitoring/sla': '/monitoring/sla',
  '/monitoring/signups': '/monitoring/signups',
  '/monitoring/machines': '/monitoring/machines',
  
  // Platform mappings
  '/platform/profile': '/platform/profile',
  '/platform/promotions': '/platform/promotions'
};

/**
 * Check if a route needs compatibility mapping
 */
export function needsCompatibilityMapping(route: string): boolean {
  return route in routeCompatibilityMap;
}

/**
 * Get the new route for an old route
 */
export function getCompatibleRoute(oldRoute: string): string {
  return routeCompatibilityMap[oldRoute] || oldRoute;
}

/**
 * Redirect helper for React Router
 */
export function getRedirectPath(pathname: string): string | null {
  if (needsCompatibilityMapping(pathname)) {
    return getCompatibleRoute(pathname);
  }
  return null;
}
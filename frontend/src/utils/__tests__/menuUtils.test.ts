import { describe, it, expect } from 'vitest';
import {
  parseMenuId,
  getMenuItem,
  buildMenuHierarchy,
  generateBreadcrumbs,
  getAncestorIds,
  isDescendant,
  getMenuPath,
  filterMenuByPermissions,
  routeToMenuId,
  menuIdToRoute
} from '../menuUtils';
import { MenuConfig } from '../../types/menu';

describe('menuUtils', () => {
  const testMenuConfig: MenuConfig = {
    'main-menu': {
      id: 'main-menu',
      label: 'Main Menu',
      path: '/',
      children: {
        'main-menu.revenue': {
          id: 'main-menu.revenue',
          label: 'Revenue',
          path: '/main-menu/revenue',
          children: {
            'main-menu.revenue.total': {
              id: 'main-menu.revenue.total',
              label: 'Total Revenue',
              path: '/main-menu/revenue/total'
            }
          }
        },
        'main-menu.customers': {
          id: 'main-menu.customers',
          label: 'Customers',
          path: '/main-menu/customers',
          permissions: ['view_customers']
        }
      }
    },
    'security': {
      id: 'security',
      label: 'Security',
      path: '/security',
      permissions: ['admin']
    }
  };

  describe('parseMenuId', () => {
    it('should parse single-level menu ID', () => {
      const result = parseMenuId('main-menu');
      expect(result).toEqual({
        full: 'main-menu',
        segments: ['main-menu'],
        level: 1,
        parent: null
      });
    });

    it('should parse multi-level menu ID', () => {
      const result = parseMenuId('main-menu.revenue.total');
      expect(result).toEqual({
        full: 'main-menu.revenue.total',
        segments: ['main-menu', 'revenue', 'total'],
        level: 3,
        parent: 'main-menu.revenue'
      });
    });
  });

  describe('getMenuItem', () => {
    it('should get top-level menu item', () => {
      const item = getMenuItem('main-menu', testMenuConfig);
      expect(item).toBeTruthy();
      expect(item?.label).toBe('Main Menu');
    });

    it('should get nested menu item', () => {
      const item = getMenuItem('main-menu.revenue.total', testMenuConfig);
      expect(item).toBeTruthy();
      expect(item?.label).toBe('Total Revenue');
    });

    it('should return null for non-existent item', () => {
      const item = getMenuItem('non-existent', testMenuConfig);
      expect(item).toBeNull();
    });
  });

  describe('buildMenuHierarchy', () => {
    it('should build complete hierarchy', () => {
      const hierarchy = buildMenuHierarchy(testMenuConfig);
      
      expect(hierarchy.flatMap.size).toBe(5); // All menu items
      expect(hierarchy.parentMap.has('main-menu.revenue')).toBe(true);
      expect(hierarchy.parentMap.get('main-menu.revenue')).toBe('main-menu');
      expect(hierarchy.childrenMap.get('main-menu')).toContain('main-menu.revenue');
    });
  });

  describe('generateBreadcrumbs', () => {
    it('should generate breadcrumbs for nested item', () => {
      const hierarchy = buildMenuHierarchy(testMenuConfig);
      const breadcrumbs = generateBreadcrumbs('main-menu.revenue.total', hierarchy);
      
      expect(breadcrumbs).toHaveLength(3);
      expect(breadcrumbs[0].label).toBe('Main Menu');
      expect(breadcrumbs[1].label).toBe('Revenue');
      expect(breadcrumbs[2].label).toBe('Total Revenue');
      expect(breadcrumbs[2].active).toBe(true);
    });

    it('should generate breadcrumbs for top-level item', () => {
      const hierarchy = buildMenuHierarchy(testMenuConfig);
      const breadcrumbs = generateBreadcrumbs('security', hierarchy);
      
      expect(breadcrumbs).toHaveLength(1);
      expect(breadcrumbs[0].label).toBe('Security');
      expect(breadcrumbs[0].active).toBe(true);
    });
  });

  describe('getAncestorIds', () => {
    it('should get all ancestor IDs', () => {
      const ancestors = getAncestorIds('main-menu.revenue.total');
      expect(ancestors).toEqual(['main-menu', 'main-menu.revenue']);
    });

    it('should return empty array for top-level item', () => {
      const ancestors = getAncestorIds('main-menu');
      expect(ancestors).toEqual([]);
    });
  });

  describe('isDescendant', () => {
    it('should identify descendant relationship', () => {
      expect(isDescendant('main-menu.revenue.total', 'main-menu')).toBe(true);
      expect(isDescendant('main-menu.revenue', 'main-menu')).toBe(true);
    });

    it('should not identify non-descendant', () => {
      expect(isDescendant('security', 'main-menu')).toBe(false);
      expect(isDescendant('main-menu', 'security')).toBe(false);
    });
  });

  describe('getMenuPath', () => {
    it('should get path from menu item', () => {
      const hierarchy = buildMenuHierarchy(testMenuConfig);
      const path = getMenuPath('main-menu.revenue.total', hierarchy);
      expect(path).toBe('/main-menu/revenue/total');
    });

    it('should generate path if not specified', () => {
      const customConfig: MenuConfig = {
        'test': {
          id: 'test',
          label: 'Test',
          children: {
            'test.item': {
              id: 'test.item',
              label: 'Item'
              // No path specified
            }
          }
        }
      };
      const hierarchy = buildMenuHierarchy(customConfig);
      const path = getMenuPath('test.item', hierarchy);
      expect(path).toBe('/test/item');
    });
  });

  describe('filterMenuByPermissions', () => {
    it('should filter items without permissions', () => {
      const filtered = filterMenuByPermissions(testMenuConfig, []);
      expect(filtered['main-menu']).toBeTruthy();
      expect(filtered['security']).toBeUndefined();
      expect(filtered['main-menu']?.children?.['main-menu.customers']).toBeUndefined();
    });

    it('should include items with matching permissions', () => {
      const filtered = filterMenuByPermissions(testMenuConfig, ['admin', 'view_customers']);
      expect(filtered['security']).toBeTruthy();
      expect(filtered['main-menu']?.children?.['main-menu.customers']).toBeTruthy();
    });
  });

  describe('route conversion', () => {
    it('should convert route to menu ID', () => {
      expect(routeToMenuId('/main-menu/revenue/total')).toBe('main-menu.revenue.total');
      expect(routeToMenuId('/security')).toBe('security');
    });

    it('should convert menu ID to route', () => {
      expect(menuIdToRoute('main-menu.revenue.total')).toBe('/main-menu/revenue/total');
      expect(menuIdToRoute('security')).toBe('/security');
    });
  });
});
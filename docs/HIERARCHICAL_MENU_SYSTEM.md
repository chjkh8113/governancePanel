# Hierarchical Menu System Documentation

## Overview

The application now uses a hierarchical menu identification system that provides clear parent-child relationships, consistent routing patterns, and scalable menu organization.

## Menu ID Convention

### Pattern
Menu IDs follow a dot-notation pattern that reflects the hierarchy:
```
parent.child.subchild
```

### Examples
- `main-menu` - Top-level menu
- `main-menu.revenue` - Revenue section under main menu
- `main-menu.revenue.total` - Total revenue page under revenue section
- `infrastructure.servers.hardware` - Hardware page under servers in infrastructure

## File Structure

### Core Files
- `/frontend/src/types/menu.ts` - TypeScript interfaces and types
- `/frontend/src/config/menuConfig.ts` - Menu configuration with hierarchical IDs
- `/frontend/src/utils/menuUtils.ts` - Utility functions for menu operations
- `/frontend/src/components/HierarchicalSidebar.tsx` - Enhanced sidebar component
- `/frontend/src/components/Breadcrumb.tsx` - Breadcrumb navigation component
- `/frontend/src/utils/routeCompatibility.ts` - Backward compatibility mappings

## Usage

### Adding a New Menu Item

1. Add the item to `/frontend/src/config/menuConfig.ts`:
```typescript
'parent-id.new-item': {
  id: 'parent-id.new-item',
  label: 'common.navigation.new-item',
  icon: 'IconName',
  path: '/parent-id/new-item',
  permissions: ['optional_permission'],
  children: {
    // Optional nested items
  }
}
```

2. Add translations for the label in localization files.

3. Create the corresponding route and component.

### Menu Item Properties

```typescript
interface MenuItem {
  id: string;             // Hierarchical ID (required)
  label: string;          // i18n key for display (required)
  path?: string;          // Route path (optional)
  icon?: string;          // Lucide icon name (optional)
  children?: Record<string, MenuItem>; // Nested items
  permissions?: string[]; // Required permissions
  external?: boolean;     // External link flag
  disabled?: boolean;     // Disabled state
  badge?: {              // Optional badge
    text: string;
    type: 'info' | 'warning' | 'error' | 'success';
  };
}
```

## Utility Functions

### parseMenuId(id: string)
Parses a hierarchical menu ID into its components.
```typescript
const menuId = parseMenuId('main-menu.revenue.total');
// Returns: { full: 'main-menu.revenue.total', segments: ['main-menu', 'revenue', 'total'], level: 3, parent: 'main-menu.revenue' }
```

### generateBreadcrumbs(id: string, hierarchy: MenuHierarchy)
Generates breadcrumb trail for navigation.
```typescript
const breadcrumbs = generateBreadcrumbs('main-menu.revenue.total', hierarchy);
// Returns: [{ id: 'main-menu', label: 'Main Menu', path: '/' }, ...]
```

### getAncestorIds(id: string)
Gets all ancestor IDs for a menu item.
```typescript
const ancestors = getAncestorIds('main-menu.revenue.total');
// Returns: ['main-menu', 'main-menu.revenue']
```

### filterMenuByPermissions(config: MenuConfig, permissions: string[])
Filters menu items based on user permissions.

## Routing

### Route Pattern
Routes follow the hierarchical structure:
- Menu ID: `main-menu.revenue.total`
- Route: `/main-menu/revenue/total`

### Route Conversion
```typescript
// Convert route to menu ID
const menuId = routeToMenuId('/main-menu/revenue/total');
// Returns: 'main-menu.revenue.total'

// Convert menu ID to route
const route = menuIdToRoute('main-menu.revenue.total');
// Returns: '/main-menu/revenue/total'
```

## Backward Compatibility

The system maintains backward compatibility with existing routes through:
1. Route compatibility mappings in `/frontend/src/utils/routeCompatibility.ts`
2. Automatic redirects from old routes to new hierarchical routes
3. The `RouteCompatibility` component handles redirects transparently

## Features

### Auto-expanding Navigation
Parent menu items automatically expand when a child item is active.

### Breadcrumb Navigation
Breadcrumbs are automatically generated based on the menu hierarchy and current route.

### Permission-based Filtering
Menu items can be hidden based on user permissions.

### Dynamic State Management
- Active item highlighting
- Expanded/collapsed state persistence
- RTL language support

## Best Practices

1. **Consistent Naming**: Use kebab-case for menu IDs
2. **Meaningful Hierarchy**: Group related items logically
3. **i18n Keys**: Always use translation keys for labels
4. **Path Alignment**: Keep paths aligned with menu IDs
5. **Test Coverage**: Add tests when adding new menu structures

## Migration Guide

To migrate existing menu items:

1. Update menu configuration to use hierarchical IDs
2. Add route compatibility mappings for old routes
3. Update component imports to use `HierarchicalSidebar`
4. Test all navigation paths
5. Update any hardcoded route references

## Examples

### Simple Menu Item
```typescript
'reports.tax': {
  id: 'reports.tax',
  label: 'common.navigation.reports-submenu.tax-reports',
  icon: 'Receipt',
  path: '/reports/tax'
}
```

### Menu Item with Children
```typescript
'main-menu': {
  id: 'main-menu',
  label: 'common.navigation.main-menu',
  icon: 'LayoutDashboard',
  path: '/',
  children: {
    'main-menu.revenue': {
      id: 'main-menu.revenue',
      label: 'common.navigation.main-menu-submenu.revenue',
      icon: 'DollarSign',
      path: '/main-menu/revenue'
    }
  }
}
```

### Protected Menu Item
```typescript
'admin.settings': {
  id: 'admin.settings',
  label: 'common.navigation.admin.settings',
  icon: 'Settings',
  path: '/admin/settings',
  permissions: ['admin', 'super_admin']
}
```
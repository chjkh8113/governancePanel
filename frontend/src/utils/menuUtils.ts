import { 
  MenuId, 
  MenuItem, 
  MenuConfig, 
  BreadcrumbItem, 
  MenuHierarchy 
} from '../types/menu';

/**
 * Parse a hierarchical menu ID into its components
 */
export function parseMenuId(id: string): MenuId {
  const segments = id.split('.');
  return {
    full: id,
    segments,
    level: segments.length,
    parent: segments.length > 1 
      ? segments.slice(0, -1).join('.') 
      : null
  };
}

/**
 * Get menu item by hierarchical ID
 */
export function getMenuItem(id: string, config: MenuConfig): MenuItem | null {
  const menuId = parseMenuId(id);
  let current: MenuItem | MenuConfig = config;
  
  for (const segment of menuId.segments) {
    if (!current || typeof current === 'string') {
      return null;
    }
    
    if ('children' in current && current.children) {
      current = current.children[id];
    } else {
      current = (current as MenuConfig)[id];
    }
    
    if (!current) {
      return null;
    }
  }
  
  return current as MenuItem;
}

/**
 * Build menu hierarchy from config
 */
export function buildMenuHierarchy(config: MenuConfig): MenuHierarchy {
  const flatMap = new Map<string, MenuItem>();
  const parentMap = new Map<string, string>();
  const childrenMap = new Map<string, string[]>();
  
  function traverse(items: MenuConfig | Record<string, MenuItem>, parentId?: string) {
    Object.entries(items).forEach(([id, item]) => {
      flatMap.set(id, item);
      
      if (parentId) {
        parentMap.set(id, parentId);
        const siblings = childrenMap.get(parentId) || [];
        siblings.push(id);
        childrenMap.set(parentId, siblings);
      }
      
      if (item.children) {
        traverse(item.children, id);
      }
    });
  }
  
  traverse(config);
  
  return {
    root: { id: 'root', label: 'root', children: config },
    flatMap,
    parentMap,
    childrenMap
  };
}

/**
 * Generate breadcrumb trail from menu ID
 */
export function generateBreadcrumbs(
  id: string, 
  hierarchy: MenuHierarchy
): BreadcrumbItem[] {
  const breadcrumbs: BreadcrumbItem[] = [];
  const menuId = parseMenuId(id);
  
  let currentPath = '';
  menuId.segments.forEach((segment, index) => {
    currentPath = currentPath ? `${currentPath}.${segment}` : segment;
    const item = hierarchy.flatMap.get(currentPath);
    
    if (item) {
      breadcrumbs.push({
        id: currentPath,
        label: item.label,
        path: item.path,
        active: index === menuId.segments.length - 1
      });
    }
  });
  
  return breadcrumbs;
}

/**
 * Get all ancestor IDs for a menu item
 */
export function getAncestorIds(id: string): string[] {
  const menuId = parseMenuId(id);
  const ancestors: string[] = [];
  
  for (let i = 1; i < menuId.segments.length; i++) {
    ancestors.push(menuId.segments.slice(0, i).join('.'));
  }
  
  return ancestors;
}

/**
 * Check if a menu ID is a descendant of another
 */
export function isDescendant(childId: string, parentId: string): boolean {
  return childId.startsWith(parentId + '.');
}

/**
 * Get the route path for a menu ID
 */
export function getMenuPath(id: string, hierarchy: MenuHierarchy): string | null {
  const item = hierarchy.flatMap.get(id);
  if (!item) return null;
  
  // If the item has a path, return it
  if (item.path) return item.path;
  
  // Otherwise, build path from hierarchy
  const menuId = parseMenuId(id);
  return '/' + menuId.segments.join('/');
}

/**
 * Filter menu items based on permissions
 */
export function filterMenuByPermissions(
  config: MenuConfig,
  userPermissions: string[] = []
): MenuConfig {
  const filtered: MenuConfig = {};
  
  Object.entries(config).forEach(([id, item]) => {
    // Check permissions
    if (item.permissions && item.permissions.length > 0) {
      const hasPermission = item.permissions.some(perm => 
        userPermissions.includes(perm)
      );
      if (!hasPermission) return;
    }
    
    // Clone item
    const filteredItem: MenuItem = { ...item };
    
    // Recursively filter children
    if (item.children) {
      const filteredChildren = filterMenuByPermissions(
        item.children,
        userPermissions
      );
      
      // Only include item if it has children after filtering
      if (Object.keys(filteredChildren).length > 0) {
        filteredItem.children = filteredChildren;
        filtered[id] = filteredItem;
      } else if (!item.children || Object.keys(item.children).length === 0) {
        // Include leaf items
        filtered[id] = filteredItem;
      }
    } else {
      filtered[id] = filteredItem;
    }
  });
  
  return filtered;
}

/**
 * Convert flat route to hierarchical menu ID
 */
export function routeToMenuId(route: string): string {
  // Remove leading slash and convert to dot notation
  return route.substring(1).replace(/\//g, '.');
}

/**
 * Convert hierarchical menu ID to route
 */
export function menuIdToRoute(id: string): string {
  return '/' + id.replace(/\./g, '/');
}
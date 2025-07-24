// Hierarchical Menu System Types

export interface MenuId {
  full: string;           // 'main-menu.revenue.total'
  segments: string[];     // ['main-menu', 'revenue', 'total']
  level: number;          // 3
  parent: string | null;  // 'main-menu.revenue'
}

export interface MenuItem {
  id: string;             // Hierarchical ID
  label: string;          // Display label (i18n key)
  path?: string;          // Route path
  icon?: string;          // Icon component name
  children?: Record<string, MenuItem>;
  permissions?: string[]; // Required permissions
  external?: boolean;     // External link flag
  disabled?: boolean;     // Disabled state
  badge?: {
    text: string;
    type: 'info' | 'warning' | 'error' | 'success';
  };
}

export interface MenuConfig {
  [key: string]: MenuItem;
}

export interface BreadcrumbItem {
  id: string;
  label: string;
  path?: string;
  active?: boolean;
}

export interface MenuHierarchy {
  root: MenuItem;
  flatMap: Map<string, MenuItem>;
  parentMap: Map<string, string>;
  childrenMap: Map<string, string[]>;
}

// Menu state interface for Redux/Context
export interface MenuState {
  config: MenuConfig;
  activeMenuId: string | null;
  expandedMenuIds: string[];
  hierarchy: MenuHierarchy | null;
}

// Menu utility function types
export type MenuParser = (id: string) => MenuId;
export type MenuPathResolver = (id: string, config: MenuConfig) => string | null;
export type BreadcrumbGenerator = (id: string, config: MenuConfig) => BreadcrumbItem[];
export type MenuFilter = (item: MenuItem, permissions?: string[]) => boolean;
import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../hooks/useLanguage';
import { menuConfig } from '../config/menuConfig';
import { MenuItem, MenuConfig } from '../types/menu';
import { 
  getAncestorIds, 
  isDescendant,
  routeToMenuId 
} from '../utils/menuUtils';
import * as Icons from 'lucide-react';

interface HierarchicalSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const HierarchicalSidebar = ({ isOpen, onClose }: HierarchicalSidebarProps) => {
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  // Update active menu and expanded items based on current route
  useEffect(() => {
    const menuId = routeToMenuId(location.pathname);
    setActiveMenuId(menuId);
    
    // Auto-expand parent items
    const ancestors = getAncestorIds(menuId);
    setExpandedItems(prev => {
      const newExpanded = [...prev];
      ancestors.forEach(id => {
        if (!newExpanded.includes(id)) {
          newExpanded.push(id);
        }
      });
      return newExpanded;
    });
  }, [location.pathname]);

  const toggleExpanded = (itemId: string) => {
    setExpandedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const getIcon = (iconName?: string) => {
    if (!iconName) return null;
    const IconComponent = Icons[iconName as keyof typeof Icons] as React.FC<{ className?: string }> | undefined;
    return IconComponent ? <IconComponent className="icon-sm" /> : null;
  };

  const renderMenuItem = (item: MenuItem, depth = 0) => {
    const hasChildren = item.children && Object.keys(item.children).length > 0;
    const isExpanded = expandedItems.includes(item.id);
    const isActive = activeMenuId === item.id || (activeMenuId && isDescendant(activeMenuId, item.id));
    
    const paddingClass = depth === 0 
      ? (isRTL ? 'pr-4' : 'pl-4') 
      : (isRTL ? `pr-${4 + depth * 4}` : `pl-${4 + depth * 4}`);

    return (
      <div key={item.id}>
        <button
          onClick={() => {
            if (hasChildren) {
              toggleExpanded(item.id);
            } else if (item.path) {
              navigate(item.path);
              onClose();
            }
          }}
          className={`
            w-full flex items-center gap-2 compact-nav-item transition-colors duration-200
            ${paddingClass}
            ${isRTL ? 'text-right' : 'text-left'}
            ${isActive 
              ? `bg-bg-accent text-text-accent ${isRTL ? 'border-l-2 border-border-accent' : 'border-r-2 border-border-accent'}` 
              : 'text-text-secondary hover:bg-bg-secondary hover:text-text-primary'
            }
            ${depth > 0 ? 'text-xs' : 'text-sm'}
            ${item.disabled ? 'opacity-50 cursor-not-allowed' : ''}
          `}
          disabled={item.disabled}
        >
          <span className={`flex-shrink-0 compact-nav-icon ${isActive ? 'text-text-accent' : 'text-text-tertiary'}`}>
            {getIcon(item.icon)}
          </span>
          <span className="flex-1 font-medium">
            {t(item.label)}
          </span>
          {item.badge && (
            <span className={`
              px-2 py-0.5 text-xs rounded-full
              ${item.badge.type === 'info' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : ''}
              ${item.badge.type === 'warning' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' : ''}
              ${item.badge.type === 'error' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' : ''}
              ${item.badge.type === 'success' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : ''}
            `}>
              {item.badge.text}
            </span>
          )}
          {hasChildren && (
            <span className={`flex-shrink-0 ${isActive ? 'text-text-accent' : 'text-text-tertiary'}`}>
              {isExpanded ? <ChevronDown className="icon-xs" /> : <ChevronRight className="icon-xs" />}
            </span>
          )}
        </button>
        
        {hasChildren && isExpanded && item.children && (
          <div className="bg-bg-secondary border-t border-border-primary">
            {Object.values(item.children).map(child => renderMenuItem(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  const renderMenuItems = (items: MenuConfig) => {
    return Object.values(items).map(item => renderMenuItem(item));
  };

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      <aside className={`
        fixed bg-bg-primary z-50 transition-transform duration-300 ease-in-out overflow-y-auto compact-sidebar
        ${isRTL ? 'right-0 border-l' : 'left-0 border-r'} border-border-primary bottom-0
        ${isOpen 
          ? 'translate-x-0' 
          : isRTL 
            ? 'translate-x-full' 
            : '-translate-x-full'
        }
        lg:translate-x-0 lg:relative lg:z-auto lg:top-0 lg:h-full lg:flex-shrink-0
      `}>
        <nav className="py-2">
          <div className="space-y-0.5">
            {/* Dashboard Button */}
            <div className="px-2 pb-2">
              <button
                onClick={() => {
                  navigate('/')
                  onClose()
                }}
                className={`
                  w-full flex items-center gap-3 py-3 px-4 transition-all duration-200
                  bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold
                  rounded-lg shadow-md hover:shadow-lg transform hover:scale-[1.02]
                  ${isRTL ? 'text-right flex-row-reverse' : 'text-left'}
                `}
              >
                <span className="flex-shrink-0">
                  <Icons.LayoutDashboard className="w-5 h-5" />
                </span>
                <span className="flex-1">{t('common.navigation.dashboard')}</span>
              </button>
            </div>
            
            {/* Menu Items */}
            {renderMenuItems(menuConfig)}
          </div>
        </nav>
      </aside>
    </>
  );
};

export default HierarchicalSidebar;
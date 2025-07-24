import { ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { menuConfig } from '../config/menuConfig';
import { buildMenuHierarchy, generateBreadcrumbs, routeToMenuId } from '../utils/menuUtils';
import { BreadcrumbItem } from '../types/menu';

const Breadcrumb = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const [breadcrumbs, setBreadcrumbs] = useState<BreadcrumbItem[]>([]);

  useEffect(() => {
    // Build menu hierarchy
    const hierarchy = buildMenuHierarchy(menuConfig);
    
    // Convert current route to menu ID
    const menuId = routeToMenuId(location.pathname);
    
    // Generate breadcrumbs
    const items = generateBreadcrumbs(menuId, hierarchy);
    setBreadcrumbs(items);
  }, [location.pathname]);

  if (breadcrumbs.length <= 1) {
    return null; // Don't show breadcrumbs for top-level pages
  }

  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex items-center space-x-2 text-sm">
        {breadcrumbs.map((item, index) => (
          <li key={item.id} className="flex items-center">
            {index > 0 && (
              <ChevronRight className="mx-2 h-4 w-4 text-text-tertiary" />
            )}
            {item.active ? (
              <span className="text-text-primary font-medium">
                {t(item.label)}
              </span>
            ) : (
              <Link
                to={item.path || '#'}
                className="text-text-secondary hover:text-text-primary transition-colors"
              >
                {t(item.label)}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
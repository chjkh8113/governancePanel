import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { getRedirectPath } from '../utils/routeCompatibility';

/**
 * Component to handle backward compatibility for old routes
 * Automatically redirects old routes to new hierarchical routes
 */
const RouteCompatibility = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const redirectPath = getRedirectPath(location.pathname);
    if (redirectPath) {
      // Replace current history entry to avoid back button issues
      navigate(redirectPath, { replace: true });
    }
  }, [location.pathname, navigate]);

  return null;
};

export default RouteCompatibility;
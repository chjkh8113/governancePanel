// CDN compatibility fix for React hooks
// This ensures React is properly initialized before any hooks are used

// Check if React is properly loaded
if (typeof window !== 'undefined') {
  // Force React to be available globally for CDN scenarios
  const checkReact = () => {
    if (!window.React && window.require) {
      try {
        window.React = window.require('react');
      } catch (e) {
        console.warn('React not available via require');
      }
    }
  };
  
  // Check immediately and after DOM ready
  checkReact();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', checkReact);
  }
}

// Export a dummy value to make this a module
export {};
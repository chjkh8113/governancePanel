/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enable class-based dark mode
  theme: {
    extend: {
      // RTL support utilities
      spacing: {
        'safe-left': 'env(safe-area-inset-left)',
        'safe-right': 'env(safe-area-inset-right)',
      },
      // Font families
      fontFamily: {
        'iran-sans': ['IRANSans', 'Tahoma', 'Arial Unicode MS', 'Arial', 'sans-serif'],
        'inter': ['Inter', 'system-ui', 'Avenir', 'Helvetica', 'Arial', 'sans-serif'],
      },
      // Semantic color system using CSS variables
      colors: {
        // Background colors
        'bg-primary': 'rgb(var(--color-bg-primary) / <alpha-value>)',
        'bg-secondary': 'rgb(var(--color-bg-secondary) / <alpha-value>)',
        'bg-tertiary': 'rgb(var(--color-bg-tertiary) / <alpha-value>)',
        'bg-accent': 'rgb(var(--color-bg-accent) / <alpha-value>)',
        'bg-accent-hover': 'rgb(var(--color-bg-accent-hover) / <alpha-value>)',
        
        // Text colors
        'text-primary': 'rgb(var(--color-text-primary) / <alpha-value>)',
        'text-secondary': 'rgb(var(--color-text-secondary) / <alpha-value>)',
        'text-tertiary': 'rgb(var(--color-text-tertiary) / <alpha-value>)',
        'text-accent': 'rgb(var(--color-text-accent) / <alpha-value>)',
        'text-accent-hover': 'rgb(var(--color-text-accent-hover) / <alpha-value>)',
        
        // Border colors
        'border-primary': 'rgb(var(--color-border-primary) / <alpha-value>)',
        'border-secondary': 'rgb(var(--color-border-secondary) / <alpha-value>)',
        'border-accent': 'rgb(var(--color-border-accent) / <alpha-value>)',
        
        // Interactive colors
        'interactive-primary': 'rgb(var(--color-interactive-primary) / <alpha-value>)',
        'interactive-hover': 'rgb(var(--color-interactive-hover) / <alpha-value>)',
        'interactive-focus': 'rgb(var(--color-interactive-focus) / <alpha-value>)',
        
        // Status colors
        'status-success': 'rgb(var(--color-success) / <alpha-value>)',
        'status-warning': 'rgb(var(--color-warning) / <alpha-value>)',
        'status-error': 'rgb(var(--color-error) / <alpha-value>)',
      },
    },
  },
  plugins: [
    // Add RTL support
    function({ addUtilities }) {
      addUtilities({
        '.rtl': {
          direction: 'rtl',
        },
        '.ltr': {
          direction: 'ltr',
        },
      });
    },
  ],
}
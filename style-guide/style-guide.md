# Style Guide

## Design Philosophy

### Core Principles
- **Minimalism First**: Remove everything that doesn't add value
- **Progressive Disclosure**: Show complexity only when needed
- **Motion with Purpose**: Every animation should enhance understanding
- **Accessibility by Default**: WCAG 2.1 AA compliance minimum

## Color System

### Design Tokens
```css
/* Primary Palette */
--color-primary-50: #f0f9ff;
--color-primary-500: #3b82f6;
--color-primary-900: #1e3a8a;

/* Semantic Colors */
--color-success: #10b981;
--color-warning: #f59e0b;
--color-danger: #ef4444;
--color-info: #3b82f6;

/* Neutral Scale */
--color-neutral-0: #ffffff;
--color-neutral-50: #fafafa;
--color-neutral-100: #f4f4f5;
--color-neutral-900: #18181b;
--color-neutral-950: #09090b;
```

### Dark Mode
- Use CSS custom properties for seamless theme switching
- Maintain 4.5:1 contrast ratio for text
- Avoid pure black (#000) - use #09090b for better readability

## Typography

### Font Stack
```css
--font-sans: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
--font-mono: "SF Mono", "Monaco", "Inconsolata", "Fira Code", monospace;
```

### Type Scale
```css
--text-xs: clamp(0.75rem, 0.7rem + 0.25vw, 0.813rem);
--text-sm: clamp(0.875rem, 0.8rem + 0.375vw, 0.938rem);
--text-base: clamp(1rem, 0.9rem + 0.5vw, 1.125rem);
--text-lg: clamp(1.125rem, 1rem + 0.625vw, 1.25rem);
--text-xl: clamp(1.25rem, 1.1rem + 0.75vw, 1.5rem);
--text-2xl: clamp(1.5rem, 1.3rem + 1vw, 1.875rem);
--text-3xl: clamp(1.875rem, 1.6rem + 1.375vw, 2.25rem);
--text-4xl: clamp(2.25rem, 1.9rem + 1.75vw, 3rem);
```

## Spacing System

### Base Unit
Use 4px as base unit with geometric progression:
```css
--space-1: 0.25rem;  /* 4px */
--space-2: 0.5rem;   /* 8px */
--space-3: 0.75rem;  /* 12px */
--space-4: 1rem;     /* 16px */
--space-6: 1.5rem;   /* 24px */
--space-8: 2rem;     /* 32px */
--space-12: 3rem;    /* 48px */
--space-16: 4rem;    /* 64px */
--space-24: 6rem;    /* 96px */
```

## Components

### Buttons
```css
/* Base Button */
.btn {
  font-weight: 500;
  border-radius: 0.5rem;
  transition: all 150ms cubic-bezier(0.4, 0, 0.2, 1);
  padding: 0.625rem 1.25rem;
  font-size: var(--text-sm);
}

/* Variants */
.btn-primary { /* Filled background */ }
.btn-secondary { /* Outlined */ }
.btn-ghost { /* No border, subtle hover */ }
.btn-link { /* Text only */ }
```

### Cards
```css
.card {
  background: var(--color-surface);
  border-radius: 0.75rem;
  box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1);
  padding: var(--space-6);
}

/* Elevated variant */
.card-elevated {
  box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1);
}
```

### Forms
- Input height: 40px (medium), 32px (small), 48px (large)
- Border radius: 0.375rem
- Focus ring: 2px offset, primary color
- Error states: Red border with error message below

## Animation

### Timing Functions
```css
--ease-in: cubic-bezier(0.4, 0, 1, 1);
--ease-out: cubic-bezier(0, 0, 0.2, 1);
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
--ease-spring: cubic-bezier(0.175, 0.885, 0.32, 1.275);
```

### Durations
- Micro interactions: 150ms
- Small transitions: 200ms
- Medium transitions: 300ms
- Large transitions: 500ms
- Page transitions: 700ms

### Common Patterns
```css
/* Hover lift */
.hover-lift {
  transition: transform 200ms var(--ease-out);
}
.hover-lift:hover {
  transform: translateY(-2px);
}

/* Focus scale */
.focus-scale {
  transition: transform 150ms var(--ease-out);
}
.focus-scale:focus {
  transform: scale(1.02);
}
```

## Layout

### Grid System
Use CSS Grid with flexible columns:
```css
.grid {
  display: grid;
  gap: var(--space-6);
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
}
```

### Container Widths
```css
--container-xs: 20rem;    /* 320px */
--container-sm: 24rem;    /* 384px */
--container-md: 28rem;    /* 448px */
--container-lg: 32rem;    /* 512px */
--container-xl: 36rem;    /* 576px */
--container-2xl: 42rem;   /* 672px */
--container-3xl: 48rem;   /* 768px */
--container-4xl: 56rem;   /* 896px */
--container-5xl: 64rem;   /* 1024px */
--container-6xl: 72rem;   /* 1152px */
--container-7xl: 80rem;   /* 1280px */
```

## Icons

### Size Standards
- xs: 12px
- sm: 16px
- base: 20px
- lg: 24px
- xl: 32px

### Guidelines
- Use outline style for navigation
- Use filled style for emphasis
- Maintain 2px stroke width
- Include hover states with subtle rotation

## Responsive Design

### Breakpoints
```css
--screen-sm: 640px;
--screen-md: 768px;
--screen-lg: 1024px;
--screen-xl: 1280px;
--screen-2xl: 1536px;
```

### Mobile-First Approach
```css
/* Mobile default */
.element { 
  padding: var(--space-4); 
}

/* Tablet and up */
@media (min-width: 768px) {
  .element { 
    padding: var(--space-6); 
  }
}

/* Desktop and up */
@media (min-width: 1024px) {
  .element { 
    padding: var(--space-8); 
  }
}
```

## Accessibility

### Focus States
- Visible focus ring: 2px solid with 2px offset
- High contrast mode support
- Keyboard navigation indicators

### ARIA Patterns
- Use semantic HTML first
- Label all interactive elements
- Provide skip links
- Announce dynamic content changes

### Color Contrast
- Normal text: 4.5:1 minimum
- Large text: 3:1 minimum
- Interactive elements: 3:1 minimum
- Use tools like Stark or Able for testing

## Performance

### CSS Optimization
- Use CSS custom properties for theming
- Leverage CSS containment for complex layouts
- Implement critical CSS inlining
- Use `will-change` sparingly

### Image Guidelines
- Use WebP with JPEG fallback
- Implement lazy loading
- Provide 2x images for retina displays
- Use CSS sprites for small icons

## Code Style

### CSS Architecture
- Follow BEM methodology for components
- Use CSS Modules or styled-components for React
- Organize by feature, not file type
- Comment complex calculations

### Naming Conventions
```css
/* Components */
.card {}
.card__header {}
.card__body {}
.card--elevated {}

/* States */
.is-active {}
.is-disabled {}
.has-error {}

/* Utilities */
.u-text-center {}
.u-mt-4 {}
.u-visually-hidden {}
```

## Design Tokens

### Implementation
```javascript
// tokens.js
export const tokens = {
  colors: {
    primary: {
      50: '#f0f9ff',
      500: '#3b82f6',
      900: '#1e3a8a'
    }
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem'
  },
  radii: {
    sm: '0.25rem',
    md: '0.375rem',
    lg: '0.5rem',
    xl: '0.75rem',
    full: '9999px'
  }
};
```

## Version Control

### Semantic Versioning
- Major: Breaking changes
- Minor: New features
- Patch: Bug fixes

### Change Documentation
- Maintain CHANGELOG.md
- Document breaking changes
- Provide migration guides
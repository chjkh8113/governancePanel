# Z-Index System Documentation

## Overview

This document describes the z-index hierarchy system implemented to fix component overlap and positioning issues (#49).

## Z-Index Scale

The following CSS custom properties define our z-index scale:

```css
--z-base: 0;            /* Base level content */
--z-dropdown: 10;       /* Dropdowns and tooltips */
--z-sticky: 20;         /* Sticky elements */
--z-fixed: 30;          /* Fixed positioned elements */
--z-backdrop: 40;       /* Modal backdrops */
--z-modal: 50;          /* Modals and overlays */
--z-notification: 60;   /* Notifications and toasts */
--z-tooltip: 1000;      /* Tooltips (highest priority) */
```

## Usage

### CSS Classes

Use the provided utility classes:

```html
<div className="z-base">Base content</div>
<div className="z-dropdown">Dropdown menu</div>
<div className="z-tooltip">Tooltip content</div>
```

### Direct CSS Variables

```css
.custom-element {
  z-index: var(--z-modal);
}
```

## Component-Specific Implementations

### Header & Sidebar
- Header: `z-50` (Tailwind class) - equivalent to `--z-modal`
- Sidebar: `z-50` on mobile, `relative` on desktop
- Sidebar backdrop: `z-40` - equivalent to `--z-backdrop`

### Dropdowns
- LanguageSwitcher dropdown: `z-20` (Tailwind class)
- Dropdown backdrop: `z-10`

### Tooltips
- TrendHeatmap tooltips: `z-tooltip` (CSS variable)
- KPIGrid hover details: `z-dropdown`

### Status Indicators
- EmployeesList status dots: `z-base`

## Best Practices

1. **Always use the scale**: Don't use arbitrary z-index values
2. **Create stacking contexts**: Use `.stacking-context` class on parent containers
3. **Test overlap scenarios**: Verify tooltips, dropdowns, and modals don't conflict
4. **Document exceptions**: If you must deviate from the scale, document why

## Responsive Considerations

- Use responsive spacing utilities (e.g., `gap-2 md:gap-4`)
- Add `overflow-x-auto` for horizontal scrolling on mobile
- Use `line-clamp` utilities for text truncation
- Add `title` attributes for truncated content

## Utility Classes Added

- `.scrollbar-hide`: Hide scrollbar while maintaining scroll functionality
- `.line-clamp-1/2/3`: Truncate text to 1, 2, or 3 lines
- `.stacking-context`: Create a new stacking context

## Testing

When adding new components with positioning:

1. Test at mobile (320px), tablet (768px), and desktop (1280px) widths
2. Verify tooltips and dropdowns don't get cut off
3. Check RTL layout compatibility
4. Test with long content that might overflow
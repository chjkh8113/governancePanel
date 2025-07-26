# UX Rules & Principles

## Core Design Principles

### 1. Clarity Over Cleverness
**Rule**: Every interface element must have a clear, singular purpose.

✅ **Do**
```html
<button class="btn-primary">
  Save Changes
</button>
```

❌ **Don't**
```html
<button class="magical-action-trigger">
  <span class="cryptic-icon">💫</span>
</button>
```

### 2. Progressive Disclosure
**Rule**: Show only what's necessary at each step. Complexity should unfold gradually.

#### Implementation
```javascript
// Start simple
const BasicView = () => (
  <div>
    <h2>Sales Overview</h2>
    <MetricCard value="$125K" label="Total Sales" />
    <button onClick={showAdvanced}>View Details →</button>
  </div>
);

// Reveal complexity on demand
const AdvancedView = () => (
  <div>
    <BasicView />
    <SalesBreakdown />
    <TrendAnalysis />
    <ExportOptions />
  </div>
);
```

### 3. Consistency Is King
**Rule**: Similar actions should look and behave similarly throughout the application.

#### Design Tokens Enforcement
```css
/* Define once, use everywhere */
:root {
  --action-primary: #3b82f6;
  --action-danger: #ef4444;
  --action-success: #10b981;
  
  --radius-sm: 0.375rem;
  --radius-md: 0.5rem;
  --radius-lg: 0.75rem;
  
  --transition-fast: 150ms ease-out;
  --transition-base: 250ms ease-out;
}
```

### 4. Immediate Feedback
**Rule**: Every user action must provide instant visual, auditory, or haptic feedback.

#### Feedback Patterns
```javascript
// Visual feedback
const handleClick = async () => {
  setLoading(true);        // Immediate
  try {
    await saveData();      
    showSuccess();         // Success state
  } catch (error) {
    showError(error);      // Error state
  } finally {
    setLoading(false);     // Reset
  }
};

// Micro-interactions
.button:active {
  transform: scale(0.98);
}

.input:focus {
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}
```

### 5. Forgiveness & Recovery
**Rule**: Users will make mistakes. Design for easy recovery.

#### Implementation Examples
- **Undo Actions**: Provide 5-10 second undo window
- **Confirmation Dialogs**: For destructive actions only
- **Auto-save**: Preserve user input automatically
- **Validation**: Inline, friendly error messages

```javascript
// Undo pattern
const showUndoToast = (action, undoFn) => {
  toast(
    <div>
      {action}
      <button onClick={undoFn}>Undo</button>
    </div>,
    { duration: 8000 }
  );
};
```

## Visual Hierarchy

### 1. Size & Scale
**Rule**: Important elements should be visually larger or bolder.

```css
/* Typography scale */
.heading-1 { font-size: 2.5rem; font-weight: 700; }
.heading-2 { font-size: 2rem; font-weight: 600; }
.heading-3 { font-size: 1.5rem; font-weight: 600; }
.body { font-size: 1rem; font-weight: 400; }
.caption { font-size: 0.875rem; font-weight: 400; }
```

### 2. Color & Contrast
**Rule**: Use color purposefully to guide attention and convey meaning.

#### Color Usage Rules
- **Primary Action**: Brand color (blue)
- **Destructive Action**: Red/danger color
- **Success State**: Green
- **Warning State**: Amber/yellow
- **Neutral/Secondary**: Gray scale

### 3. Whitespace Is Not Empty Space
**Rule**: Strategic spacing improves readability and reduces cognitive load.

```css
/* Spacing rhythm */
.section { margin-bottom: 3rem; }
.subsection { margin-bottom: 2rem; }
.element-group { margin-bottom: 1rem; }
.element { margin-bottom: 0.5rem; }
```

### 4. Alignment Creates Order
**Rule**: Align elements to create invisible guidelines that organize content.

```css
/* Grid alignment */
.container {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 1.5rem;
  align-items: start;
}
```

## Interaction Design

### 1. Touch Target Size
**Rule**: Interactive elements must be at least 44x44px (iOS) or 48x48px (Android).

```css
.touch-target {
  min-width: 44px;
  min-height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Increase tap area without visual size */
.small-button::before {
  content: '';
  position: absolute;
  inset: -8px;
}
```

### 2. Response Time Expectations
**Rule**: Provide appropriate feedback based on operation duration.

| Duration | Feedback Type |
|----------|--------------|
| 0-100ms | No special feedback needed |
| 100ms-1s | Loading indicator |
| 1-10s | Progress bar with percentage |
| >10s | Time estimate + cancel option |

### 3. Gesture Conventions
**Rule**: Follow platform-specific gesture patterns.

#### Common Gestures
- **Swipe Right**: Go back (iOS)
- **Swipe Down**: Refresh content
- **Pinch**: Zoom in/out
- **Long Press**: Context menu
- **Double Tap**: Quick action

### 4. Animation Principles
**Rule**: Animation should feel natural and serve a purpose.

```css
/* Easing functions */
--ease-out: cubic-bezier(0, 0, 0.2, 1);
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
--ease-elastic: cubic-bezier(0.68, -0.55, 0.265, 1.55);

/* Duration based on distance */
.small-movement { transition-duration: 200ms; }
.medium-movement { transition-duration: 300ms; }
.large-movement { transition-duration: 500ms; }
```

## Content & Messaging

### 1. Clear Language
**Rule**: Write at an 8th-grade reading level. Avoid jargon.

✅ **Do**: "Save your changes"
❌ **Don't**: "Persist modifications to datastore"

### 2. Actionable Messages
**Rule**: Tell users what happened and what they can do next.

```javascript
// Good error message
const errorMessage = {
  title: "Unable to save changes",
  description: "Check your internet connection and try again.",
  action: { label: "Retry", onClick: retry }
};

// Bad error message
const badError = "Error: CONN_REFUSED_2001";
```

### 3. Positive Framing
**Rule**: Frame messages positively when possible.

✅ "2 items remaining"
❌ "8 items completed out of 10"

### 4. Context-Aware Help
**Rule**: Provide help where and when users need it.

```jsx
// Inline help
<Tooltip content="Your tax ID for business verification">
  <Label>
    EIN Number
    <HelpIcon size={16} />
  </Label>
</Tooltip>

// Progressive help
const HelpSystem = () => {
  const userLevel = getUserExperience();
  
  if (userLevel === 'beginner') {
    return <GuidedTour />;
  } else if (userLevel === 'intermediate') {
    return <TooltipHints />;
  }
  return null; // Expert users
};
```

## Accessibility Rules

### 1. Perceivable
**Rule**: Information must be presentable in ways users can perceive.

- **Color**: Never use color as the only indicator
- **Images**: Always provide alt text
- **Audio**: Provide captions/transcripts
- **Touch**: Supplement with visual feedback

### 2. Operable
**Rule**: Interface components must be operable by all users.

```html
<!-- Keyboard navigation -->
<nav role="navigation" aria-label="Main">
  <ul>
    <li><a href="#" tabindex="0">Home</a></li>
    <li><a href="#" tabindex="0">About</a></li>
  </ul>
</nav>

<!-- Skip links -->
<a href="#main" class="skip-link">Skip to main content</a>
```

### 3. Understandable
**Rule**: Information and UI operation must be understandable.

```jsx
// Clear labels and instructions
<FormField>
  <Label htmlFor="email">Email Address</Label>
  <Input 
    id="email"
    type="email"
    aria-describedby="email-help"
    required
  />
  <HelpText id="email-help">
    We'll never share your email
  </HelpText>
</FormField>
```

### 4. Robust
**Rule**: Content must be robust enough for various assistive technologies.

```html
<!-- Semantic HTML -->
<main>
  <article>
    <header>
      <h1>Page Title</h1>
    </header>
    <section aria-labelledby="section-title">
      <h2 id="section-title">Section Title</h2>
      <!-- Content -->
    </section>
  </article>
</main>
```

## Performance as UX

### 1. Perceived Performance
**Rule**: Make things feel faster than they are.

```javascript
// Optimistic updates
const updateItem = async (item) => {
  // Update UI immediately
  setItems(prev => prev.map(i => 
    i.id === item.id ? {...i, ...item} : i
  ));
  
  try {
    await api.updateItem(item);
  } catch (error) {
    // Revert on failure
    setItems(prev => /* restore */);
    showError(error);
  }
};
```

### 2. Loading States
**Rule**: Show meaningful loading states, not just spinners.

```jsx
// Skeleton screens
const ProductSkeleton = () => (
  <div className="animate-pulse">
    <div className="h-48 bg-gray-200 rounded" />
    <div className="h-4 bg-gray-200 rounded mt-2 w-3/4" />
    <div className="h-4 bg-gray-200 rounded mt-1 w-1/2" />
  </div>
);
```

### 3. Progressive Enhancement
**Rule**: Core functionality should work without JavaScript.

```html
<!-- Form works without JS -->
<form action="/search" method="GET">
  <input name="q" type="search" />
  <button type="submit">Search</button>
</form>

<script>
// Enhance with JS when available
form.addEventListener('submit', (e) => {
  e.preventDefault();
  // AJAX search
});
</script>
```

## Mobile-First Rules

### 1. Thumb-Friendly Design
**Rule**: Primary actions should be reachable with one thumb.

```css
/* Bottom navigation for mobile */
@media (max-width: 768px) {
  .primary-actions {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    padding-bottom: env(safe-area-inset-bottom);
  }
}
```

### 2. Responsive Typography
**Rule**: Text must be readable without zooming.

```css
/* Fluid typography */
body {
  font-size: clamp(1rem, 2vw, 1.125rem);
  line-height: 1.6;
}

/* Minimum font sizes */
p { font-size: max(16px, 1rem); }
small { font-size: max(14px, 0.875rem); }
```

### 3. Touch-Optimized Forms
**Rule**: Form inputs must be easy to tap and fill on mobile.

```html
<!-- Appropriate input types -->
<input type="email" autocomplete="email" />
<input type="tel" autocomplete="tel" />
<input type="date" />
<input type="number" pattern="[0-9]*" />
```

## Error Prevention

### 1. Constraints Over Corrections
**Rule**: Prevent errors instead of correcting them.

```javascript
// Prevent invalid input
<DatePicker
  minDate={today}
  maxDate={nextYear}
  disabledDates={holidays}
/>

// Format as you type
<MaskedInput
  mask="(999) 999-9999"
  placeholder="(555) 123-4567"
/>
```

### 2. Clear Affordances
**Rule**: Make it obvious what users can do.

```css
/* Visual affordances */
.clickable {
  cursor: pointer;
  user-select: none;
}

.draggable {
  cursor: grab;
}

.draggable:active {
  cursor: grabbing;
}

.disabled {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
}
```

### 3. Safe Defaults
**Rule**: Default selections should be safe and reversible.

```javascript
// Safe defaults
const Settings = {
  notifications: true,        // Opt-in by default
  autoSave: true,            // Prevent data loss
  publicProfile: false,      // Privacy by default
  deleteConfirmation: true   // Prevent accidents
};
```

## Testing & Validation

### 1. Real User Testing
**Rule**: Test with actual users, not just stakeholders.

#### Testing Checklist
- [ ] 5-second test: Is purpose clear?
- [ ] Task completion: Can users achieve goals?
- [ ] Error recovery: Can users fix mistakes?
- [ ] Accessibility: Works with screen readers?
- [ ] Performance: Fast on slow connections?

### 2. Data-Driven Decisions
**Rule**: Use analytics to validate design decisions.

```javascript
// Track meaningful interactions
analytics.track('Feature Used', {
  feature: 'Advanced Filter',
  filters_applied: 3,
  results_found: 47,
  time_to_complete: 12.5
});
```

### 3. Continuous Iteration
**Rule**: UX is never done. Continuously improve based on feedback.

```javascript
// A/B testing pattern
const FeatureFlag = ({ flag, children, fallback }) => {
  const variant = useFeatureFlag(flag);
  
  useEffect(() => {
    analytics.track('Experiment Viewed', {
      experiment: flag,
      variant: variant
    });
  }, [flag, variant]);
  
  return variant === 'enabled' ? children : fallback;
};
```
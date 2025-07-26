# UX Per Feature Guidelines

## Dashboard

### Overview Dashboard
**Purpose**: Provide at-a-glance insights and system health

#### Layout Structure
```
┌─────────────────────────────────────────────┐
│ Header: Welcome + Quick Actions             │
├─────────────┬───────────────┬───────────────┤
│ KPI Card 1  │   KPI Card 2  │   KPI Card 3  │
├─────────────┴───────────────┴───────────────┤
│          Main Visualization Area            │
├─────────────────────┬───────────────────────┤
│ Activity Feed       │ Quick Stats           │
└─────────────────────┴───────────────────────┘
```

#### Key Interactions
- **Progressive Disclosure**: Start with summary, drill down for details
- **Real-time Updates**: WebSocket for live data with subtle animations
- **Customization**: Drag-and-drop widget arrangement
- **Time Range**: Global filter affects all widgets simultaneously

#### Animation Guidelines
```css
/* Card entry animation */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.dashboard-card {
  animation: fadeInUp 0.5s ease-out;
  animation-delay: calc(var(--index) * 0.1s);
}
```

## Authentication

### Login Flow
**Goal**: Frictionless entry with security

#### Design Pattern
```
┌─────────────────────────────┐
│      Logo + Brand           │
│                             │
│  ┌───────────────────────┐  │
│  │ Email or Username     │  │
│  └───────────────────────┘  │
│                             │
│  ┌───────────────────────┐  │
│  │ Password              │  │
│  └───────────────────────┘  │
│                             │
│  [x] Remember me            │
│                             │
│  ┌───────────────────────┐  │
│  │    Continue →         │  │
│  └───────────────────────┘  │
│                             │
│  Forgot password? · Sign up │
└─────────────────────────────┘
```

#### Interaction Details
- **Auto-focus**: Email field on page load
- **Password Visibility**: Toggle with eye icon
- **Error Handling**: Inline validation with 300ms debounce
- **Loading State**: Button transforms to spinner
- **Success**: Smooth transition to dashboard

#### Accessibility
- Tab order: Email → Password → Remember → Submit
- Screen reader: Announce errors immediately
- Keyboard: Enter to submit from any field

### Multi-Factor Authentication
```
Step 1: Enter code
┌─────────────────────────────┐
│   Enter verification code   │
│                             │
│   ┌───┐ ┌───┐ ┌───┐ ┌───┐  │
│   │ · │ │ · │ │ · │ │ · │  │
│   └───┘ └───┘ └───┘ └───┘  │
│                             │
│   Didn't receive? Resend    │
└─────────────────────────────┘

Auto-advance on completion
```

## Data Tables

### Advanced Table Features
**Purpose**: Efficient data exploration and manipulation

#### Core Components
```
┌─────────────────────────────────────────────┐
│ Search [_____] │ Filters (3) │ + Add │ ⚙️   │
├─────────────────────────────────────────────┤
│ □ │ Name ↓ │ Status │ Date │ Actions        │
├───┼─────────┼────────┼──────┼───────────────┤
│ □ │ Item 1  │ Active │ Today│ ••• │         │
│ □ │ Item 2  │ Pending│ Yesterday│ ••• │      │
├─────────────────────────────────────────────┤
│ < 1 2 3 ... 10 > │ 20 per page │ 1-20 of 200│
└─────────────────────────────────────────────┘
```

#### Interaction Patterns
- **Sorting**: Click header to sort, shift+click for multi-sort
- **Filtering**: Faceted filters with count badges
- **Selection**: Checkbox with shift+click range selection
- **Bulk Actions**: Appear on selection with slide-in animation
- **Row Actions**: Three-dot menu or inline icons
- **Pagination**: Keyboard shortcuts (← →)

#### Loading States
```typescript
// Skeleton loading for better perceived performance
const TableSkeleton = () => (
  <div className="animate-pulse">
    {[...Array(5)].map((_, i) => (
      <div key={i} className="h-12 bg-gray-200 mb-2 rounded" />
    ))}
  </div>
);
```

## Forms

### Multi-Step Forms
**Pattern**: Wizard with progress indication

#### Layout
```
Progress: ━━━━━━━━━━────────── 60%

Step 3 of 5: Payment Details

┌─────────────────────────────┐
│ Card Number                 │
│ ┌─────────────────────────┐ │
│ │ •••• •••• •••• ____    │ │
│ └─────────────────────────┘ │
│                             │
│ Expiry          CVV         │
│ ┌──────────┐   ┌──────────┐│
│ │ MM / YY  │   │ •••      ││
│ └──────────┘   └──────────┘│
│                             │
│ ← Back      Continue →      │
└─────────────────────────────┘
```

#### Best Practices
- **Progress Persistence**: Save draft automatically
- **Validation**: On blur, not on type
- **Error Recovery**: Allow going back without data loss
- **Smart Defaults**: Pre-fill when possible
- **Mobile**: Full-width inputs, large touch targets

### Inline Editing
```javascript
// Double-click to edit pattern
const InlineEdit = ({ value, onSave }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempValue, setTempValue] = useState(value);

  if (isEditing) {
    return (
      <input
        value={tempValue}
        onChange={(e) => setTempValue(e.target.value)}
        onBlur={() => {
          onSave(tempValue);
          setIsEditing(false);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter') onSave(tempValue);
          if (e.key === 'Escape') setIsEditing(false);
        }}
        autoFocus
      />
    );
  }

  return (
    <span onDoubleClick={() => setIsEditing(true)}>
      {value}
    </span>
  );
};
```

## Navigation

### Sidebar Navigation
**Behavior**: Collapsible with memory

#### States
```
Expanded (default)          Collapsed
┌────────────────┐         ┌───┐
│ 🏠 Dashboard   │         │ 🏠│
│ 📊 Analytics   │         │ 📊│
│ 👥 Users       │   →     │ 👥│
│ ⚙️ Settings    │         │ ⚙️│
│                │         │   │
│ ← Collapse     │         │ → │
└────────────────┘         └───┘
```

#### Interaction Details
- **Hover**: Show tooltip on collapsed items
- **Active State**: Bold text + left border
- **Submenu**: Smooth accordion animation
- **Keyboard**: Arrow keys for navigation
- **Memory**: Remember collapsed state

### Breadcrumbs
```
Home > Users > John Doe > Edit Profile
                          ^^^^^^^^^^^^
                          Current page (not linked)
```

## Search

### Global Search
**Pattern**: Command palette (Cmd/Ctrl + K)

#### Interface
```
┌─────────────────────────────────────┐
│ 🔍 Search anything...               │
├─────────────────────────────────────┤
│ Recent                              │
│ └ Dashboard                         │
│ └ User: john@example.com           │
│                                     │
│ Actions                             │
│ └ Create new user          Ctrl+N   │
│ └ Export data              Ctrl+E   │
│                                     │
│ Help                                │
│ └ Keyboard shortcuts       ?        │
└─────────────────────────────────────┘
```

#### Features
- **Fuzzy Search**: Typo tolerance
- **Categories**: Group results by type
- **Preview**: Show context on hover
- **Navigation**: Arrow keys + Enter
- **Quick Actions**: Direct commands

## Notifications

### Toast Notifications
**Position**: Top-right with stacking

#### Types and Behaviors
```typescript
// Success - auto-dismiss after 5s
toast.success("Changes saved successfully", {
  duration: 5000,
  icon: "✓"
});

// Error - persistent until dismissed
toast.error("Failed to save changes", {
  duration: Infinity,
  action: {
    label: "Retry",
    onClick: () => retry()
  }
});

// Loading - updates to success/error
const toastId = toast.loading("Saving changes...");
// Later...
toast.success("Saved!", { id: toastId });
```

### In-App Notifications
```
┌─────────────────────────────┐
│ 🔔 Notifications (3 new)    │
├─────────────────────────────┤
│ ● New comment on your post  │
│   John Doe • 2 min ago      │
├─────────────────────────────┤
│ ○ System update completed   │
│   System • 1 hour ago       │
├─────────────────────────────┤
│ View all → Mark all read    │
└─────────────────────────────┘
```

## File Upload

### Drag & Drop Zone
```
┌─────────────────────────────────┐
│                                 │
│   📁 Drop files here or click   │
│      to browse                  │
│                                 │
│   Supports: PDF, DOC, XLSX      │
│   Max size: 10MB               │
└─────────────────────────────────┘

Dragging state:
┌─────────────────────────────────┐
│ ╔═══════════════════════════╗   │
│ ║   📥 Drop to upload       ║   │
│ ╚═══════════════════════════╝   │
└─────────────────────────────────┘
```

#### Upload Progress
```
file.pdf
████████████░░░░░░░░ 60% • 2.4MB/4MB
⏸️ Pause  ❌ Cancel

✅ document.xlsx • 1.2MB
❌ image.png • Failed (retry)
```

## Charts & Visualizations

### Interactive Charts
**Library**: Recharts/Visx with custom styling

#### Interaction Patterns
- **Hover**: Detailed tooltip with animation
- **Click**: Drill down to detailed view
- **Pan/Zoom**: For time series data
- **Export**: PNG/SVG download option
- **Responsive**: Maintain aspect ratio

```javascript
// Animated number transitions
const AnimatedMetric = ({ value }) => {
  const [displayValue, setDisplayValue] = useState(0);
  
  useEffect(() => {
    const duration = 1000;
    const start = Date.now();
    const from = displayValue;
    
    const timer = setInterval(() => {
      const progress = (Date.now() - start) / duration;
      if (progress >= 1) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(from + (value - from) * progress));
      }
    }, 16);
    
    return () => clearInterval(timer);
  }, [value]);
  
  return <span>{displayValue.toLocaleString()}</span>;
};
```

## Settings

### Preferences Panel
```
┌─────────────────────────────────────┐
│ Settings                        ✕   │
├─────────────────────────────────────┤
│ General │ Appearance │ Notifications│
├─────────────────────────────────────┤
│ Theme                               │
│ ○ Light  ● Dark  ○ System          │
│                                     │
│ Language                            │
│ [English (US)        ▼]             │
│                                     │
│ Date Format                         │
│ [MM/DD/YYYY          ▼]             │
│                                     │
│ ┌─────────────┐ ┌─────────────┐     │
│ │   Cancel    │ │ Save Changes│     │
│ └─────────────┘ └─────────────┘     │
└─────────────────────────────────────┘
```

#### Interaction Details
- **Instant Preview**: Show changes immediately
- **Revert Option**: Undo within 10 seconds
- **Validation**: Prevent invalid configurations
- **Categories**: Logical grouping with icons
- **Search**: Find specific settings quickly

## Mobile Responsive

### Touch Interactions
- **Swipe**: Navigate between screens
- **Pull to Refresh**: Update data
- **Long Press**: Show context menu
- **Pinch**: Zoom charts/images
- **Double Tap**: Quick actions

### Mobile Navigation
```
Bottom Tab Bar (iOS style)
┌─────────────────────────────┐
│        Main Content         │
│                             │
├─────┬─────┬─────┬─────┬────┤
│ 🏠  │ 📊  │ ➕  │ 🔔  │ 👤 │
│Home │Stats│ Add │Alert│ Me │
└─────┴─────┴─────┴─────┴────┘

Hamburger + Bottom Sheet (Android)
┌─────────────────────────────┐
│ ☰   App Name           🔍  │
├─────────────────────────────┤
│        Main Content         │
│                             │
│   [Swipe up for options]    │
└─────────────────────────────┘
```

## Accessibility Features

### Keyboard Navigation
```
Tab Order Example:
1. Skip to main content
2. Main navigation
3. Search bar
4. Primary action button
5. Content area
6. Secondary actions
7. Footer links
```

### Screen Reader Optimization
```html
<!-- Announce dynamic content -->
<div role="status" aria-live="polite" aria-atomic="true">
  <span className="sr-only">
    {loading ? 'Loading results...' : `${count} results found`}
  </span>
</div>

<!-- Descriptive labels -->
<button aria-label="Delete user John Doe">
  <TrashIcon />
</button>
```

### Focus Management
```javascript
// Focus trap for modals
const trapFocus = (element) => {
  const focusableElements = element.querySelectorAll(
    'a[href], button, textarea, input, select'
  );
  const firstFocusable = focusableElements[0];
  const lastFocusable = focusableElements[focusableElements.length - 1];

  element.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      if (e.shiftKey && document.activeElement === firstFocusable) {
        lastFocusable.focus();
        e.preventDefault();
      } else if (!e.shiftKey && document.activeElement === lastFocusable) {
        firstFocusable.focus();
        e.preventDefault();
      }
    }
  });
};
```
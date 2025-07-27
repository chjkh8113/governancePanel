# Homepage Wireframe

## Component Naming Convention
- **Format**: `SECTION-TYPE-NUMBER`
- **Examples**: `HEADER-NAV-1`, `MAIN-CARD-2`, `FOOTER-LINK-3`

## Homepage Layout

```
+-----------------------------------------------------------------------------------+
|                                    HEADER-1                                       |
| +-------------------------------------------------------------------------------+ |
| | HEADER-LOGO-1    HEADER-NAV-1                          HEADER-ACTIONS-1      | |
| | [Logo/Brand]     [Home] [Services] [Analytics] [About] [🔍] [🔔] [Profile]   | |
| +-------------------------------------------------------------------------------+ |
+-----------------------------------------------------------------------------------+
|                                                                                   |
|                                    HERO-1                                         |
| +-------------------------------------------------------------------------------+ |
| |                         HERO-TITLE-1                                          | |
| |                    "Governance Panel Dashboard"                               | |
| |                                                                              | |
| |                         HERO-SUBTITLE-1                                      | |
| |            "Comprehensive Business Intelligence & Analytics"                 | |
| |                                                                              | |
| |                         HERO-CTA-GROUP-1                                     | |
| |              [HERO-BTN-1: Get Started]  [HERO-BTN-2: Learn More]           | |
| +-------------------------------------------------------------------------------+ |
|                                                                                   |
+-----------------------------------------------------------------------------------+
|                                                                                   |
|                               STATS-SECTION-1                                     |
| +-------------------------------------------------------------------------------+ |
| | STATS-CARD-1          STATS-CARD-2          STATS-CARD-3          STATS-CARD-4| |
| | +--------------+     +--------------+     +--------------+     +--------------+| |
| | |   📊 95%     |     |   👥 1,234   |     |   📈 +23%    |     |   💰 $45.6M  || |
| | | System Health|     | Active Users |     | Growth Rate  |     | Revenue YTD  || |
| | +--------------+     +--------------+     +--------------+     +--------------+| |
| +-------------------------------------------------------------------------------+ |
|                                                                                   |
+-----------------------------------------------------------------------------------+
|                                                                                   |
|                              MAIN-CONTENT-1                                       |
| +------------------------------------------+------------------------------------+ |
| |              SIDEBAR-1                   |         DASHBOARD-AREA-1          | |
| | +--------------------------------------+ | +--------------------------------+ | |
| | | SIDEBAR-MENU-1                      | | |  DASHBOARD-TABS-1              | | |
| | | +----------------------------------+| | |  [Overview][Sales][Customers]  | | |
| | | | MENU-ITEM-1: 📊 Dashboard        || | +--------------------------------+ | |
| | | | MENU-ITEM-2: 📈 Analytics        || | |                                | | |
| | | | MENU-ITEM-3: 👥 Customers        || | |      CHART-CONTAINER-1         | | |
| | | | MENU-ITEM-4: 🛍️ Sales           || | | +----------------------------+ | | |
| | | | MENU-ITEM-5: 📦 Inventory        || | | |                            | | | |
| | | | MENU-ITEM-6: 💼 Services         || | | |    [Chart Visualization]   | | | |
| | | | MENU-ITEM-7: ⚙️ Settings         || | | |                            | | | |
| | | +----------------------------------+| | | +----------------------------+ | | |
| | |                                      | | |                                | | |
| | | SIDEBAR-FOOTER-1                    | | |      DATA-GRID-1               | | |
| | | +----------------------------------+| | | +----------------------------+ | | |
| | | | HELP-LINK-1: Help & Support      || | | | GRID-HEADER-1              | | | |
| | | | DOCS-LINK-1: Documentation       || | | | [ID][Name][Status][Action] | | | |
| | | +----------------------------------+| | | +----------------------------+ | | |
| | +--------------------------------------+ | | | GRID-ROW-1                 | | | |
| |                                          | | | GRID-ROW-2                 | | | |
| |                                          | | | GRID-ROW-3                 | | | |
| |                                          | | | [Load More...]              | | | |
| |                                          | | +----------------------------+ | | |
| |                                          | +--------------------------------+ | |
| +------------------------------------------+------------------------------------+ |
|                                                                                   |
+-----------------------------------------------------------------------------------+
|                                                                                   |
|                              FEATURES-SECTION-1                                   |
| +-------------------------------------------------------------------------------+ |
| |                          FEATURES-TITLE-1                                     | |
| |                          "Key Features"                                       | |
| |                                                                              | |
| | FEATURE-CARD-1            FEATURE-CARD-2            FEATURE-CARD-3           | |
| | +------------------+     +------------------+     +------------------+      | |
| | | FEATURE-ICON-1   |     | FEATURE-ICON-2   |     | FEATURE-ICON-3   |      | |
| | | 📊               |     | 🔐               |     | 🚀               |      | |
| | | FEATURE-TITLE-1  |     | FEATURE-TITLE-2  |     | FEATURE-TITLE-3  |      | |
| | | Real-time Data   |     | Secure Platform  |     | Fast Performance |      | |
| | | FEATURE-DESC-1   |     | FEATURE-DESC-2   |     | FEATURE-DESC-3   |      | |
| | | Monitor metrics  |     | Enterprise-grade |     | Optimized for    |      | |
| | | in real-time     |     | security         |     | speed            |      | |
| | +------------------+     +------------------+     +------------------+      | |
| +-------------------------------------------------------------------------------+ |
|                                                                                   |
+-----------------------------------------------------------------------------------+
|                                    FOOTER-1                                       |
| +-------------------------------------------------------------------------------+ |
| | FOOTER-LINKS-1                                          FOOTER-SOCIAL-1      | |
| | +----------------------------------+                    +------------------+ | |
| | | FOOTER-COL-1    FOOTER-COL-2    |                    | SOCIAL-ICON-1: 🐦| | |
| | | About Us        Privacy Policy   |                    | SOCIAL-ICON-2: 💼| | |
| | | Contact         Terms of Service |                    | SOCIAL-ICON-3: 📧| | |
| | | Careers         Cookie Policy    |                    +------------------+ | |
| | +----------------------------------+                                         | |
| |                                                                              | |
| |                          FOOTER-COPYRIGHT-1                                  | |
| |                    © 2024 Governance Panel. All rights reserved.            | |
| +-------------------------------------------------------------------------------+ |
+-----------------------------------------------------------------------------------+
```

## Component Reference Table

| Component ID | Type | Description | Interactive |
|--------------|------|-------------|-------------|
| **HEADER-1** | Section | Main header container | No |
| HEADER-LOGO-1 | Logo | Company logo/brand | Yes (clickable) |
| HEADER-NAV-1 | Navigation | Main navigation menu | Yes |
| HEADER-ACTIONS-1 | Actions | User actions (search, notifications, profile) | Yes |
| **HERO-1** | Section | Hero/banner section | No |
| HERO-TITLE-1 | Text | Main headline | No |
| HERO-SUBTITLE-1 | Text | Supporting headline | No |
| HERO-CTA-GROUP-1 | Container | Call-to-action button group | No |
| HERO-BTN-1 | Button | Primary CTA button | Yes |
| HERO-BTN-2 | Button | Secondary CTA button | Yes |
| **STATS-SECTION-1** | Section | Statistics overview section | No |
| STATS-CARD-1 to 4 | Card | Individual stat cards | No |
| **MAIN-CONTENT-1** | Section | Main content area | No |
| **SIDEBAR-1** | Container | Left sidebar | No |
| SIDEBAR-MENU-1 | Menu | Navigation menu in sidebar | No |
| MENU-ITEM-1 to 7 | Menu Item | Individual menu items | Yes |
| SIDEBAR-FOOTER-1 | Container | Sidebar footer section | No |
| HELP-LINK-1 | Link | Help & support link | Yes |
| DOCS-LINK-1 | Link | Documentation link | Yes |
| **DASHBOARD-AREA-1** | Container | Main dashboard content | No |
| DASHBOARD-TABS-1 | Tabs | Dashboard view tabs | Yes |
| CHART-CONTAINER-1 | Container | Chart visualization area | No |
| DATA-GRID-1 | Table | Data table/grid | No |
| GRID-HEADER-1 | Table Header | Table column headers | Yes (sortable) |
| GRID-ROW-1 to 3 | Table Row | Individual data rows | Yes |
| **FEATURES-SECTION-1** | Section | Features showcase section | No |
| FEATURES-TITLE-1 | Text | Section title | No |
| FEATURE-CARD-1 to 3 | Card | Individual feature cards | No |
| FEATURE-ICON-1 to 3 | Icon | Feature icons | No |
| FEATURE-TITLE-1 to 3 | Text | Feature titles | No |
| FEATURE-DESC-1 to 3 | Text | Feature descriptions | No |
| **FOOTER-1** | Section | Footer section | No |
| FOOTER-LINKS-1 | Container | Footer links container | No |
| FOOTER-COL-1 to 2 | Column | Footer link columns | No |
| FOOTER-SOCIAL-1 | Container | Social media links | No |
| SOCIAL-ICON-1 to 3 | Icon | Social media icons | Yes |
| FOOTER-COPYRIGHT-1 | Text | Copyright text | No |

## Usage Examples

When communicating with Claude Code CLI, you can reference components like:

1. **"Update the text in HERO-TITLE-1 to 'Enterprise Governance Solutions'"**
2. **"Change STATS-CARD-2 to show total revenue instead of active users"**
3. **"Add a new menu item after MENU-ITEM-7 in SIDEBAR-MENU-1"**
4. **"Modify HEADER-NAV-1 to include a 'Reports' link"**
5. **"Change the color scheme of FEATURE-CARD-1 to 3"**
6. **"Remove SOCIAL-ICON-3 from FOOTER-SOCIAL-1"**
7. **"Add pagination controls to DATA-GRID-1"**

## Notes

- Components marked as "Interactive: Yes" can receive user interactions (clicks, hovers, etc.)
- The wireframe uses ASCII art for universal compatibility
- Component IDs are designed to be unique and descriptive
- When multiple similar components exist (like STATS-CARD-1 to 4), they are numbered sequentially
- Nested components maintain their parent-child relationship through naming
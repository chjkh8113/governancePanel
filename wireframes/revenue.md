# Revenue Page Wireframe

## Component Naming Convention
- **Format**: `SECTION-TYPE-NUMBER`
- **Examples**: `HEADER-TITLE-1`, `REVENUE-CARD-2`, `CHART-LINE-1`

## Revenue Page Layout (Revenue Dashboard)

```
+-----------------------------------------------------------------------------------+
|                                    HEADER-1                                       |
| +-------------------------------------------------------------------------------+ |
| | BREADCRUMB-1                                           USER-MENU-1           | |
| | [خانه > درآمد ماهانه > تغییرات]                          [B2B SaaS مدیریت]     | |
| |                                                                              | |
| | PAGE-TITLE-1                              DATE-SELECTOR-1    FILTER-MENU-1   | |
| | "داشبورد درآمد کل"                          [تاریخ ماهانه]      [منوی اصلی ▼]    | |
| | "تحلیل جامع درآمد و نقاط انحطاط"                                              | |
| +-------------------------------------------------------------------------------+ |
+-----------------------------------------------------------------------------------+
|                                                                                   |
|                              REVENUE-STATS-ROW-1                                  |
| +-------------------------------------------------------------------------------+ |
| | REV-CARD-1        REV-CARD-2        REV-CARD-3        REV-CARD-4   REV-CARD-5| |
| | +------------+   +------------+   +------------+   +------------+ +----------+ | |
| | | نسبت به ماه |   | پیش‌بینی ماه |   | نرخ رویانه |   | حذف محقق شده| | درآمد از | | |
| | | 17,674     |   | 27,253,517 |   | 921,783   |   | 88.9%      | | ابتدای ماه|| |
| | | ریال       |   | 934 ریال    |   | 931 ریال   |   | ریال هدف   | | 34,888  || |
| | | درآمد هدف  |   |            |   | نسبت به هدف|   | ماهانه     | | 166,141 || |
| | |            |   |            |   | 12.5% ↑    |   | 17.64/0588225842%| | ریال || |
| | +------------+   +------------+   +------------+   +------------+ +----------+ | |
| |                                                                              | |
| | PROGRESS-BAR-1                                                              | |
| | [پیشرفت ماهانه ==========================================] 88.9%            | |
| +-------------------------------------------------------------------------------+ |
|                                                                                   |
| +------------------------------------------+------------------------------------+ |
| |         REVENUE-BREAKDOWN-1              |        REVENUE-TREND-1            | |
| | +--------------------------------------+ | +--------------------------------+ | |
| | | BREAKDOWN-TITLE-1: "تفکیک درآمد"      | | | TREND-TITLE-1: "تجمع درآمد"    | | |
| | |                                      | | |                                | | |
| | | DONUT-CHART-1                        | | | LINE-CHART-1                   | | |
| | | +----------------------------------+ | | | [Declining trend line chart]   | | |
| | | |        [Donut Chart]              | | | | Y-axis: 100-600              | | |
| | | |    16.5 میلیارد ریال              | | | | X-axis: Timeline             | | |
| | | |         8.7%                      | | | |                               | | |
| | | +----------------------------------+ | | +--------------------------------+ | |
| | |                                      | | |                                | | |
| | | LEGEND-LIST-1                        | | | EXPORT-LINK-1                  | | |
| | | • اشتراک‌های تکرار شونده: 16.5 میلیارد | | | 📊 992.5 میلیون ریال جاری     | | |
| | | • پرداخت‌های یکباره: 5.1 میلیارد     | | | [صادر کردن]                    | | |
| | | • ارتقا/افزودنی‌ها: 3.5 میلیارد       | | |                                | | |
| | | • خدمات حرفه‌ای: 1.3 میلیارد         | | |                                | | |
| | |                                      | | |                                | | |
| | | TOTAL-DISPLAY-1                      | | |                                | | |
| | | جمع کل: 26.9 میلیارد ریال            | | |                                | | |
| | +--------------------------------------+ | +--------------------------------+ | |
| +------------------------------------------+------------------------------------+ |
|                                                                                   |
|                          COMPARATIVE-ANALYSIS-SECTION-1                           |
| +-------------------------------------------------------------------------------+ |
| | SECTION-TITLE-1: "تحلیل عملکرد مقایسه‌ای"                                      | |
| |                                                                              | |
| | COMPARISON-GRID-1                                                            | |
| | +---------------------+ +---------------------+ +---------------------+      | |
| | | COMP-BOX-1          | | COMP-BOX-2          | | COMP-BOX-3          |      | |
| | | monthToDate         | | weekOverWeek        | | Growth Indicators   |      | |
| | | 26.9 میلیارد ریال    | | 6.2 میلیارد ریال     | | کارایی وصول:        |      | |
| | | vs                  | | vs                  | | 94.5%              |      | |
| | | 21.4 میلیارد ریال    | | 5.9 میلیارد ریال     | | رشد تعداد وصول:     |      | |
| | | 17.1% ↑            | | 4.1% ↑             | | 2.3% ↑             |      | |
| | +---------------------+ +---------------------+ +---------------------+      | |
| | | COMP-BOX-4          | | COMP-BOX-5          |                            | |
| | | yearOverYear        | | quarterProgress     |                            | |
| | | 26.9 میلیارد ریال    | | 69.7 میلیارد ریال    |                            | |
| | | vs                  | | vs                  |                            | |
| | | 19.1 میلیارد ریال    | | 61.3 میلیارد ریال    |                            | |
| | | 38.7% ↑            | | 13.6% ↑            |                            | |
| | +---------------------+ +---------------------+                            | |
| +-------------------------------------------------------------------------------+ |
|                                                                                   |
|                              METRICS-BOTTOM-ROW-1                                 |
| +-------------------------------------------------------------------------------+ |
| | METRIC-BOX-1                          CURRENCY-SELECTOR-1                    | |
| | +----------------------------------+ +------------------------------------+ | |
| | | QUARTERLY-CHART-1                | | تفکیک ارز:                          | | |
| | | [Bar Chart Q1-Q4]                | | IRR ████████████                   | | |
| | | میلیارد 25                        | | USD ██                             | | |
| | | میلیارد 20                        | | EUR █                              | | |
| | | میلیارد 15                        | |                                    | | |
| | | میلیارد 10                        | | تاثیر بازپرداخت‌ها: 2.1%            | | |
| | | میلیارد 5                         | |                                    | | |
| | +----------------------------------+ +------------------------------------+ | |
| |                                                                              | |
| | INSIGHTS-ROW-1                                                               | |
| | +---------------------------------------------------------------+            | |
| | | revenue.comparative.insights 💡                               |            | |
| | | revenue.comparative.bestPerforming: +38.2% 🚀                 |            | |
| | | revenue.comparative.strongYearGrowth: +38.7% 📈               |            | |
| | | revenue.comparative.overallTrend: 4 revenue.comparative.outOf|            | |
| | | 4 revenue.comparative.periodsPositive                        |            | |
| | +---------------------------------------------------------------+            | |
| +-------------------------------------------------------------------------------+ |
+-----------------------------------------------------------------------------------+
|                              SIDEBAR-MENU-1                                       |
| +-------------------------------------------------------------------------------+ |
| | [List of menu items - partially visible in Persian]                          | |
| +-------------------------------------------------------------------------------+ |
+-----------------------------------------------------------------------------------+
```

## Component Reference Table

| Component ID | Type | Description | Interactive |
|--------------|------|-------------|-------------|
| **HEADER-1** | Section | Page header with navigation and filters | No |
| BREADCRUMB-1 | Navigation | Breadcrumb navigation | Yes |
| USER-MENU-1 | Menu | User account/system menu | Yes |
| PAGE-TITLE-1 | Text | Page title and subtitle | No |
| DATE-SELECTOR-1 | Selector | Date range selector | Yes |
| FILTER-MENU-1 | Dropdown | Main filter menu | Yes |
| **REVENUE-STATS-ROW-1** | Container | Top revenue statistics cards | No |
| REV-CARD-1 | Card | Monthly comparison (17,674) | No |
| REV-CARD-2 | Card | Monthly forecast (27,253,517) | No |
| REV-CARD-3 | Card | Daily rate (921,783) | No |
| REV-CARD-4 | Card | Achievement rate (88.9%) | No |
| REV-CARD-5 | Card | Year-to-date revenue (34,888,166) | No |
| PROGRESS-BAR-1 | Progress | Monthly progress indicator | No |
| **REVENUE-BREAKDOWN-1** | Container | Revenue breakdown section | No |
| BREAKDOWN-TITLE-1 | Text | "تفکیک درآمد" title | No |
| DONUT-CHART-1 | Chart | Revenue breakdown donut chart | No |
| LEGEND-LIST-1 | List | Revenue categories legend | No |
| TOTAL-DISPLAY-1 | Display | Total revenue display | No |
| **REVENUE-TREND-1** | Container | Revenue trend section | No |
| TREND-TITLE-1 | Text | "تجمع درآمد روزانه" title | No |
| LINE-CHART-1 | Chart | Declining trend line chart | No |
| EXPORT-LINK-1 | Link | Export data link | Yes |
| **COMPARATIVE-ANALYSIS-SECTION-1** | Container | Comparative analysis section | No |
| SECTION-TITLE-1 | Text | Section title | No |
| COMPARISON-GRID-1 | Grid | Comparison metrics grid | No |
| COMP-BOX-1 | Box | Month-to-date comparison | No |
| COMP-BOX-2 | Box | Week-over-week comparison | No |
| COMP-BOX-3 | Box | Growth indicators | No |
| COMP-BOX-4 | Box | Year-over-year comparison | No |
| COMP-BOX-5 | Box | Quarter progress | No |
| **METRICS-BOTTOM-ROW-1** | Container | Bottom metrics row | No |
| METRIC-BOX-1 | Container | Quarterly chart container | No |
| QUARTERLY-CHART-1 | Chart | Quarterly bar chart | No |
| CURRENCY-SELECTOR-1 | Selector | Currency breakdown selector | No |
| INSIGHTS-ROW-1 | Container | Revenue insights messages | No |
| **SIDEBAR-MENU-1** | Navigation | Right sidebar navigation menu | Yes |

## Usage Examples

When communicating with Claude Code CLI, you can reference components like:

1. **"Update REV-CARD-1 to show 20,000 ریال"**
2. **"Change the achievement rate in REV-CARD-4 to 92%"**
3. **"Update DONUT-CHART-1 with new revenue breakdown"**
4. **"Change LINE-CHART-1 to show upward trend"**
5. **"Update COMP-BOX-1 month-to-date value to 30 billion"**
6. **"Modify PROGRESS-BAR-1 to show 95% completion"**
7. **"Change REV-CARD-5 year-to-date to 40 million"**
8. **"Update QUARTERLY-CHART-1 with Q4 data"**
9. **"Add new comparison metric to COMP-BOX-3"**
10. **"Change currency breakdown in CURRENCY-SELECTOR-1"**

## Notes

- This page provides comprehensive revenue analytics and tracking
- Interface is in Persian/Farsi with RTL layout
- Multiple time period comparisons: daily, weekly, monthly, quarterly, yearly
- Revenue breakdown shows different revenue streams (subscriptions, one-time, upgrades, services)
- Trend analysis shows declining pattern in the line chart
- Progress bar indicates 88.9% of monthly goal achieved
- Currency breakdown shows IRR as primary currency with small USD/EUR portions
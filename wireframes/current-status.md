# Current Status Page Wireframe

## Component Naming Convention
- **Format**: `SECTION-TYPE-NUMBER`
- **Examples**: `HEADER-TITLE-1`, `STATUS-BAR-2`, `METRIC-CARD-3`

## Current Status Page Layout (B2B SaaS Current Status)

```
+-----------------------------------------------------------------------------------+
|                                    HEADER-1                                       |
| +-------------------------------------------------------------------------------+ |
| | BREADCRUMB-1                                    USER-INFO-1                  | |
| | [Home > وضعیت فعلی]                           [سجاد متین]                    | |
| |                                                                              | |
| | PAGE-TITLE-1                                   ACTION-BUTTONS-1             | |
| | "وضعیت فعلی گزارش‌های تازیخی"                   [چاپ][دانلود]                 | |
| | "جدیدترین وضعیت و عملکرد سیستم..."                                           | |
| +-------------------------------------------------------------------------------+ |
+-----------------------------------------------------------------------------------+
|                                                                                   |
|                              STATUS-OVERVIEW-SECTION-1                            |
| +-------------------------------------------------------------------------------+ |
| |                          SCORE-CIRCLE-1                                       | |
| |                         +---------------+                                     | |
| |                         |      85       |                                     | |
| |                         |   امتیاز      |                                     | |
| |                         +---------------+                                     | |
| |                                                                              | |
| | STATUS-TABLE-1                                                              | |
| | +---------------------------------------------------------------+            | |
| | | مقدار فعلی   | پیشرفت                           | وضعیت    |            | |
| | +---------------------------------------------------------------+            | |
| | | 2.1%        | ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ 32%         | ارتباط   |            | |
| | | 0.2%        | ▓▓▓▓▓▓▓▓▓▓▓▓ 15%                | منطقیت فعال|            | |
| | | 3.9%        | ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ 27%            | پایداری منابع|           | |
| | | 0.8%        | ▓▓▓▓▓▓▓ 8%                       | تاثیرجات زیرساخت|        | |
| | +---------------------------------------------------------------+            | |
| +-------------------------------------------------------------------------------+ |
|                                                                                   |
|                            METRICS-GRID-SECTION-1                                 |
| +-------------------------------------------------------------------------------+ |
| |                        "شاخص‌های کلیدی عملکرد"                                  | |
| | METRIC-ROW-1                                                                  | |
| | +---------------------+ +---------------------+ +---------------------+      | |
| | | METRIC-CARD-1       | | METRIC-CARD-2       | | METRIC-CARD-3       |      | |
| | | 3,246              | | 1,847              | | 1.75 میلیون ریال    |      | |
| | | [Graph visual]      | | [Graph visual]      | | [Graph visual]      |      | |
| | | بازدیدها            | | بازدیدها            | | درآمد               |      | |
| | | +2.5%              | | +3.5%              | | +12.0%             |      | |
| | +---------------------+ +---------------------+ +---------------------+      | |
| |                                                                              | |
| | METRIC-ROW-2                                                                  | |
| | +---------------------+ +---------------------+ +---------------------+      | |
| | | METRIC-CARD-4       | | METRIC-CARD-5       | | METRIC-CARD-6       |      | |
| | | 3.7%               | | 42                 | | 74.5%              |      | |
| | | [Graph visual]      | | [Graph visual]      | | [Graph visual]      |      | |
| | | نرخ تبدیل           | | تعداد جلسات         | | نرخ رضایت           |      | |
| | | +0.1%              | | +5.0%              | | +2.8%              |      | |
| | +---------------------+ +---------------------+ +---------------------+      | |
| |                                                                              | |
| | SUMMARY-STATS-1                                                             | |
| | +---------------------+ +---------------------+ +---------------------+      | |
| | | STAT-BOX-1         | | STAT-BOX-2         | | STAT-BOX-3         |      | |
| | | 91%                | | 5                  | | 3                  |      | |
| | | رضایت کلی          | | هشدار فعال         | | خطای بحرانی        |      | |
| | +---------------------+ +---------------------+ +---------------------+      | |
| +-------------------------------------------------------------------------------+ |
|                                                                                   |
|                              DETAILS-SECTION-1                                    |
| +-------------------------------------------------------------------------------+ |
| | TABS-NAV-1                                                                   | |
| | [جزئیات فنی] [نمودار] [پیش‌بینی] [درآمد]                                      | |
| |                                                                              | |
| | TAB-CONTENT-1                                                                | |
| | +---------------------------------------------------------------+            | |
| | | DETAIL-BOX-1                                                  |            | |
| | | عملکرد سرور:                                                  |            | |
| | | • استفاده از CPU در سطح 65% در یک ماه                          |            | |
| | | • مصرف حافظه 3.7 گیگابایت از 8                                |            | |
| | | [Additional technical details in Persian...]                   |            | |
| | +---------------------------------------------------------------+            | |
| |                                                                              | |
| | CHARTS-GRID-1                                                                | |
| | +---------------------+ +---------------------+                              | |
| | | CHART-BOX-1        | | CHART-BOX-2        |                              | |
| | | [Bar Chart]        | | [Bar Chart]        |                              | |
| | | تعداد کاربران       | | تعداد تراکنش       |                              | |
| | | بر اساس ماه        | | 20k سقف           |                              | |
| | +---------------------+ +---------------------+                              | |
| |                                                                              | |
| | PERFORMANCE-SECTION-1                                                        | |
| | +---------------------------------------------------------------+            | |
| | | PERF-METRIC-1      | PERF-METRIC-2      | PERF-METRIC-3     |            | |
| | | 🔵 سریع‌ترین وب   | 🟢 بهینه CPU        | 🟡 نمره کل (B)     |            | |
| | +---------------------------------------------------------------+            | |
| |                                                                              | |
| | HEATMAP-SECTION-1                                                           | |
| | "فعالیت‌های کاربری"                                                         | |
| | [Activity Heatmap Grid - 7 days x 24 hours]                                | |
| | [Blue gradient showing activity levels]                                     | |
| | شنبه - جمعه ▶                                                               | |
| +-------------------------------------------------------------------------------+ |
+-----------------------------------------------------------------------------------+
```

## Component Reference Table

| Component ID | Type | Description | Interactive |
|--------------|------|-------------|-------------|
| **HEADER-1** | Section | Page header with navigation and actions | No |
| BREADCRUMB-1 | Navigation | Breadcrumb navigation (Home > وضعیت فعلی) | Yes |
| USER-INFO-1 | Text | Logged-in user name (سجاد متین) | No |
| PAGE-TITLE-1 | Text | Page title and description | No |
| ACTION-BUTTONS-1 | Actions | Print and download buttons | Yes |
| **STATUS-OVERVIEW-SECTION-1** | Container | Main status overview section | No |
| SCORE-CIRCLE-1 | Visual | Circular score display (85) | No |
| STATUS-TABLE-1 | Table | Status progress bars table | No |
| **METRICS-GRID-SECTION-1** | Container | Key performance metrics section | No |
| METRIC-CARD-1 to 6 | Card | Individual metric cards with graphs | No |
| METRIC-ROW-1 | Container | First row of metric cards | No |
| METRIC-ROW-2 | Container | Second row of metric cards | No |
| SUMMARY-STATS-1 | Container | Summary statistics boxes | No |
| STAT-BOX-1 to 3 | Box | Individual stat boxes | No |
| **DETAILS-SECTION-1** | Container | Detailed information section | No |
| TABS-NAV-1 | Navigation | Tab navigation (جزئیات فنی, نمودار, etc.) | Yes |
| TAB-CONTENT-1 | Container | Active tab content area | No |
| DETAIL-BOX-1 | Text Box | Technical details text | No |
| CHARTS-GRID-1 | Container | Charts container | No |
| CHART-BOX-1 | Chart | User count bar chart | No |
| CHART-BOX-2 | Chart | Transaction count bar chart | No |
| PERFORMANCE-SECTION-1 | Container | Performance metrics section | No |
| PERF-METRIC-1 to 3 | Metric | Performance indicator badges | No |
| HEATMAP-SECTION-1 | Visual | Activity heatmap grid | No |

## Usage Examples

When communicating with Claude Code CLI, you can reference components like:

1. **"Update SCORE-CIRCLE-1 to show 92 instead of 85"**
2. **"Change METRIC-CARD-1 value to 4,500"**
3. **"Update the progress bar in STATUS-TABLE-1 for ارتباط to 45%"**
4. **"Add a new metric card after METRIC-CARD-6"**
5. **"Change STAT-BOX-2 (هشدار فعال) from 5 to 3"**
6. **"Update CHART-BOX-1 with new monthly data"**
7. **"Change PERF-METRIC-3 score from B to A"**
8. **"Add more rows to the heatmap in HEATMAP-SECTION-1"**
9. **"Translate TABS-NAV-1 items to English"**
10. **"Change the color of progress bars in STATUS-TABLE-1"**

## Notes

- This page shows system status and performance metrics
- Interface is in Persian/Farsi with RTL layout
- Progress bars use color coding (green for good performance)
- The circular score (85) is prominently displayed
- Multiple visualization types: progress bars, line graphs, bar charts, heatmap
- Tab navigation allows switching between different detail views
- Performance badges use emoji indicators (🔵 🟢 🟡)
# Homepage Wireframe - Actual Current Layout

## Component Naming Convention
- **Format**: `SECTION-TYPE-NUMBER`
- **Examples**: `HEADER-NAV-1`, `STATS-CARD-2`, `CHART-LINE-1`

## Current Homepage Layout (B2B SaaS Dashboard)

```
+-----------------------------------------------------------------------------------+
|                                   HEADER-1                                        |
| +-------------------------------------------------------------------------------+ |
| | HEADER-STATUS-1      HEADER-TITLE-1              HEADER-NAV-1               | |
| | [🔴 Offline]    "B2B SaaS مدیریت"          [متن آنلاین][زیرساخت و سخت‌افزار] | |
| |                 "مدیریت جامع فرآیندهای..."      [امنیت و دسترسی][مدیریت]    | |
| |                                                  [مدیریت بازیرم][قیمت های]    | |
| |                                                  [گزارش‌ها][پشتیبانی و تیکت‌ها]| |
| |                                                  [تنظیمات]                    | |
| +-------------------------------------------------------------------------------+ |
+-----------------------------------------------------------------------------------+
|                                                                                   |
|                                MAIN-CONTENT-1                                     |
| +-------------------------------------------------------------------------------+ |
| |                              STATS-ROW-1                                      | |
| | +------------------+  +------------------+  +------------------+             | |
| | | STATS-CARD-1     |  | STATS-CARD-2     |  | STATS-CARD-3     |             | |
| | | نمای کلی وظایف   |  | لیست ترایند اقدام  |  | نقشه موقعیت وظایف |             | |
| | | ✅ 31           |  | 🔥 12            |  | 📍 [Map Visual]  |             | |
| | | در حال انجام     |  | برنامه‌ریزی شده    |  |                  |             | |
| | | [Progress Bar]  |  | برای هفته آینده   |  |                  |             | |
| | +------------------+  +------------------+  +------------------+             | |
| |                                                                              | |
| | +------------------+  +------------------+                                  | |
| | | STATS-CARD-4     |  | STATS-CARD-5     |                                  | |
| | | ✅ آینده 24      |  | 🔴 آینده 12      |                                  | |
| | | برنامه‌ریزی شده  |  | برنامه‌ریزی شده   |                                  | |
| | | برای هفته آینده  |  | آینده            |                                  | |
| | +------------------+  +------------------+                                  | |
| |                                                                              | |
| | PROGRESS-BAR-1                                                              | |
| | [نمای کلی وظایف ==================== 57%]                                   | |
| | مشاهده جزئیات                                                               | |
| +-------------------------------------------------------------------------------+ |
|                                                                                   |
| +------------------------------------------+------------------------------------+ |
| |           INFO-SECTION-1                 |         METRICS-SECTION-1         | |
| | +--------------------------------------+ | +--------------------------------+ | |
| | | INFO-CARD-1                          | | | METRIC-CARD-1                  | | |
| | | Server: [Jane Doe] 🔴               | | | 🚀 منطقه آمایی                  | | |
| | | Billing: [Jane Smith] ⏰             | | | کالیفرنیا                       | | |
| | | Security: [Mike Johnson] ✅          | | | 8 وظیفه                        | | |
| | | [ID Numbers and timestamps]         | | +--------------------------------+ | |
| | +--------------------------------------+ | | METRIC-CARD-2                  | | |
| |                                          | | 🔄 مرکز داده                    | | |
| | INFO-CARD-2                              | | لندن                           | | |
| | | بررسی گزارش انطباق                      | | 15 وظیفه                       | | |
| | | مشاهده مزایا                           | | +--------------------------------+ | |
| | +--------------------------------------+ | | METRIC-CARD-3                  | | |
| |                                          | | 📊 توکیو                        | | |
| +------------------------------------------+ | 6 وظیفه                        | | |
|                                              +--------------------------------+ |
| +-------------------------------------------------------------------------------+ |
|                                                                                   |
|                           SECONDARY-STATS-ROW-1                                   |
| +------------------+  +------------------+  +------------------+                 |
| | COUNTER-CARD-1   |  | COUNTER-CARD-2   |  | COUNTER-CARD-3   |                 |
| | هم میانگین در جل  |  | کل وظایف 8+      |  | کل تیکت‌ها      |                 |
| | 13               |  | وظایف تکمیل شده   |  | 847             |                 |
| | ساعت             |  |                  |  | تیکت‌های حل شده  |                 |
| +------------------+  +------------------+  +------------------+                 |
|                                                                                   |
| +-------------------------------------------------------------------------------+ |
|                              CONTENT-BOXES-1                                      |
| | +--------------------------------------+ +-----------------------------------+ |
| | | CHART-BOX-1                          | | TABLE-BOX-1                       | |
| | | محتوای توسعه‌یافته                    | | لیست کاربران                      | |
| | | 📈 [نمودار رشد کاربران]               | | +-------------------------------+ | |
| | | [Line Chart]                        | | | ردیف | نام | ایمیل             | | |
| | +--------------------------------------+ | | 1 | John | [درصد مشتری]       | | |
| |                                          | | 2 | Sarah | [مدیریت پشتیبانی]  | | |
| | CHART-STATUS-1                           | | 3 | Mike | [تحلیل امنیت]      | | |
| | | Net: +8  6- ح.  14+ پر               | | | [مشاهده همه کاربران →]          | | |
| | | Net: +14  4- ح.  18+ پر              | | +-------------------------------+ | |
| | | Net: +3  7- ح.  10+ پر               | |                                   | |
| | +--------------------------------------+ +-----------------------------------+ |
| +-------------------------------------------------------------------------------+ |
+-----------------------------------------------------------------------------------+
```

## Component Reference Table

| Component ID | Type | Description | Interactive |
|--------------|------|-------------|-------------|
| **HEADER-1** | Section | Main header with status and navigation | No |
| HEADER-STATUS-1 | Status | Offline/Online status indicator | No |
| HEADER-TITLE-1 | Text | "B2B SaaS مدیریت" main title | No |
| HEADER-NAV-1 | Navigation | Right-side navigation menu (Persian) | Yes |
| **MAIN-CONTENT-1** | Section | Main dashboard content area | No |
| **STATS-ROW-1** | Container | Top row of statistics cards | No |
| STATS-CARD-1 | Card | Task overview card (نمای کلی وظایف) | Yes |
| STATS-CARD-2 | Card | Trending actions card (لیست ترایند اقدام) | Yes |
| STATS-CARD-3 | Card | Location map card (نقشه موقعیت وظایف) | Yes |
| STATS-CARD-4 | Card | Future planned card (24 آینده) | Yes |
| STATS-CARD-5 | Card | Future planned card (12 آینده) | Yes |
| PROGRESS-BAR-1 | Progress | Overall task progress bar (57%) | Yes |
| **INFO-SECTION-1** | Container | Left side info cards section | No |
| INFO-CARD-1 | Card | Server/Billing/Security status card | No |
| INFO-CARD-2 | Card | Compliance report card | Yes |
| **METRICS-SECTION-1** | Container | Right side metrics cards | No |
| METRIC-CARD-1 | Card | California region metrics (منطقه آمایی) | No |
| METRIC-CARD-2 | Card | London data center metrics (مرکز داده) | No |
| METRIC-CARD-3 | Card | Tokyo metrics (توکیو) | No |
| **SECONDARY-STATS-ROW-1** | Container | Secondary statistics row | No |
| COUNTER-CARD-1 | Card | Average time card (13 ساعت) | No |
| COUNTER-CARD-2 | Card | Total tasks card (کل وظایف 8+) | No |
| COUNTER-CARD-3 | Card | Total tickets card (847 تیکت‌ها) | No |
| **CONTENT-BOXES-1** | Container | Bottom content area | No |
| CHART-BOX-1 | Card | User growth chart (نمودار رشد کاربران) | No |
| CHART-STATUS-1 | Status | Net change indicators | No |
| TABLE-BOX-1 | Card | User list table (لیست کاربران) | Yes |

## Usage Examples

When communicating with Claude Code CLI, you can reference components like:

1. **"Change HEADER-STATUS-1 from Offline to Online"**
2. **"Update STATS-CARD-1 to show 45 instead of 31"**
3. **"Add a new navigation item to HEADER-NAV-1"**
4. **"Change the progress in PROGRESS-BAR-1 to 75%"**
5. **"Update COUNTER-CARD-3 to show 900 tickets"**
6. **"Add more rows to TABLE-BOX-1"**
7. **"Change METRIC-CARD-1 from California to New York"**
8. **"Update the chart data in CHART-BOX-1"**
9. **"Change INFO-CARD-1 Server status to green check"**
10. **"Translate HEADER-NAV-1 items to English"**

## Notes

- This wireframe represents the ACTUAL current homepage layout as of the screenshot
- The interface is in Persian/Farsi (RTL layout)
- Components marked as "Interactive: Yes" can receive user interactions
- The dashboard uses a card-based layout with statistics and metrics
- Color coding: 🔴 Red (offline/critical), 🟢 Green (online/good), 🔥 Orange (trending)
- When multiple similar components exist (like STATS-CARD-1 to 5), they are numbered left to right, top to bottom
# Services Page Wireframe

## Component Naming Convention
- **Format**: `SECTION-TYPE-NUMBER`
- **Examples**: `HEADER-TITLE-1`, `SERVICE-TABLE-1`, `METRIC-CARD-2`

## Services Page Layout (Services Dashboard)

```
+-----------------------------------------------------------------------------------+
|                                    HEADER-1                                       |
| +-------------------------------------------------------------------------------+ |
| | FILTER-BTN-1      PAGE-TITLE-1                      USER-MENU-1              | |
| | [جزئی ▼]         "داشبورد خدمات"                    [B2B SaaS مدیریت]         | |
| |                  "مدیریت و تحلیل خدمات پلتفرم"                                 | |
| +-------------------------------------------------------------------------------+ |
+-----------------------------------------------------------------------------------+
|                                                                                   |
| +------------------------------------------+------------------------------------+ |
| |        SERVICE-ANALYSIS-SECTION-1        |    SERVICE-TYPES-SECTION-1        | |
| | +--------------------------------------+ | +--------------------------------+ | |
| | | SECTION-TITLE-1: "تحلیل چرخه عمر"    | | | SECTION-TITLE-2: "توزیع انواع"  | | |
| | |                                      | | |                                | | |
| | | SERVICE-TABLE-1                      | | | SERVICE-PIE-CHART-1            | | |
| | | +----------------------------------+ | | | +----------------------------+ | | |
| | | | Service | Status | Uptime        | | | | |     [Pie Chart]            | | | |
| | | +----------------------------------+ | | | |        1,065               | | | |
| | | | جدید    | 1254  | بالاترین جدید  | | | | |   (3.4%) خدمات، 1154       | | | |
| | | | ثبت نام  | 284   | -             | | | | |                            | | | |
| | | | پایدار  | 150   | 150           | | | | | 🟢 در حال اجرا: 30.2%       | | | |
| | | | قهوه‌ای  | 330   | -             | | | | | 🟡 در حال راه‌اندازی: 28.6% | | | |
| | | | تمام   | 1254  | تغییر ناخص     | | | | | 🟠 متعلق: 22.8%            | | | |
| | | +----------------------------------+ | | | +----------------------------+ | | |
| | |                                      | | |                                | | |
| | | TREND-TABLE-1                        | | | SERVICE-STATUS-1               | | |
| | | توزیع سنی خدمات:                    | | | استفاده از مرحله:              | | |
| | | 0-30 روز: 284 [bar]                 | | | [پیشرفت مایکرو]                | | |
| | | 31-60: 888 [longer bar]             | | |                                | | |
| | | 61-90: 1,048 [longest bar]          | | |                                | | |
| | | 1-3 سال: 1,312 [bar]                | | |                                | | |
| | +--------------------------------------+ | +--------------------------------+ | |
| +------------------------------------------+------------------------------------+ |
|                                                                                   |
|                            SERVICES-LIST-SECTION-1                                |
| +-------------------------------------------------------------------------------+ |
| | SECTION-TITLE-3: "5 نوع خدمات فعال"                                           | |
| |                                                                              | |
| | TOGGLE-VIEW-1: [نمودار مشخطان] [نمودار خطی]                                  | |
| |                                                                              | |
| | SERVICE-LIST-1                                                              | |
| | +-----------------------------------------------------------------------+    | |
| | | Service Type   | VPS    | CDN      | Services    | Status | Trend    |    | |
| | +-----------------------------------------------------------------------+    | |
| | | سرویس‌های محاوی | 45%   | 65%      | 5.2%↑      | 🔵    | [chart]   |    | |
| | | خدمات درخواستی | 22%   | 20%      | 9.7%↑      | 🟢    | [chart]   |    | |
| | | شبکه CDN     | 18%   | 8%       | 12.3%↑     | 🟡    | [chart]   |    | |
| | | خدمات پشتیبانی | 10%   | 5%       | 3.5%↑      | 🟣    | [chart]   |    | |
| | | خدمات مدیریت  | 5%    | 2%       | 15.8%↑     | 🔴    | [chart]   |    | |
| | +-----------------------------------------------------------------------+    | |
| +-------------------------------------------------------------------------------+ |
|                                                                                   |
|                         PERFORMANCE-METRICS-SECTION-1                             |
| +-------------------------------------------------------------------------------+ |
| | METRIC-TITLE-1: "رندهای عملکرد خدمات"                                         | |
| |                                                                              | |
| | LEGEND-ROW-1                                                                | |
| | 🔴 خدمات مدیریت شده  🟣 خدمات پشتیبانی  🟡 CDN/شبکه  🟢 خدمات درخواستی  🔵 سرویس‌های محاوی | |
| |                                                                              | |
| | STACKED-AREA-CHART-1                                                        | |
| | [Stacked area chart showing service performance trends over time]           | |
| +-------------------------------------------------------------------------------+ |
|                                                                                   |
|                          SERVICE-STATISTICS-ROW-1                                 |
| +-------------------------------------------------------------------------------+ |
| | STAT-BOX-1              STAT-BOX-2              STAT-BOX-3                   | |
| | +------------------+   +------------------+   +------------------+          | |
| | | نرخ استفاده 🚀    |   | نرخ فعال‌سازی 🚀   |   | میانگین هر مشتری 👥  |          | |
| | | 78.3%            |   | 92.5%            |   | 4.2                |          | |
| | | استفاده فعال     |   | در 24 ساعت       |   | خدمات برای هر مشتری  |          | |
| | +------------------+   +------------------+   +------------------+          | |
| |                                                                              | |
| | INFO-MESSAGE-1                                                              | |
| | 📊 فصل نرخ شناسایی شد - برای مدیریت تقاضای فزاینده، افزایش منابع را در نظر بگیرید | |
| +-------------------------------------------------------------------------------+ |
|                                                                                   |
|                            REVENUE-IMPACT-SECTION-1                               |
| +-------------------------------------------------------------------------------+ |
| | SECTION-TITLE-4: "تاثیر منابع و درآمد"          SECTION-TITLE-5: "استفاده از منابع" | |
| |                                                                              | |
| | REVENUE-STATS-1                               RESOURCE-BARS-1               | |
| | +---------------------+                       +---------------------------+ | |
| | | تاثیر مالی: $        |                       | درآمد ماهانه:               | | |
| | | $850,000            |                       | 17,850 $/ماه [████████ 80%]| | |
| | | میانگین هر سرویس    |                       |                           | | |
| | |                     |                       | درآمد بر اساس نوع:          | | |
| | | $731                |                       | سرویس‌های محاوی (VPS):      | | |
| | | درآمد جاری GB       |                       | 10,503 GB [█████ 58%]     | | |
| | | $871,000            |                       |                           | | |
| | | $15,000             |                       | خدمات درخواستی:            | | |
| | | $50,600             |                       | CDN/شبکه:                 | | |
| | |                     |                       | 1,000 TB [███ 28%]        | | |
| | | شاخص‌های رشد:       |                       |                           | | |
| | | رشد ماهانه: 8.5%    |                       | خدمات پشتیبانی:            | | |
| | | $545,000 ↑         |                       | 500 GB [██ 10%]           | | |
| | +---------------------+                       |                           | | |
| |                                               | خدمات مدیریت شده:          | | |
| |                                               | 250 GB [█ 5%]             | | |
| |                                               +---------------------------+ | |
| |                                                                              | |
| | GROWTH-NOTE-1                                                                | |
| | 🚀 مصرف بالای منابع نشان‌دهنده رشد سریع حقیقت کیفیت سرویس، افزایش زیرساخت را در نظر بگیرید | |
| +-------------------------------------------------------------------------------+ |
+-----------------------------------------------------------------------------------+
```

## Component Reference Table

| Component ID | Type | Description | Interactive |
|--------------|------|-------------|-------------|
| **HEADER-1** | Section | Page header with title and navigation | No |
| FILTER-BTN-1 | Button | Filter dropdown button (جزئی) | Yes |
| PAGE-TITLE-1 | Text | Page title and subtitle | No |
| USER-MENU-1 | Menu | User/system menu | Yes |
| **SERVICE-ANALYSIS-SECTION-1** | Container | Service lifecycle analysis | No |
| SECTION-TITLE-1 | Text | "تحلیل چرخه عمر خدمات" | No |
| SERVICE-TABLE-1 | Table | Service status table | No |
| TREND-TABLE-1 | Table | Service age distribution | No |
| **SERVICE-TYPES-SECTION-1** | Container | Service types distribution | No |
| SECTION-TITLE-2 | Text | "توزیع انواع خدمات" | No |
| SERVICE-PIE-CHART-1 | Chart | Pie chart showing 1,065 services | No |
| SERVICE-STATUS-1 | Status | Usage phase indicator | No |
| **SERVICES-LIST-SECTION-1** | Container | Active services list | No |
| SECTION-TITLE-3 | Text | "5 نوع خدمات فعال" | No |
| TOGGLE-VIEW-1 | Toggle | Chart view toggle buttons | Yes |
| SERVICE-LIST-1 | Table | Services performance table | No |
| **PERFORMANCE-METRICS-SECTION-1** | Container | Performance trends section | No |
| METRIC-TITLE-1 | Text | "رندهای عملکرد خدمات" | No |
| LEGEND-ROW-1 | Legend | Service types color legend | No |
| STACKED-AREA-CHART-1 | Chart | Stacked area performance chart | No |
| **SERVICE-STATISTICS-ROW-1** | Container | Key statistics row | No |
| STAT-BOX-1 | Box | Usage rate (78.3%) | No |
| STAT-BOX-2 | Box | Activation rate (92.5%) | No |
| STAT-BOX-3 | Box | Average per customer (4.2) | No |
| INFO-MESSAGE-1 | Message | Peak season alert message | No |
| **REVENUE-IMPACT-SECTION-1** | Container | Revenue and resource impact | No |
| SECTION-TITLE-4 | Text | "تاثیر منابع و درآمد" | No |
| SECTION-TITLE-5 | Text | "استفاده از منابع" | No |
| REVENUE-STATS-1 | Stats | Revenue impact statistics | No |
| RESOURCE-BARS-1 | Bars | Resource usage bars | No |
| GROWTH-NOTE-1 | Note | Growth recommendation message | No |

## Usage Examples

When communicating with Claude Code CLI, you can reference components like:

1. **"Update SERVICE-TABLE-1 to show 1,300 new services"**
2. **"Change SERVICE-PIE-CHART-1 percentages"**
3. **"Update STAT-BOX-1 usage rate to 82%"**
4. **"Modify SERVICE-LIST-1 VPS percentage to 50%"**
5. **"Change REVENUE-STATS-1 total to $900,000"**
6. **"Update RESOURCE-BARS-1 monthly revenue to 20,000"**
7. **"Change STAT-BOX-2 activation rate to 95%"**
8. **"Update the stacked area chart in STACKED-AREA-CHART-1"**
9. **"Modify service age distribution in TREND-TABLE-1"**
10. **"Change STAT-BOX-3 average to 5.0 services per customer"**

## Notes

- This page provides comprehensive service management analytics
- Interface is in Persian/Farsi with RTL layout
- Services are categorized by type, status, and performance
- Color coding: 🔵 (VPS), 🟢 (on-demand), 🟡 (CDN), 🟣 (support), 🔴 (managed)
- Shows service lifecycle, distribution, performance trends, and revenue impact
- Resource usage displayed as progress bars with percentages
- Includes growth recommendations and peak season alerts
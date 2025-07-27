# Customers Page Wireframe

## Component Naming Convention
- **Format**: `SECTION-TYPE-NUMBER`
- **Examples**: `HEADER-TITLE-1`, `STATS-CARD-2`, `TABLE-ROW-3`

## Customers Page Layout (Customer Analytics Dashboard)

```
+-----------------------------------------------------------------------------------+
|                                    HEADER-1                                       |
| +-------------------------------------------------------------------------------+ |
| | BREADCRUMB-NAV-1                          USER-MENU-1                        | |
| | [خانه > لیست مشتریان > جزئیات]            [B2B SaaS مدیریت]                   | |
| |                                                                              | |
| | PAGE-TITLE-1                             ACTION-BAR-1                        | |
| | "داشبورد تحلیل مشتریان"                    [نمای جدول][ذخیره]                  | |
| | "نمایش‌های جامع مشتریان با جزییات تحلیلی"                                       | |
| +-------------------------------------------------------------------------------+ |
+-----------------------------------------------------------------------------------+
|                                                                                   |
|                              CUSTOMER-STATS-ROW-1                                 |
| +-------------------------------------------------------------------------------+ |
| | STAT-CARD-1      STAT-CARD-2      STAT-CARD-3      STAT-CARD-4    STAT-CARD-5| |
| | +-----------+   +-----------+   +-----------+   +-----------+   +-----------+ | |
| | | 🔴 270    |   | 🟡 320    |   | 🟢 450    |   | 🔵 1,820  |   | 🟢 130,500|| |
| | | مشتریان    |   | مشتریان    |   | مشتریان    |   | مشتریان    |   | درآمد کل  || |
| | | غیرفعال   |   | درخطر     |   | فعال      |   | کل        |   | (میلیون)  || |
| | | -2%      |   | +16 نفر   |   | +8%       |   | +24/5 نفر  |   | +36،533  || |
| | +-----------+   +-----------+   +-----------+   +-----------+   +-----------+ | |
| +-------------------------------------------------------------------------------+ |
|                                                                                   |
| +------------------------------------------+------------------------------------+ |
| |         CUSTOMER-TABLE-SECTION-1         |      ANALYTICS-SECTION-1          | |
| | +--------------------------------------+ | +--------------------------------+ | |
| | | TABLE-TITLE-1: "جریان مشتری"          | | | ANALYTICS-TITLE-1: "ارزش فعلی" | | |
| | | PERIOD-INFO-1: (1,820/487 جاری/قبلی) | | | REVENUE-DISPLAY-1              | | |
| | |                                      | | | 515.4 د                        | | |
| | | CUSTOMER-TABLE-1                     | | | از ابتدا: +15.3%                | | |
| | | +----------------------------------+ | | |                                | | |
| | | | Status | Customer ID | Category  | | | | REVENUE-CHART-1                | | |
| | | +----------------------------------+ | | | [Line Chart]                   | | |
| | | | Active | 78,334,567  | Total    | | | | نرخ رشد: 85%                    | | |
| | | | New    | 71,134,312  | Active   | | | | نرخ افت: 1.2%                  | | |
| | | | Churned| 4,933,89    | Total    | | | | ماه انتخابی: +15.2              | | |
| | | | Upgraded| 1,334,148   | Active   | | | +--------------------------------+ | |
| | | | Downgraded| 0,324,87  | Active   | | |                                  | |
| | | | Churned| 12,334,234  | Active   | | | SATISFACTION-GAUGE-1              | |
| | | | Active | 17,334,78   | Suspended| | | | سنجش رضایت                      | |
| | | | Active | 14,134,86   | At Risk  | | | |     [Gauge: 3.2]               | |
| | | | Active | 21,434,123  | At Risk  | | | | 3.6% درصد رضایت                 | |
| | | | Reactivated| 12,634,24| Churned | | | | 2.8% نرخ ریزش                  | |
| | | +----------------------------------+ | | | 4.0% نرخ رشد                    | |
| | |                                      | | |                                | | |
| | | SUMMARY-CARDS-1                      | | | TREND-INDICATORS-1              | |
| | | +----------+ +----------+ +--------+ | | | کاهش ریزش: -0.65%              | |
| | | |Churned   | |Upgraded  | |Active  | | | | رشایت فصلی: +3.7%              | |
| | | |   448    | |   142    | |  312   | | | | رشد محصول: +5.9%               | |
| | | +----------+ +----------+ +--------+ | | +--------------------------------+ | |
| | +--------------------------------------+ |                                    | |
| |                                          |                                    | |
| | GROWTH-METRICS-1                         |                                    | |
| | Days Sold: 573  Conversion Rate: 32.5%   |                                    | |
| | Net Growth: 253+  Total Flows: 18        |                                    | |
| +------------------------------------------+------------------------------------+ |
|                                                                                   |
|                            RETENTION-TABLE-SECTION-1                              |
| +-------------------------------------------------------------------------------+ |
| | SECTION-TITLE-1: "توزیع جغرافیایی"      TABLE-TITLE-2: "تحلیل گرمی"          | |
| |                                        "Retention analysis with detail calendar"| |
| | GEO-STATS-1                           RETENTION-HEATMAP-1                     | |
| | +----------------+                    +-------------------------------------+ | |
| | | تهران: 29.7%   |                    | Month | M1-M12 columns with %ages  | | |
| | | اصفهان: 11.8%  |                    +-------------------------------------+ | |
| | | شیراز: 5.4%    |                    | بهمن ماه | 70% 95% 100% ... 100%    | | |
| | +----------------+                    | دی ماه  | 75% 94% 100% ... 100%    | | |
| |                                       | آذر ماه  | 71% 93% 100% ... 100%    | | |
| | TOP-REGIONS-1                         | [Additional months with retention %] | | |
| | 1,409 تهران                           +-------------------------------------+ | |
| | 1,020 اصفهان                                                                   | |
| | 438 شیراز                             SUMMARY-METRICS-1                       | |
| |                                       1,812,121 Best Cohort                   | |
| |                                       52,650 Highest LTV                      | |
| |                                       52,650 Average LTV                      | |
| |                                       44.7% Average TCM Retention             | |
| +-------------------------------------------------------------------------------+ |
|                                                                                   |
|                          CONFIDENCE-METRICS-SECTION-1                             |
| +-------------------------------------------------------------------------------+ |
| | METRIC-TITLE-1: "منحنی دخیل‌ها"                                               | |
| | HIGH-CONF-BOX-1        MED-CONF-BOX-1         LOW-CONF-BOX-1                | |
| | +----------------+    +----------------+     +----------------+              | |
| | | High Confidence|    | تحلیلات        |     | پیش‌بینی پیش‌ یک |              | |
| | | 🟣 15%         |    | 🔵 4.2%        |     | 🟢 0.5%         |              | |
| | | 512,000 میلیون  |    | درصد اصل       |     | پایین ماه       |              | |
| | | 85.9% تغییرات  |    | 16,500        |     | تجاری           |              | |
| | +----------------+    +----------------+     +----------------+              | |
| |                                                                              | |
| | BOTTOM-STATS-1                                                               | |
| | +-----------+ +-----------+ +-----------+                                    | |
| | | شاخص      | | مدل رشد    | | کانال‌های   |                                    | |
| | | 512,000   | | 120,000    | | مشتری      |                                    | |
| | | رشد بازاری | | رشد تجاری  | | (تجاری)     |                                    | |
| | +-----------+ +-----------+ +-----------+                                    | |
| +-------------------------------------------------------------------------------+ |
+-----------------------------------------------------------------------------------+
```

## Component Reference Table

| Component ID | Type | Description | Interactive |
|--------------|------|-------------|-------------|
| **HEADER-1** | Section | Page header with navigation | No |
| BREADCRUMB-NAV-1 | Navigation | Breadcrumb navigation | Yes |
| USER-MENU-1 | Menu | User/system menu | Yes |
| PAGE-TITLE-1 | Text | Page title and description | No |
| ACTION-BAR-1 | Actions | View and save buttons | Yes |
| **CUSTOMER-STATS-ROW-1** | Container | Top statistics cards row | No |
| STAT-CARD-1 | Card | Inactive customers (270) | No |
| STAT-CARD-2 | Card | At-risk customers (320) | No |
| STAT-CARD-3 | Card | Active customers (450) | No |
| STAT-CARD-4 | Card | Total customers (1,820) | No |
| STAT-CARD-5 | Card | Total revenue (130,500) | No |
| **CUSTOMER-TABLE-SECTION-1** | Container | Left side customer flow table | No |
| TABLE-TITLE-1 | Text | "جریان مشتری" section title | No |
| PERIOD-INFO-1 | Text | Period comparison info | No |
| CUSTOMER-TABLE-1 | Table | Customer status table | Yes |
| SUMMARY-CARDS-1 | Container | Summary statistics cards | No |
| GROWTH-METRICS-1 | Metrics | Growth and conversion metrics | No |
| **ANALYTICS-SECTION-1** | Container | Right side analytics | No |
| ANALYTICS-TITLE-1 | Text | "ارزش فعلی" section title | No |
| REVENUE-DISPLAY-1 | Display | Large revenue number (515.4) | No |
| REVENUE-CHART-1 | Chart | Revenue trend line chart | No |
| SATISFACTION-GAUGE-1 | Gauge | Customer satisfaction gauge (3.2) | No |
| TREND-INDICATORS-1 | Indicators | Trend percentage indicators | No |
| **RETENTION-TABLE-SECTION-1** | Container | Retention analysis section | No |
| SECTION-TITLE-1 | Text | Geographic distribution title | No |
| TABLE-TITLE-2 | Text | Retention heatmap title | No |
| GEO-STATS-1 | Stats | Geographic percentage breakdown | No |
| TOP-REGIONS-1 | List | Top regions by customer count | No |
| RETENTION-HEATMAP-1 | Heatmap | Monthly retention percentages | No |
| SUMMARY-METRICS-1 | Metrics | Retention summary statistics | No |
| **CONFIDENCE-METRICS-SECTION-1** | Container | Bottom confidence metrics | No |
| METRIC-TITLE-1 | Text | "منحنی دخیل‌ها" title | No |
| HIGH-CONF-BOX-1 | Box | High confidence metrics (purple) | No |
| MED-CONF-BOX-1 | Box | Medium confidence analytics (blue) | No |
| LOW-CONF-BOX-1 | Box | Low confidence predictions (green) | No |
| BOTTOM-STATS-1 | Container | Bottom statistics boxes | No |

## Usage Examples

When communicating with Claude Code CLI, you can reference components like:

1. **"Update STAT-CARD-1 to show 250 inactive customers"**
2. **"Change REVENUE-DISPLAY-1 to 625.8"**
3. **"Update SATISFACTION-GAUGE-1 to 4.5"**
4. **"Add more rows to CUSTOMER-TABLE-1"**
5. **"Change the percentages in RETENTION-HEATMAP-1"**
6. **"Update GEO-STATS-1 to show different cities"**
7. **"Change STAT-CARD-3 active customers to 500"**
8. **"Update the line chart in REVENUE-CHART-1"**
9. **"Modify HIGH-CONF-BOX-1 percentage to 18%"**
10. **"Change the retention percentage in SUMMARY-METRICS-1"**

## Notes

- This page provides comprehensive customer analytics
- Interface is in Persian/Farsi with RTL layout
- Color coding: 🔴 (inactive/bad), 🟡 (warning), 🟢 (active/good), 🔵 (neutral), 🟣 (high confidence)
- Contains multiple visualization types: tables, charts, gauge, heatmap
- Retention heatmap shows cohort analysis with color-coded percentages
- Geographic distribution shows customer concentration by region